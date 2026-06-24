"use client";

import { motion } from "framer-motion";

const links = ["About", "Skills", "Projects", "Experience", "Contact"];

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed left-0 top-0 z-50 w-full border-b border-black/10 bg-[#F8F7F4]/80 backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#" className="text-lg font-bold tracking-tight text-[#111827]">
          Sohila<span className="text-[#1E3A8A]">.</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-sm font-medium text-gray-600 transition hover:text-[#1E3A8A]"
            >
              {link}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="rounded-full bg-[#111827] px-5 py-2 text-sm font-semibold text-white transition hover:bg-[#1E3A8A]"
        >
          Hire Me
        </a>
      </div>
    </motion.nav>
  );
}