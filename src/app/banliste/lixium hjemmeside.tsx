import Navbar from "../components/Navbar";

export default function Banliste() {

  const bans = [
    {
      spiller: "zRasmus",
      grund: "Hack (1. gang)",
      staff: "Console",
      udloeber: "17 timer tilbage",
      status: "Aktiv Ban",
    },

    {
      spiller: "JuleNissenn",
      grund: "Hack (1. gang)",
      staff: "Console",
      udloeber: "17 timer tilbage",
      status: "Aktiv Ban",
    },

    {
      spiller: "Cokezzzz",
      grund: "Hack (2. gang)",
      staff: "Console",
      udloeber: "1 dag tilbage",
      status: "Aktiv Ban",
    },

    {
      spiller: "Tinky999",
      grund: "Hack (5. gang)",
      staff: "Console",
      udloeber: "Permanent",
      status: "Unbannet",
    },
  ];


  return (
    <main className="min-h-screen bg-black text-white px-6 py-10 relative overflow-hidden">


      <div className="absolute inset-0 bg-green-900/10 blur-3xl"></div>


      <Navbar />



      <section className="text-center mt-10 relative z-10">


        <h1 className="text-5xl font-bold text-green-500 drop-shadow-[0_0_25px_rgba(34,197,94,0.8)]">

          🔨 Lixium Banliste

        </h1>


        <p className="text-gray-400 text-lg mt-5">
          Se alle bans der er blevet givet på Lixium Prison.
        </p>


      </section>




      <section className="max-w-6xl mx-auto mt-12 relative z-10">


        <div className="bg-zinc-900 border border-green-900 rounded-xl p-6 shadow-[0_0_30px_rgba(34,197,94,0.15)]">


          <div className="flex justify-between items-center mb-6">


            <h2 className="text-3xl font-bold text-green-400">
              Bans
            </h2>


            <div className="text-gray-400">
              32428 bans
            </div>


          </div>




          <input
            placeholder="Søg efter spiller..."
            className="w-full bg-black border border-green-900 rounded-xl px-5 py-3 text-white outline-none focus:border-green-500"
          />




          <div className="overflow-x-auto mt-8">


            <table className="w-full text-left">


              <thead>

                <tr className="border-b border-green-900 text-green-400">

                  <th className="p-4">
                    Dato
                  </th>

                  <th className="p-4">
                    Spiller
                  </th>

                  <th className="p-4">
                    Grund
                  </th>

                  <th className="p-4">
                    Straffet af
                  </th>

                  <th className="p-4">
                    Udløber
                  </th>

                  <th className="p-4">
                    Status
                  </th>

                </tr>

              </thead>



              <tbody>


                {bans.map((ban, index) => (

                  <tr
                    key={index}
                    className="border-b border-green-900/50 hover:bg-green-900/10 transition"
                  >


                    <td className="p-4 text-gray-400">
                      13. juli 2026
                    </td>


                    <td className="p-4 font-bold">
                      {ban.spiller}
                    </td>


                    <td className="p-4 text-gray-400">
                      {ban.grund}
                    </td>


                    <td className="p-4">
                      {ban.staff}
                    </td>


                    <td className="p-4 text-gray-400">
                      {ban.udloeber}
                    </td>


                    <td className="p-4">

                      {ban.status === "Aktiv Ban" ? (

                        <span className="text-red-400 font-bold">
                          🔴 Aktiv Ban
                        </span>

                      ) : (

                        <span className="text-gray-400 font-bold">
                          ⚫ Unbannet
                        </span>

                      )}

                    </td>


                  </tr>

                ))}


              </tbody>


            </table>


          </div>


        </div>


      </section>



      <footer className="border-t border-green-900 mt-20 pt-8 text-center text-gray-500">

        © 2026 Lixium Prison

      </footer>


    </main>
  );
}