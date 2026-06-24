"use client";

import { motion } from "framer-motion";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { profile } from "@/data/portfolio";

const mainStack = ["React", "Next.js", "TypeScript", "Tailwind", ".NET"];

export default function Hero() {
  return (
    <section className="relative overflow-hidden px-6 pt-36 pb-24">
      <motion.div
        animate={{
          x: [0, 50, 0],
          y: [0, 30, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute left-[-120px] top-20 h-72 w-72 rounded-full bg-[#1E3A8A]/10 blur-3xl"
      />

      <motion.div
        animate={{
          x: [0, -50, 0],
          y: [0, 40, 0],
          scale: [1, 1.15, 1],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute right-[-120px] bottom-10 h-72 w-72 rounded-full bg-[#C9A227]/20 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <div>
          <motion.p
            initial={{ y: 25, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-[#1E3A8A]"
          >
            Front-End Developer
          </motion.p>

          <motion.h1
            initial={{ y: 25, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl font-bold leading-tight text-[#111827] md:text-7xl"
          >
            Hi, I’m <br />
            <span className="relative inline-block text-[#1E3A8A]">
              {profile.name}
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.8, delay: 0.7 }}
                className="absolute -bottom-2 left-0 h-2 w-full origin-left rounded-full bg-[#C9A227]/40"
              />
            </span>
          </motion.h1>

          <motion.p
            initial={{ y: 25, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 max-w-xl text-lg leading-8 text-gray-600"
          >
            {profile.subtitle} I build clean, responsive, and user-friendly web
            interfaces with React, Next.js, TypeScript, and modern UI tools.
          </motion.p>

          <motion.div
            initial={{ y: 25, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <motion.a
              whileHover={{ y: -4, scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href="#projects"
              className="rounded-full bg-[#1E3A8A] px-7 py-3 font-semibold text-white shadow-lg shadow-blue-900/20 transition"
            >
              View Projects
            </motion.a>

            <motion.a
              whileHover={{ y: -4, scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href="#contact"
              className="rounded-full border border-[#111827]/20 px-7 py-3 font-semibold text-[#111827] transition hover:border-[#1E3A8A] hover:text-[#1E3A8A]"
            >
              Contact Me
            </motion.a>
          </motion.div>

          <motion.div
            initial={{ y: 25, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-8 flex gap-4"
          >
            <motion.a
              whileHover={{ y: -5, rotate: -5 }}
              href={profile.linkedin}
              target="_blank"
              className="rounded-full border border-black/10 bg-white p-3 text-2xl text-gray-600 shadow-sm transition hover:text-[#1E3A8A]"
            >
              <FaLinkedin />
            </motion.a>

            <motion.a
              whileHover={{ y: -5, rotate: 5 }}
              href={profile.github}
              target="_blank"
              className="rounded-full border border-black/10 bg-white p-3 text-2xl text-gray-600 shadow-sm transition hover:text-[#1E3A8A]"
            >
              <FaGithub />
            </motion.a>
          </motion.div>
        </div>

        <motion.div
          initial={{ scale: 0.9, opacity: 0, rotate: -3 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <motion.div
            animate={{ y: [0, -14, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="relative rounded-[2rem] border border-black/10 bg-white/80 p-6 shadow-2xl shadow-black/10 backdrop-blur-md"
          >
            <motion.div
              animate={{ rotate: [0, 3, 0] }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -right-4 -top-4 h-20 w-20 rounded-3xl bg-[#C9A227]/30 blur-sm"
            />

            <motion.div
              animate={{ rotate: [0, -4, 0] }}
              transition={{
                duration: 7,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -bottom-4 -left-4 h-24 w-24 rounded-full bg-[#1E3A8A]/20 blur-sm"
            />

            <div className="relative rounded-[1.5rem] bg-[#111827] p-8 text-white">
              <p className="text-sm text-gray-300">Currently</p>

              <h2 className="mt-3 text-3xl font-bold leading-tight">
                Teaching Assistant & Front-End Developer
              </h2>

              <p className="mt-6 leading-7 text-gray-300">
                Building polished, responsive, and maintainable web interfaces
                using React, Next.js, TypeScript, and modern frontend
                architecture.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-4">
                <motion.div
                  whileHover={{ y: -6, scale: 1.04 }}
                  className="rounded-2xl bg-white/10 p-4"
                >
                  <p className="text-3xl font-bold">2+</p>
                  <p className="text-sm text-gray-300">Years Experience</p>
                </motion.div>

                <motion.div
                  whileHover={{ y: -6, scale: 1.04 }}
                  className="rounded-2xl bg-white/10 p-4"
                >
                  <p className="text-3xl font-bold">Top 5</p>
                  <p className="text-sm text-gray-300">Academic Ranking</p>
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.5 }}
                className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-4"
              >
                <p className="text-sm text-gray-300">Main Stack</p>

                <div className="mt-3 flex flex-wrap gap-2">
                  {mainStack.map((item, index) => (
                    <motion.span
                      key={item}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.9 + index * 0.08 }}
                      whileHover={{ y: -3, scale: 1.06 }}
                      className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white"
                    >
                      {item}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}