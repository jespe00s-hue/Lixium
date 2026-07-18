"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "./components/Navbar";
import DiscordUser from "./components/DiscordUser";

const slides = [
  [
    {
      title: "👮 Vagt",
      tag: "Ingame",
      text: "Vi tilbyder en spændende vagtoplevelse, hvor du kan stige i level og være sammen med dine venner og medvagter.",
    },
    {
      title: "💰 Coins",
      tag: "Økonomi",
      text: "Lixium går efter at holde økonomien stabil og professionel, så der ikke bliver misbrugt med penge og coins.",
    },
    {
      title: "📝 Ansøgninger",
      tag: "Forum",
      text: "Vores forum tilbyder en masse forskellige ansøgninger og information samlet ét sted.",
    },
    {
      title: "🛡️ Support",
      tag: "Aktivt Supportteam",
      text: "Vores dedikerede supportteam er altid klar til at hjælpe med spørgsmål eller problemer.",
    },
  ],

  [
    {
      title: "🏆 Leaderboard",
      tag: "Rangliste",
      text: "Se hvem der topper leaderboardet. Konkurrér mod andre spillere og kæmp om førstepladsen.",
    },
    {
      title: "🎉 Events",
      tag: "Ugentlige Events",
      text: "Deltag i sjove og unikke events. Der er altid noget nyt at opleve på Lixium.",
    },
    {
      title: "🎁 Crates",
      tag: "Eksklusiv Ingame",
      text: "Åbn crates og vind eksklusive items og belønninger.",
    },
    {
      title: "🌐 Community",
      tag: "Fællesskab",
      text: "Lixium har et stærkt og venligt fællesskab hvor spillere hjælper hinanden.",
    },
  ],

  [
    {
      title: "287",
      tag: "Discord",
      text: "Bliv en del af vores aktive community på Discord.",
    },
    {
      title: "69",
      tag: "Online nu",
      text: "Aktive medlemmer på Discord lige nu.",
    },
    {
      title: "15",
      tag: "Staff",
      text: "Dedikerede staff medlemmer klar til at hjælpe.",
    },
    {
      title: "🚀 Join",
      tag: "Bliv medlem",
      text: "Join vores Discord server og vær en del af fællesskabet.",
    },
  ],
];

export default function Home() {
  const [page, setPage] = useState(0);

  const { data: session } = useSession();

  useEffect(() => {
    const timer = setInterval(() => {
      setPage((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />

      <div className="fixed right-6 top-6 z-50 rounded-xl border border-green-900 bg-black/80 p-4 shadow-lg backdrop-blur">
        <DiscordUser />
      </div>

      {/* HERO */}

      <section
        className="relative overflow-hidden bg-cover bg-center px-6 py-40 text-center"
        style={{
          backgroundImage: "url('/images/prison-bg.png')",
        }}
      >
        <div className="absolute inset-0 bg-black/75 backdrop-blur-sm" />

        <div className="relative z-10">
          <Image
            src="/Lixium-logo.png"
            alt="Lixium Logo"
            width={230}
            height={230}
            className="mx-auto animate-[float_4s_ease-in-out_infinite] drop-shadow-[0_0_60px_rgba(34,197,94,1)]"
          />

          <h1 className="mt-8 text-8xl font-black tracking-widest text-white drop-shadow-[0_0_35px_rgba(34,197,94,1)]">
            LIXIUM
          </h1>

          <p className="mt-5 text-2xl font-semibold tracking-wide text-green-400">
            Prison · Community
          </p>

          <p className="mx-auto mt-6 max-w-xl text-lg text-gray-300">
            Minecraft Prison server med fokus på fællesskab, progression og
            events.
          </p>

          <div className="mt-10">
            <p className="text-xl font-bold text-green-400">
              🟢 Server Online
            </p>

            <p className="mt-3 text-sm uppercase tracking-widest text-gray-400">
              Players online
            </p>

            <p className="mt-2 text-5xl font-bold">
              0 <span className="text-green-500">/</span> 100
            </p>

            <p className="mt-4 text-gray-300">Lixium.superawesome.dk</p>
          </div>

          <div className="mt-12 flex flex-wrap justify-center gap-5">
            <a
              href="https://discord.gg/EDJgv3Qbe"
              className="rounded-xl border border-green-600 bg-black/40 px-10 py-3 font-bold transition hover:border-white hover:bg-green-900/40 hover:shadow-[0_0_25px_rgba(255,255,255,0.5)]"
            >
              Discord
            </a>

            <Link
              href="/forum"
              className="rounded-xl border border-green-600 bg-black/40 px-10 py-3 font-bold transition hover:border-white hover:bg-green-900/40 hover:shadow-[0_0_25px_rgba(255,255,255,0.5)]"
            >
              Forum
            </Link>

            <a
              href="https://www.superawesome.dk/servers/lixium"
              className="rounded-xl border border-green-600 bg-black/40 px-10 py-3 font-bold transition hover:border-white hover:bg-green-900/40 hover:shadow-[0_0_25px_rgba(255,255,255,0.5)]"
            >
              Butik
            </a>
          </div>
        </div>
      </section>

      {/* SLIDER */}

      <section className="bg-zinc-950 px-8 py-24">
        <h2 className="text-center text-5xl font-bold">
          Mere fra <span className="text-green-500">Lixium</span>
        </h2>

        <p className="mt-5 text-center text-lg text-gray-400">
          Oplevelser der venter på dig på Lixium.
        </p>

        <div className="mx-auto mt-14 max-w-7xl">
          <div className="grid gap-6 md:grid-cols-4">
            {slides[page].map((item, index) => (
              <div
                key={index}
                className="rounded-2xl border border-green-900 bg-black p-8 text-center shadow-[0_0_25px_rgba(34,197,94,0.15)] transition hover:border-green-500"
              >
                <h3 className="text-3xl font-bold text-green-400">
                  {item.title}
                </h3>

                <p className="mt-4 text-xl font-bold text-white">
                  {item.tag}
                </p>

                <p className="mt-4 text-gray-400">{item.text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 flex justify-center gap-3">
          {slides.map((_, index) => (
            <button
              key={index}
              type="button"
              aria-label={`Vis slide ${index + 1}`}
              onClick={() => setPage(index)}
              className={`h-3 w-3 rounded-full transition ${
                page === index ? "bg-green-500" : "bg-gray-700"
              }`}
            />
          ))}
        </div>
      </section>

      {/* COMMUNITY */}

      <section className="bg-black px-6 py-24 text-center">
        <h2 className="text-5xl font-bold">
          🌐 Lixium <span className="text-green-500">Community</span>
        </h2>

        <div className="mx-auto mt-12 grid max-w-5xl gap-8 md:grid-cols-3">
          <div>
            <p className="text-5xl font-bold text-green-400">287</p>
            <p className="text-gray-400">Discord medlemmer</p>
          </div>

          <div>
            <p className="text-5xl font-bold text-green-400">69</p>
            <p className="text-gray-400">Online nu</p>
          </div>

          <div>
            <p className="text-5xl font-bold text-green-400">15</p>
            <p className="text-gray-400">Staff medlemmer</p>
          </div>
        </div>

        <a
          href="https://discord.gg/EDJgv3Qbe"
          className="mt-10 inline-block rounded-xl border border-green-600 bg-black/40 px-10 py-4 font-bold transition hover:border-white hover:bg-green-900/40 hover:shadow-[0_0_25px_rgba(255,255,255,0.5)]"
        >
          Join Discord
        </a>
      </section>

      <footer className="border-t border-green-900 py-8 text-center text-gray-500">
        © 2026 Lixium Prison
      </footer>
    </main>
  );
}