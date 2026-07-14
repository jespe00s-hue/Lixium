import Image from "next/image";
import Navbar from "./components/Navbar";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">

      <Navbar />


      {/* HERO */}
      <section className="text-center py-24 px-6">

        <Image
          src="/Lixium-logo.png"
          alt="Lixium Logo"
          width={220}
          height={220}
          className="mx-auto drop-shadow-[0_0_30px_rgba(34,197,94,0.9)]"
        />


        <h1 className="text-6xl font-bold mt-8">
          Lixium{" "}
          <span className="text-green-500">
            Prison
          </span>
        </h1>


        <p className="text-gray-400 text-xl mt-6 max-w-3xl mx-auto">
          Start som fange og arbejd dig op gennem minerne.
          Kæmp om toppen, deltag i events og bliv en del af Lixium community.
        </p>


        <div className="mt-8">

          <p className="text-green-400 text-2xl font-bold">
            🟢 Server Online
          </p>

          <p className="mt-3">
            IP:
            <span className="text-green-500 font-bold">
              {" "}Lixium.superawesome.dk
            </span>
          </p>

        </div>


        <div className="flex justify-center gap-5 mt-10">

          <a
            href="https://discord.gg/EDJgv3Qbe"
            className="bg-green-600 hover:bg-green-700 px-8 py-3 rounded-xl font-bold"
          >
            Discord
          </a>


          <a
            href="https://www.superawesome.dk/servers/lixium"
            className="border border-green-600 hover:bg-green-900 px-8 py-3 rounded-xl"
          >
            Butik
          </a>

        </div>

      </section>





      {/* FEATURES */}

      <section className="px-10 py-20">

        <h2 className="text-4xl font-bold text-center">
          Hvad tilbyder{" "}
          <span className="text-green-500">
            Lixium?
          </span>
        </h2>


        <p className="text-gray-400 text-center mt-4">
          En unik Prison oplevelse med masser af muligheder.
        </p>



        <div className="grid md:grid-cols-2 gap-8 mt-12">



          <div className="bg-zinc-900 border border-green-900 rounded-xl p-8">

            <div className="h-48 bg-black rounded-xl flex items-center justify-center mb-6 text-gray-500">
              Mine billede
            </div>


            <h3 className="text-2xl font-bold text-green-400">
              ⛏️ Avanceret Minesystem
            </h3>


            <p className="text-gray-400 mt-4">
              Begynd som ny fange og grav dig gennem minerne.
              Jo mere du miner, jo længere kommer du.
            </p>


          </div>




          <div className="bg-zinc-900 border border-green-900 rounded-xl p-8">

            <div className="h-48 bg-black rounded-xl flex items-center justify-center mb-6 text-gray-500">
              Bande billede
            </div>


            <h3 className="text-2xl font-bold text-green-400">
              👥 Bander
            </h3>


            <p className="text-gray-400 mt-4">
              Opret eller bliv medlem af en bande.
              Samarbejd og konkurrér mod andre.
            </p>


          </div>




          <div className="bg-zinc-900 border border-green-900 rounded-xl p-8">

            <div className="h-48 bg-black rounded-xl flex items-center justify-center mb-6 text-gray-500">
              Vagt billede
            </div>


            <h3 className="text-2xl font-bold text-green-400">
              👮 Vagter & Prison System
            </h3>


            <p className="text-gray-400 mt-4">
              Et ægte Prison-univers hvor vagter holder orden.
            </p>


          </div>




          <div className="bg-zinc-900 border border-green-900 rounded-xl p-8">

            <div className="h-48 bg-black rounded-xl flex items-center justify-center mb-6 text-gray-500">
              Event billede
            </div>


            <h3 className="text-2xl font-bold text-green-400">
              🏆 Konkurrencer & Events
            </h3>


            <p className="text-gray-400 mt-4">
              Deltag i events og kæmp om at blive den bedste.
            </p>


          </div>


        </div>

      </section>





      {/* COMMUNITY */}

      <section className="text-center px-10 py-20">

        <h2 className="text-4xl font-bold">
          🌐 Lixium{" "}
          <span className="text-green-500">
            Community
          </span>
        </h2>


        <p className="text-gray-400 mt-5">
          Discord, events, nyheder og et fællesskab bygget omkring serveren.
        </p>


      </section>



      <footer className="border-t border-green-900 py-8 text-center text-gray-500">

        © 2026 Lixium Prison

      </footer>


    </main>
  );
}