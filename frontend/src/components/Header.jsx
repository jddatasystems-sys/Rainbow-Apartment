import React, { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { Phone, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import logo from "../assets/image.png";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const navClass = ({ isActive }) =>
    `relative px-4 py-2 text-sm tracking-[0.15em] uppercase font-medium transition-all duration-300
     text-brandGold hover:scale-105
     ${isActive ? "after:w-full drop-shadow-lg" : "after:w-0"}
     after:absolute after:left-0 after:-bottom-1
     after:h-[2px] after:bg-brandGold
     after:transition-all after:duration-300`;

  return (
    <header className=" top-0 z-50 backdrop-blur-md bg-white/10 border-b border-white/20">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        
        {/* Logo */}
        <Link to="/" className="flex items-center">
          <motion.img
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
            src={logo}
            alt="Rainbow Apartment Logo"
            className="h-14 w-auto object-contain"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-6 md:flex">
          <NavLink to="/" className={navClass}>Home</NavLink>
          <NavLink to="/about" className={navClass}>About</NavLink>
          <NavLink to="/gallery" className={navClass}>Gallery</NavLink>
          <NavLink to="/apartments" className={navClass}>Apartment</NavLink>
          <NavLink to="/inquiries" className={navClass}>Inquiries</NavLink>
        </nav>

        {/* Right Side (Desktop Call + Mobile Menu Button) */}
        <div className="flex items-center gap-4">
          
          {/* Call Button (Desktop only) */}
          <motion.a
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            href="tel:+94770000000"
            className="hidden md:flex items-center justify-center rounded-full 
                       border border-brandGold 
                       bg-brandGold text-black 
                       p-3 shadow-md 
                       transition duration-300 hover:shadow-xl"
          >
            <Phone size={20} />
          </motion.a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-brandGold"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden backdrop-blur-md bg-[#0E1A2B] border-t border-white/20"
          >
            <div className="flex flex-col items-center gap-4 py-6">
              <NavLink to="/" className={navClass} onClick={() => setIsOpen(false)}>Home</NavLink>
              <NavLink to="/about" className={navClass} onClick={() => setIsOpen(false)}>About</NavLink>
              <NavLink to="/gallery" className={navClass} onClick={() => setIsOpen(false)}>Gallery</NavLink>
              <NavLink to="/apartments" className={navClass} onClick={() => setIsOpen(false)}>Apartment</NavLink>
              <NavLink to="/inquiries" className={navClass} onClick={() => setIsOpen(false)}>Inquiries</NavLink>

              {/* Call Button inside mobile */}
              <a
                href="tel:+94770000000"
                className="mt-4 flex items-center justify-center rounded-full 
                           border border-brandGold 
                           bg-brandGold text-black 
                           px-6 py-3 shadow-md"
              >
                Call Now
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}