import Link from "next/link";

export default function Navbar() {
    return (
    <nav id="navbar" className="flex w-full items-center justify-between bg-gray-800 px-8 py-4 text-white">
        <div className="flex items-center">
            <Link href="/" className="mr-4 text-xl text-white">
            Navbar
            </Link>
            <ul className="flex">
            <li>
                <Link href="/" className="px-2 text-white">Home</Link>
            </li>
            <li>
                <Link href="/features" className="px-2 text-white/50 hover:text-white/75">Features</Link>
            </li>
            <li>
                <Link href="/pricing" className="px-2 text-white/50 hover:text-white/75">Pricing</Link>
            </li>
            <li>
                <Link href="/about" className="px-2 text-white/50 hover:text-white/75">About</Link>
            </li>
            </ul>
        </div>
        <div className="flex gap-2">
          <input
              type="text"
              placeholder="Search"
              className="rounded-md bg-white border px-4 py-2 text-black"
          />
          <button className="rounded-md bg-transparent px-4 py-2 text-cyan-500 border border-cyan-500 hover:bg-cyan-500 hover:text-white transition-colors duration-300 cursor-pointer">
              Search
          </button>
        </div>
    </nav>
    );
}