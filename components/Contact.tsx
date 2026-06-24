"use client";

import { motion } from "framer-motion";
import { FaEnvelope, FaGithub, FaLinkedin, FaPhone } from "react-icons/fa";
import { profile } from "@/data/portfolio";

export default function Contact() {
  return (
    <section id="contact" className="relative px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          whileHover={{ scale: 1.01 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-[2rem] bg-white p-8 shadow-2xl shadow-black/10 md:p-12"
        >
          <motion.div
            animate={{ x: [0, 40, 0], y: [0, -30, 0] }}
            transition={{
              duration: 9,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#1E3A8A]/10 blur-2xl"
          />

          <div className="relative">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#1E3A8A]">
              Contact
            </p>

            <h2 className="mt-4 text-4xl font-bold leading-tight text-[#111827] md:text-5xl">
              Let’s build something professional together.
            </h2>

            <p className="mt-5 max-w-2xl leading-7 text-gray-600">
              I’m open to frontend opportunities, freelance projects, and
              collaborative web development work.
            </p>

            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <motion.a
                whileHover={{ y: -5 }}
                href={`mailto:${profile.email}`}
                className="flex items-center gap-4 rounded-2xl border border-black/10 p-5 transition hover:border-[#1E3A8A] hover:text-[#1E3A8A]"
              >
                <FaEnvelope />
                {profile.email}
              </motion.a>

              <motion.a
                whileHover={{ y: -5 }}
                href={`tel:${profile.phone}`}
                className="flex items-center gap-4 rounded-2xl border border-black/10 p-5 transition hover:border-[#1E3A8A] hover:text-[#1E3A8A]"
              >
                <FaPhone />
                {profile.phone}
              </motion.a>

              <motion.a
                whileHover={{ y: -5 }}
                href={profile.linkedin}
                target="_blank"
                className="flex items-center gap-4 rounded-2xl border border-black/10 p-5 transition hover:border-[#1E3A8A] hover:text-[#1E3A8A]"
              >
                <FaLinkedin />
                LinkedIn
              </motion.a>

              <motion.a
                whileHover={{ y: -5 }}
                href={profile.github}
                target="_blank"
                className="flex items-center gap-4 rounded-2xl border border-black/10 p-5 transition hover:border-[#1E3A8A] hover:text-[#1E3A8A]"
              >
                <FaGithub />
                GitHub
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}