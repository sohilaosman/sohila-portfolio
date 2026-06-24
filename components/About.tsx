"use client";

import { motion } from "framer-motion";
import { education } from "@/data/portfolio";

export default function About() {
  return (
    <section id="about" className="relative px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="grid gap-12 md:grid-cols-[0.8fr_1.2fr]"
        >
          <div>
            <motion.p
              initial={{ x: -30, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-sm font-semibold uppercase tracking-[0.3em] text-[#1E3A8A]"
            >
              About Me
            </motion.p>

            <motion.h2
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mt-4 text-4xl font-bold leading-tight text-[#111827] md:text-5xl"
            >
              Clean code, strong logic, and elegant interfaces.
            </motion.h2>
          </div>

          <div className="space-y-6 text-lg leading-8 text-gray-600">
            <motion.p
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              I am a motivated Computer Science graduate and Teaching Assistant
              at Modern Academy with experience in frontend and backend
              development. My focus is building responsive, maintainable, and
              user-friendly web applications using React.js, Next.js, and modern
              development tools.
            </motion.p>

            <motion.div
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              whileHover={{ y: -8, scale: 1.01 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="rounded-3xl border border-black/10 bg-white/90 p-7 shadow-sm backdrop-blur-md hover:shadow-2xl hover:shadow-black/10"
            >
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#1E3A8A]">
                Education
              </p>

              <h3 className="mt-3 text-2xl font-bold text-[#111827]">
                {education.degree}
              </h3>

              <p className="mt-2 font-semibold text-[#1E3A8A]">
                {education.university}
              </p>

              <p className="mt-4 text-gray-600">{education.details}</p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}