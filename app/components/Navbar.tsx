import Link from "next/link";

export default function Navbar() {
    return (
        <nav id="navbar" className="flex w-full items-center justify-between bg-gray-800 px-8 py-4 text-white">
        <h1 className="text-2xl font-bold">Navbar</h1>
        <ul className="flex gap-4">
            <li><Link href="/">Home</Link></li>
            <li><Link href="/features">Features</Link></li>
            <li><Link href="/contact">Pricing</Link></li>
            <li><Link href="/about">About</Link></li>
        </ul>
        <div className="flex gap-2">
          <input
              type="text"
              placeholder="Search..."
              className="rounded-md bg-white border px-4 py-2 text-black border-gray-300 focus:outline-none"
          />
          <button className="rounded-md bg-transparent px-4 py-2 text-blue-500 border border-blue-500 hover:bg-blue-500 hover:text-white transition-colors duration-300 cursor-pointer">
              Search
          </button>
        </div>
        </nav>
    );
}