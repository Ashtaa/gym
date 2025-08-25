import React, { useState } from "react";
import { Link } from "react-router-dom";
import logo from "./../img/logo.png";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-[#121212] text-white px-4 py-4 flex items-center justify-between md:px-12 relative z-50 shadow-md">
      {/* Logo */}
      <div className="flex items-center gap-2">
        <img src={logo} alt="Logo" className="h-10" />
        <span className="text-xl font-bold text-orange-500">FFL</span>
      </div>

      {/* Hamburger menu button (mobile) */}
      <button
        className="text-3xl text-white md:hidden"
        onClick={() => setIsOpen(!isOpen)}
      >
        ☰
      </button>

      {/* Navigation links */}
      <ul
        className={`flex flex-col md:flex-row md:items-center absolute md:static bg-[#121212] md:bg-transparent left-0 w-full md:w-auto transition-all duration-300 ease-in md:space-x-6 text-sm font-semibold ${
          isOpen ? "top-16 opacity-100" : "top-[-500px] opacity-0 md:opacity-100"
        }`}
      >
        <li className="py-2 px-4 md:py-0 hover:text-orange-500">
          <Link to="/" onClick={() => setIsOpen(false)}>Home</Link>
        </li>
        <li className="py-2 px-4 md:py-0 hover:text-orange-500">
          <Link to="/about" onClick={() => setIsOpen(false)}>About</Link>
        </li>
        <li className="py-2 px-4 md:py-0 hover:text-orange-500">
          <Link to="/schedul" onClick={() => setIsOpen(false)}>Schedule</Link>
        </li>
        <li className="py-2 px-4 md:py-0 hover:text-orange-500">
          <Link to="/ourteam" onClick={() => setIsOpen(false)}>Our Team</Link>
        </li>
        <li className="py-2 px-4 md:py-0 hover:text-orange-500">
          <Link to="/contact" onClick={() => setIsOpen(false)}>Contact Us</Link>
        </li>
        <li className="py-2 px-4 md:py-0 hover:text-orange-500">
          <Link to="/tutorial" onClick={() => setIsOpen(false)}>Tutorial</Link>
        </li>
       
      </ul>
    </nav>
  );
}

export default Navbar;
