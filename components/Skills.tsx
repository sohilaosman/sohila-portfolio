"use client";

import { motion } from "framer-motion";
import { skills } from "@/data/portfolio";

export default function Skills() {
  return (
    <section id="skills" className="relative bg-white px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#1E3A8A]">
            Skills
          </p>

          <h2 className="mt-4 text-4xl font-bold text-[#111827] md:text-5xl">
            Technologies I work with
          </h2>

          <p className="mt-5 max-w-2xl leading-7 text-gray-600">
            A balanced skill set across frontend development, backend logic,
            databases, and computer science fundamentals.
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            {skills.map((skill, index) => (
              <motion.span
                key={skill}
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                whileHover={{ y: -6, scale: 1.05 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.03 }}
                className="cursor-default rounded-full border border-black/10 bg-[#F8F7F4] px-5 py-3 text-sm font-semibold text-gray-700 shadow-sm transition hover:border-[#1E3A8A] hover:bg-white hover:text-[#1E3A8A] hover:shadow-lg"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}