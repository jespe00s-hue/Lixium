import Link from "next/link";
import Navbar from "../components/Navbar";

export default function Regler() {
  return (
    <main className="min-h-screen bg-black text-white p-10">

      <Navbar />


      <h1 className="text-5xl font-bold text-green-500 text-center mt-10">
        Lixium Regler
      </h1>


      <p className="text-center text-gray-400 mt-5 text-lg">
        Her finder du alle regler for Lixium Prison.
      </p>



      <section className="grid md:grid-cols-3 gap-8 mt-12">



        <Link href="/regler/fanger">

          <div className="bg-zinc-900 border border-green-900 rounded-xl p-8 hover:border-green-500 transition">

            <h2 className="text-2xl font-bold">
              🧱 Fange Regler
            </h2>

            <p className="mt-4 text-gray-400">
              Regler som alle fanger på Lixium skal følge.
            </p>

          </div>

        </Link>





        <Link href="/regler/vagter">

          <div className="bg-zinc-900 border border-green-900 rounded-xl p-8 hover:border-green-500 transition">

            <h2 className="text-2xl font-bold">
              👮 Vagt Regler
            </h2>

            <p className="mt-4 text-gray-400">
              Regler og krav for alle vagter.
            </p>

          </div>

        </Link>





        <Link href="/regler/staff">

          <div className="bg-zinc-900 border border-green-900 rounded-xl p-8 hover:border-green-500 transition">

            <h2 className="text-2xl font-bold">
              🛡 Staff Regler
            </h2>

            <p className="mt-4 text-gray-400">
              Staff regler og retningslinjer.
            </p>

          </div>

        </Link>


      </section>


    </main>
  );
}