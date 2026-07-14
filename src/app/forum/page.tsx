import Navbar from "../components/Navbar";

export default function Forum() {
  const forumCards = [
    {
      titel: "👮 Vagt Ansøgning",
      tekst:
        "Vil du være med til at holde orden på Lixium? Ansøg om at blive en del af vagtteamet.",
      knap: "Ansøg nu",
    },

    {
      titel: "⭐ Officer Ansøgning",
      tekst:
        "Tag mere ansvar på Lixium og hjælp med at holde styr på vagtteamet.",
      knap: "Ansøg nu",
    },

    {
      titel: "🔨 Staff Ansøgning",
      tekst:
        "Hjælp med at udvikle Lixium og bliv en del af staffteamet.",
      knap: "Ansøg nu",
    },

    {
      titel: "🔓 Unban Ansøgning",
      tekst:
        "Få din sag vurderet og ansøg om at komme tilbage på Lixium.",
      knap: "Ansøg nu",
    },

    {
      titel: "🚨 Spiller Rapport",
      tekst:
        "Rapportér spillere som bryder reglerne eller ødelægger oplevelsen for andre.",
      knap: "Lav rapport",
    },

    {
      titel: "👮 Vagt Rapport",
      tekst:
        "Rapportér problemer med vagter eller situationer hvor en vagt ikke følger reglerne.",
      knap: "Lav rapport",
    },
  ];


  return (
    <main className="min-h-screen bg-black text-white px-6 py-20 relative overflow-hidden">

      <div className="absolute inset-0 bg-green-900/10 blur-3xl"></div>


      <Navbar />


      <section className="text-center mt-10 relative z-10">

        <h1 className="text-5xl font-bold drop-shadow-[0_0_25px_rgba(34,197,94,0.8)]">

          🌐 Lixium{" "}
          <span className="text-green-500">
            Forum
          </span>

        </h1>


        <p className="text-gray-400 mt-5 text-lg">
          Ansøgninger, rapporter og hjælp til Lixium.
        </p>

      </section>




      <section className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto mt-16 relative z-10">


        {forumCards.map((card, index) => (

          <div
            key={index}
            className="bg-zinc-900/90 border border-green-900 rounded-xl p-8 hover:border-green-400 hover:shadow-[0_0_35px_rgba(34,197,94,0.35)] transition duration-300"
          >

            <h2 className="text-2xl font-bold text-green-400">
              {card.titel}
            </h2>


            <p className="text-gray-400 mt-4">
              {card.tekst}
            </p>


            <button
              className="mt-6 bg-green-600 hover:bg-green-500 hover:shadow-[0_0_25px_rgba(34,197,94,0.8)] px-6 py-3 rounded-xl font-bold transition"
            >
              {card.knap}
            </button>


          </div>

        ))}


      </section>




      <footer className="border-t border-green-900 mt-20 pt-8 text-center text-gray-500 relative z-10">

        © 2026 Lixium Prison

      </footer>


    </main>
  );
}