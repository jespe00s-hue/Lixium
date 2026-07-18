import Navbar from "../components/Navbar";

export default function Forum() {

  const categories = [
    {
      ikon: "👮",
      titel: "Vagt Ansøgning",
      tekst:
        "Vil du hjælpe med at holde orden på Lixium? Ansøg om at blive en del af vagtteamet.",
      knap:
        "Ansøg nu",
    },

    {
      ikon: "⭐",
      titel: "Officer Ansøgning",
      tekst:
        "Tag mere ansvar og hjælp med at lede vagtteamet på Lixium.",
      knap:
        "Ansøg nu",
    },

    {
      ikon: "🔨",
      titel: "Staff Ansøgning",
      tekst:
        "Bliv en del af holdet bag Lixium og hjælp med at udvikle serveren.",
      knap:
        "Ansøg nu",
    },

    {
      ikon: "🔓",
      titel: "Unban Ansøgning",
      tekst:
        "Mener du dit ban skal vurderes igen? Send en unban ansøgning.",
      knap:
        "Ansøg nu",
    },
  ];


  const reports = [
    {
      ikon:"🚨",
      titel:"Spiller Rapport",
      tekst:
      "Rapportér spillere der bryder reglerne eller ødelægger oplevelsen."
    },

    {
      ikon:"👮",
      titel:"Vagt Rapport",
      tekst:
      "Rapportér vagter som ikke følger Lixium's regler."
    }
  ];


  return (

    <main className="min-h-screen bg-black text-white relative overflow-hidden">


      <Navbar />


      {/* BACKGROUND EFFECT */}

      <div className="absolute inset-0 bg-gradient-to-b from-green-950/40 via-black to-black" />



      <section className="relative z-10 pt-36 px-6">


        {/* TITLE */}

        <div className="text-center">


          <h1 className="text-6xl font-bold">

            🌐 Lixium{" "}

            <span className="text-green-500">

              Forum

            </span>


          </h1>



          <p className="text-gray-400 text-xl mt-6">

            Fællesskab, ansøgninger og support til Lixium Prison.

          </p>


        </div>





        {/* APPLICATIONS */}


        <section className="max-w-6xl mx-auto mt-16">


          <h2 className="text-3xl font-bold text-green-400 mb-8">

            📋 Ansøgninger

          </h2>



          <div className="grid md:grid-cols-2 gap-8">


            {categories.map((card,index)=>(


              <div
                key={index}
                className="
                bg-zinc-900/80
                backdrop-blur-md
                border
                border-green-900
                rounded-2xl
                p-8
                hover:border-green-400
                hover:shadow-[0_0_40px_rgba(34,197,94,0.35)]
                transition
                duration-300
                "
              >



                <h3 className="text-3xl font-bold text-green-400">

                  {card.ikon} {card.titel}

                </h3>



                <p className="text-gray-400 mt-4 text-lg">

                  {card.tekst}

                </p>



                <button
                  className="
                  mt-8
                  bg-green-600
                  hover:bg-green-500
                  px-8
                  py-3
                  rounded-xl
                  font-bold
                  shadow-[0_0_20px_rgba(34,197,94,0.4)]
                  transition
                  "
                >

                  {card.knap}

                </button>


              </div>


            ))}


          </div>


        </section>





        {/* REPORTS */}


        <section className="max-w-6xl mx-auto mt-20">


          <h2 className="text-3xl font-bold text-green-400 mb-8">

            🚨 Rapporter

          </h2>



          <div className="grid md:grid-cols-2 gap-8">


            {reports.map((card,index)=>(


              <div
                key={index}
                className="
                bg-zinc-900/80
                border
                border-green-900
                rounded-2xl
                p-8
                hover:border-green-400
                hover:shadow-[0_0_35px_rgba(34,197,94,0.3)]
                transition
                "
              >


                <h3 className="text-3xl font-bold text-green-400">

                  {card.ikon} {card.titel}

                </h3>



                <p className="text-gray-400 mt-4 text-lg">

                  {card.tekst}

                </p>



                <button
                  className="
                  mt-8
                  border
                  border-green-500
                  hover:bg-green-900
                  px-8
                  py-3
                  rounded-xl
                  font-bold
                  transition
                  "
                >

                  Opret Rapport

                </button>


              </div>


            ))}


          </div>


        </section>




        <footer className="border-t border-green-900 mt-24 py-10 text-center text-gray-500">

          © 2026 Lixium Prison

        </footer>



      </section>



    </main>

  );
}