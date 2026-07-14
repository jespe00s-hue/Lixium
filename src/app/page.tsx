import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">

      {/* HERO */}
      <section className="relative text-center py-24 px-6 overflow-hidden">

        <div className="absolute inset-0 bg-gradient-to-b from-green-950/40 via-black to-black" />

        <div className="relative z-10">

          <Image
            src="/Lixium-logo.png"
            alt="Lixium Logo"
            width={230}
            height={230}
            className="mx-auto drop-shadow-[0_0_40px_rgba(34,197,94,1)]"
          />

          <h1 className="text-7xl font-bold mt-8">
            Lixium{" "}
            <span className="text-green-500">
              Prison
            </span>
          </h1>


          <p className="text-gray-400 text-xl mt-6 max-w-3xl mx-auto">
            Start som fange og arbejd dig op gennem minerne.
            Bliv den stærkeste spiller på Lixium.
          </p>


          <div className="mt-8 bg-zinc-900 border border-green-800 rounded-2xl p-6 max-w-md mx-auto shadow-[0_0_30px_rgba(34,197,94,0.25)]">

            <p className="text-green-400 text-2xl font-bold">
              🟢 Server Online
            </p>

            <p className="mt-3 text-gray-300">
              👥 0 Spillere Online
            </p>

            <p className="mt-3">
              IP:
              <span className="text-green-500 font-bold ml-2">
                Lixium.superawesome.dk
              </span>
            </p>

          </div>


          <div className="flex justify-center gap-5 mt-10 flex-wrap">


            <a
              href="https://discord.gg/EDJgv3Qbe"
              className="bg-green-600 hover:bg-green-700 px-8 py-3 rounded-xl font-bold shadow-[0_0_20px_rgba(34,197,94,0.5)]"
            >
              Discord
            </a>


            <Link
              href="/forum"
              className="border border-green-600 hover:bg-green-900 px-8 py-3 rounded-xl font-bold"
            >
              Forum
            </Link>


            <a
              href="https://www.superawesome.dk/servers/lixium"
              className="border border-green-600 hover:bg-green-900 px-8 py-3 rounded-xl font-bold"
            >
              Butik
            </a>


          </div>

        </div>

      </section>

      

      {/* FEATURES */}

      <section className="px-8 py-20">

        <h2 className="text-5xl font-bold text-center">

          Hvorfor{" "}
          <span className="text-green-500">
            Lixium?
          </span>

        </h2>


        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto mt-14">


          {[
            [
              "⛏️ Minesystem",
              "Arbejd dig gennem minerne og stig i rank."
            ],
            [
              "👮 Prison System",
              "Vagter, fanger og et ægte prison-univers."
            ],
            [
              "🏆 Events",
              "Deltag i konkurrencer og bliv den bedste."
            ],
            [
              "💰 Økonomi",
              "Handel, penge og progression."
            ],

          ].map((item,index)=>(

            <div
              key={index}
              className="bg-zinc-900 border border-green-900 rounded-2xl p-8 hover:border-green-500 transition shadow-[0_0_20px_rgba(34,197,94,0.15)]"
            >

              <h3 className="text-3xl font-bold text-green-400">
                {item[0]}
              </h3>

              <p className="text-gray-400 mt-4 text-lg">
                {item[1]}
              </p>


            </div>

          ))}


        </div>

      </section>



      {/* COMMUNITY */}

      <section className="text-center py-20 px-6 bg-zinc-950">


        <h2 className="text-5xl font-bold">

          🌐 Lixium{" "}
          <span className="text-green-500">
            Community
          </span>

        </h2>


        <p className="text-gray-400 mt-5 text-lg">
          Discord, forum, events og et fællesskab bygget omkring serveren.
        </p>


        <Link
          href="/forum"
          className="inline-block mt-8 bg-green-600 hover:bg-green-700 px-10 py-4 rounded-xl font-bold"
        >
          Gå til Forum
        </Link>


      </section>



      <footer className="border-t border-green-900 py-8 text-center text-gray-500">

        © 2026 Lixium Prison

      </footer>


    </main>
  );
}