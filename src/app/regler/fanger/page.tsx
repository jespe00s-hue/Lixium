import { fangeRegler } from "./regler";

export default function FangerRegler() {
  return (
    <main className="min-h-screen bg-black text-white p-10">

      <h1 className="text-5xl font-bold text-green-500 text-center">
        🧱 Fange Regler
      </h1>

      <p className="text-center text-gray-400 mt-5 text-lg">
        Regler som alle fanger på Lixium Prison skal følge.
      </p>


      <section className="max-w-5xl mx-auto mt-12 space-y-6">

        {fangeRegler.map((regel, index) => (

          <div
            key={index}
            className="bg-zinc-900 border border-green-900 rounded-xl p-6 hover:border-green-500 transition"
          >

            <h2 className="text-2xl font-bold text-green-400">
              {regel.titel}
            </h2>

            <p className="mt-4 text-gray-300 whitespace-pre-line">
              {regel.tekst}
            </p>

          </div>

        ))}

      </section>

    </main>
  );
}