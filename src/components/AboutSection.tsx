"use client";

import { motion } from "framer-motion";
import { FOCUS_AREAS, PROFILE } from "@/data/portfolio";

export default function AboutSection() {
  return (
    <section id="about" className="relative py-24 px-6">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <span className="font-mono-code text-xs uppercase tracking-[0.25em] text-indigo-400">
            02 // About Me
          </span>
          <h2 className="font-display mt-3 text-3xl font-bold text-white sm:text-4xl">
            Engineering with Curiosity &amp; Purpose
          </h2>
        </motion.div>

        <div className="grid gap-10 lg:grid-cols-12">
          {/* Editorial Bio */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-5 text-base leading-relaxed text-zinc-300 sm:text-lg lg:col-span-6"
          >
            <p>
              I&apos;m an{" "}
              <span className="font-semibold text-indigo-300">
                AI/ML student
              </span>{" "}
              at{" "}
              <span className="font-semibold text-white">
                {PROFILE.institution}
              </span>
              , passionate about building technology that solves real problems.
              I work primarily with{" "}
              <span className="text-indigo-300">Python</span>,{" "}
              <span className="text-indigo-300">Java</span>, and{" "}
              <span className="text-indigo-300">C</span>.
            </p>
            <p className="text-zinc-400">
              I enjoy shipping projects — from AI-powered coding assistants to
              clean, responsive web apps. Always open to collaborations,
              internships, and opportunities in AI and software development.
            </p>

            <div className="pt-2">
              <div className="inline-flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-zinc-300">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.8)]" />
                <span>
                  Currently pursuing B.Tech in AI &amp; Machine Learning
                </span>
              </div>
            </div>
          </motion.div>

          {/* Focus Area Grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            {FOCUS_AREAS.map((area, idx) => (
              <motion.div
                key={area.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                whileHover={{ y: -4 }}
                className="group rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-colors hover:border-indigo-400/40 hover:bg-indigo-500/[0.06]"
              >
                <span className="font-mono-code text-[10px] uppercase tracking-[0.2em] text-indigo-400">
                  {area.tag}
                </span>
                <h3 className="font-display mt-2 text-lg font-semibold text-white group-hover:text-indigo-200">
                  {area.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  {area.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
