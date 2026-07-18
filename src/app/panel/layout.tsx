import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { redirect } from "next/navigation";

import { auth } from "@/auth";
import PanelNavigation from "./components/PanelNavigation";

export default async function PanelLayout({
  children,
}: {
  children: ReactNode;
}) {
  const session = await auth();

  if (!session?.user) {
    redirect("/");
  }

  const role = session.user.role;

  if (role !== "owner" && role !== "admin") {
    redirect("/");
  }

  const userName = session.user.name ?? "Discord-bruger";
  const userImage = session.user.image;
  const firstLetter = userName.charAt(0).toUpperCase();

  const roleName =
    role === "owner"
      ? "Owner"
      : role === "admin"
        ? "Administrator"
        : "Bruger";

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#070908] text-white">
      {/* Baggrundseffekter */}

      <div className="pointer-events-none fixed inset-0">
        <div className="absolute left-[15%] top-[-220px] h-[500px] w-[500px] rounded-full bg-green-500/[0.06] blur-[140px]" />

        <div className="absolute bottom-[-250px] right-[-100px] h-[550px] w-[550px] rounded-full bg-emerald-500/[0.04] blur-[150px]" />

        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.7) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.7) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="relative grid min-h-screen lg:grid-cols-[290px_minmax(0,1fr)]">
        {/* SIDEBAR */}

        <aside className="relative border-b border-white/[0.07] bg-[#0b0e0c]/95 p-4 backdrop-blur-xl lg:sticky lg:top-0 lg:h-screen lg:border-b-0 lg:border-r lg:p-5">
          <div className="flex h-full flex-col">
            {/* Logo */}

            <Link
              href="/panel"
              className="group mb-6 flex items-center gap-3 rounded-2xl border border-white/[0.06] bg-white/[0.025] p-3 transition hover:border-green-500/20 hover:bg-green-500/[0.04]"
            >
              <div className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-green-500/20 bg-black">
                <Image
                  src="/Lixium-logo.png"
                  alt="Lixium-logo"
                  width={44}
                  height={44}
                  className="object-contain drop-shadow-[0_0_12px_rgba(34,197,94,0.55)] transition group-hover:scale-105"
                />
              </div>

              <div className="min-w-0">
                <p className="truncate text-lg font-black tracking-wide">
                  LIXIUM
                </p>

                <p className="text-[11px] uppercase tracking-[0.2em] text-green-500">
                  Administration
                </p>
              </div>
            </Link>

            {/* Tilbage til hjemmeside */}

            <Link
              href="/"
              className="mb-5 flex items-center justify-center gap-2 rounded-xl border border-green-500/20 bg-green-500/[0.06] px-4 py-3 text-sm font-bold text-green-400 transition hover:border-green-500/50 hover:bg-green-500 hover:text-black hover:shadow-[0_0_25px_rgba(34,197,94,0.18)]"
            >
              <span>←</span>
              <span>Til Lixium</span>
            </Link>

            <div className="mb-3 hidden px-3 lg:block">
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-zinc-600">
                Navigation
              </p>
            </div>

            {/* Navigation */}

            <div className="lg:min-h-0 lg:flex-1 lg:overflow-y-auto">
              <PanelNavigation />
            </div>

            {/* Bruger i sidebar */}

            <div className="mt-5 hidden border-t border-white/[0.06] pt-5 lg:block">
              <div className="rounded-2xl border border-white/[0.06] bg-black/30 p-3">
                <div className="flex items-center gap-3">
                  {userImage ? (
                    <img
                      src={userImage}
                      alt="Discord-profilbillede"
                      className="h-10 w-10 rounded-xl border border-white/10 object-cover"
                    />
                  ) : (
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-green-500/20 bg-green-500/10 font-black text-green-400">
                      {firstLetter}
                    </div>
                  )}

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold">{userName}</p>

                    <p className="mt-0.5 text-xs text-green-500">
                      {roleName}
                    </p>
                  </div>

                  <div
                    className="h-2.5 w-2.5 rounded-full bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.9)]"
                    title="Online"
                  />
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* HOVEDINDHOLD */}

        <div className="min-w-0">
          {/* HEADER */}

          <header className="sticky top-0 z-40 flex min-h-20 items-center justify-between border-b border-white/[0.07] bg-[#080a09]/85 px-5 backdrop-blur-xl lg:px-8">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-green-500">
                Lixium Administration
              </p>

              <h1 className="mt-1 text-xl font-black tracking-tight sm:text-2xl">
                Kontrolpanel
              </h1>
            </div>

            <div className="flex items-center gap-3">
              <div className="hidden rounded-xl border border-white/[0.06] bg-white/[0.025] px-4 py-2 text-right sm:block">
                <p className="max-w-40 truncate text-sm font-semibold">
                  {userName}
                </p>

                <p className="text-xs text-green-500">{roleName}</p>
              </div>

              {userImage ? (
                <img
                  src={userImage}
                  alt="Discord-profilbillede"
                  className="h-11 w-11 rounded-xl border border-green-500/20 object-cover shadow-[0_0_20px_rgba(34,197,94,0.1)]"
                />
              ) : (
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-green-500/20 bg-green-500/10 font-black text-green-400">
                  {firstLetter}
                </div>
              )}
            </div>
          </header>

          {/* SIDEINDHOLD */}

          <main className="mx-auto w-full max-w-[1700px] p-4 sm:p-6 lg:p-8">
            {children}
          </main>

          <footer className="border-t border-white/[0.05] px-6 py-5 text-center text-xs text-zinc-600">
            © 2026 Lixium Administration
          </footer>
        </div>
      </div>
    </div>
  );
}