"use client";

import { motion } from "framer-motion";
import { projects } from "@/data/portfolio";

export default function Projects() {
  return (
    <section id="projects" className="relative px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#1E3A8A]">
            Projects
          </p>

          <h2 className="mt-4 text-4xl font-bold text-[#111827] md:text-5xl">
            Selected Work
          </h2>

          <p className="mt-5 max-w-2xl leading-7 text-gray-600">
            A collection of academic, freelance, frontend, backend, and
            full-stack projects that reflect my technical background.
          </p>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {projects.map((project, index) => (
              <motion.article
                key={project.title}
                initial={{ y: 45, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                whileHover={{ y: -10, scale: 1.01 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="group overflow-hidden rounded-3xl border border-black/10 bg-white/90 p-7 shadow-sm backdrop-blur-md transition hover:shadow-2xl hover:shadow-black/10"
              >
                <div className="relative mb-6 h-44 overflow-hidden rounded-2xl bg-gradient-to-br from-[#111827] via-[#1E3A8A] to-[#C9A227] p-5 text-white">
                  <motion.div
                    className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-white/10"
                    animate={{ scale: [1, 1.2, 1], rotate: [0, 20, 0] }}
                    transition={{
                      duration: 6,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />

                  <motion.div whileHover={{ x: 8 }} transition={{ duration: 0.3 }}>
                    <p className="text-sm text-white/70">{project.type}</p>

                    <h3 className="mt-4 text-3xl font-bold">
                      {project.title}
                    </h3>
                  </motion.div>
                </div>

                <p className="leading-7 text-gray-600">
                  {project.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.tech.map((item) => (
                    <span
                      key={item}
                      className="rounded-full bg-[#F8F7F4] px-3 py-1 text-xs font-semibold text-gray-600 transition group-hover:bg-[#1E3A8A]/10 group-hover:text-[#1E3A8A]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}