import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="w-full bg-white px-6 md:px-10 py-4 relative">

      <div className="flex items-center justify-between">

        {/* Logo */}
        <div
          className="text-2xl md:text-4xl font-light tracking-tight text-black"
          style={{ fontFamily: 'Georgia, serif' }}
        >
          Area
        </div>

        <ul className="hidden md:flex items-center gap-10">
          <li><a href="#" className="text-sm font-semibold hover:opacity-70">Benefits</a></li>
          <li><a href="#" className="text-sm font-semibold hover:opacity-70">Specifications</a></li>
          <li><a href="#" className="text-sm font-semibold hover:opacity-70">How-to</a></li>
          <li><a href="#" className="text-sm font-semibold hover:opacity-70">Contact Us</a></li>
        </ul>

        <button className="hidden md:flex bg-[#4b5320] text-white text-sm font-semibold px-6 py-3 rounded-full hover:opacity-90 transition">
          Learn More
        </button>
    
        <div
          className="md:hidden text-2xl cursor-pointer"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </div>

      </div>

      {menuOpen && (
        <div className="absolute top-full left-0 w-full bg-white shadow-md mt-2 py-6 px-6 flex flex-col gap-6 md:hidden z-50">

          <a href="#" className="text-sm font-semibold">Benefits</a>
          <a href="#" className="text-sm font-semibold">Specifications</a>
          <a href="#" className="text-sm font-semibold">How-to</a>
          <a href="#" className="text-sm font-semibold">Contact Us</a>

          <button className="bg-[#4b5320] text-white py-3 rounded-full font-semibold mt-4">
            Learn More
          </button>

        </div>
      )}

    </nav>
  );
}