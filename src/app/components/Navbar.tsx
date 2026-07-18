import Link from "next/link";

export default function Navbar() {
  return (
    <header className="absolute top-0 left-0 w-full z-50">

      <nav className="flex justify-center items-center gap-10 py-8 text-gray-300">


        <Link
          href="/"
          className="hover:text-green-400 transition font-semibold"
        >
          Forside
        </Link>


        <Link
          href="/regler"
          className="hover:text-green-400 transition font-semibold"
        >
          Regler
        </Link>


        <Link
          href="/forum"
          className="hover:text-green-400 transition font-semibold"
        >
          Forum
        </Link>


        <Link
          href="/banliste"
          className="hover:text-green-400 transition font-semibold"
        >
          Banliste
        </Link>


        <a
          href="https://www.superawesome.dk/servers/lixium"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-green-400 transition font-semibold"
        >
          Butik
        </a>


      </nav>

    </header>
  );
}