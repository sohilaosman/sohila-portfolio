"use client";

import { motion } from "framer-motion";
import { experience } from "@/data/portfolio";

export default function Experience() {
  return (
    <section id="experience" className="relative bg-[#111827] px-6 py-24 text-white">
      <div className="absolute left-[-120px] top-10 h-80 w-80 rounded-full bg-[#1E3A8A]/30 blur-3xl" />
      <div className="absolute right-[-120px] bottom-10 h-80 w-80 rounded-full bg-[#C9A227]/20 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#C9A227]">
            Experience
          </p>

          <h2 className="mt-4 text-4xl font-bold md:text-5xl">
            Professional Journey
          </h2>

          <div className="mt-12 space-y-6">
            {experience.map((item, index) => (
              <motion.div
                key={item.role}
                initial={{ x: -40, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                whileHover={{ x: 8 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur-md transition hover:bg-white/10"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h3 className="text-2xl font-bold">{item.role}</h3>
                    <p className="mt-2 text-[#C9A227]">{item.company}</p>
                  </div>

                  <span className="rounded-full bg-white/10 px-4 py-2 text-sm">
                    {item.date}
                  </span>
                </div>

                <p className="mt-5 leading-7 text-gray-300">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}