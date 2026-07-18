"use client";

import Link from "next/link";
import { signIn, signOut, useSession } from "next-auth/react";

export default function DiscordUser() {
  const { data: session, status } = useSession();

const role = session?.user?.role ?? null;

const canSeePanel =
  role === "owner" ||
  role === "admin";

  if (status === "loading") {
    return (
      <div className="text-sm text-gray-400">
        Kontrollerer Discord-login...
      </div>
    );
  }

  if (!session?.user) {
    return (
      <button
        type="button"
        onClick={() => signIn("discord", { callbackUrl: "/" })}
        className="rounded-lg border border-green-600 px-5 py-2 font-bold text-white transition hover:bg-green-900/40"
      >
        Log ind med Discord
      </button>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-4">
      {session.user.image && (
        <img
          src={session.user.image}
          alt="Discord profilbillede"
          className="h-10 w-10 rounded-full"
        />
      )}

      <div>
        <p className="font-bold text-white">{session.user.name}</p>
        <p className="text-xs text-gray-400">
          Logget ind med Discord
        </p><p className="text-xs text-green-400">
  Rolle: {session.user.role ?? "Ingen"}
</p>
      </div>

      {canSeePanel && (
        <Link
          href="/panel"
          className="rounded-lg border border-orange-500 bg-orange-500 px-4 py-2 text-sm font-bold text-black transition hover:bg-orange-400"
        >
          Kontrolpanel
        </Link>
      )}

      <button
        type="button"
        onClick={() => signOut({ callbackUrl: "/" })}
        className="rounded-lg border border-red-700 px-4 py-2 text-sm text-white transition hover:bg-red-950"
      >
        Log ud
      </button>
    </div>
  );
}