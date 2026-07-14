import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 flex items-center justify-between px-8 py-4 bg-black border-b border-green-900">

      <Link href="/" className="flex items-center gap-3">

        <Image
          src="/Lixium-logo.png"
          alt="Lixium Logo"
          width={60}
          height={60}
          className="drop-shadow-[0_0_20px_rgba(34,197,94,0.8)]"
        />

        <h1 className="text-2xl font-bold text-green-500">
          Lixium Prison
        </h1>

      </Link>



      <nav className="flex gap-8 text-gray-300">


        <Link
          href="/"
          className="hover:text-green-500 transition"
        >
          Forside
        </Link>


        <Link
          href="/regler"
          className="hover:text-green-500 transition"
        >
          Regler
        </Link>


        <Link
          href="/forum"
          className="hover:text-green-500 transition"
        >
          Forum
        </Link>


        <Link
          href="/banliste"
          className="hover:text-green-500 transition"
        >
          Banliste
        </Link>


        <a
          href="https://www.superawesome.dk/servers/lixium"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-green-500 transition"
        >
          Butik
        </a>


      </nav>


    </header>
  );
}