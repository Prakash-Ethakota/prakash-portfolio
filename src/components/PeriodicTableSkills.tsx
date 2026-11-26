"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Sparkles } from "lucide-react";
import {
  SKILLS_PERIODIC,
  SKILL_CATEGORIES,
  SkillElement,
} from "@/data/portfolio";

export default function PeriodicTableSkills() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selectedSkill, setSelectedSkill] = useState<SkillElement | null>(
    SKILLS_PERIODIC[0]
  );

  const filteredSkills =
    activeCategory === "All"
      ? SKILLS_PERIODIC
      : SKILLS_PERIODIC.filter((s) => s.category === activeCategory);

  return (
    <section id="skills" className="relative py-24 px-6">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <span className="font-mono-code text-xs uppercase tracking-[0.25em] text-indigo-400">
              03 // Technical Elements
            </span>
            <h2 className="font-display mt-3 text-3xl font-bold text-white sm:text-4xl">
              Interactive Skills Periodic Table
            </h2>
            <p className="mt-3 max-w-xl text-sm text-zinc-400 sm:text-base">
              Click any element tile to inspect how I use it across AI/ML,
              core programming, and web development.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {SKILL_CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-xl border px-3.5 py-1.5 text-xs font-medium transition-all ${
                    active
                      ? "border-indigo-400/60 bg-indigo-500/20 text-indigo-200 shadow-[0_0_18px_rgba(99,102,241,0.25)]"
                      : "border-white/10 bg-white/[0.03] text-zinc-400 hover:border-white/25 hover:text-zinc-200"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Periodic Table Grid */}
        <motion.div
          layout
          className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => {
              const isSelected = selectedSkill?.symbol === skill.symbol;
              return (
                <motion.button
                  layout
                  key={skill.symbol}
                  type="button"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  whileHover={{ y: -5, scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.22 }}
                  onClick={() => setSelectedSkill(skill)}
                  className={`group relative flex aspect-square flex-col justify-between rounded-2xl border bg-[#0b0c16]/90 p-4 text-left transition-all ${
                    skill.accent
                  } ${skill.glow} ${
                    isSelected
                      ? "ring-2 ring-indigo-400/70 bg-indigo-500/[0.08]"
                      : ""
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono-code text-[11px] text-zinc-500">
                      {String(skill.number).padStart(2, "0")}
                    </span>
                    <span className="h-1.5 w-1.5 rounded-full bg-current opacity-60 transition-opacity group-hover:opacity-100" />
                  </div>

                  <div>
                    <div className="font-display text-3xl font-bold tracking-tight">
                      {skill.symbol}
                    </div>
                    <div className="mt-1 truncate text-xs font-semibold text-white">
                      {skill.name}
                    </div>
                  </div>

                  <div className="truncate font-mono-code text-[9px] uppercase tracking-wider text-zinc-500">
                    {skill.category}
                  </div>
                </motion.button>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Element Inspector Panel */}
        <AnimatePresence mode="wait">
          {selectedSkill && (
            <motion.div
              key={selectedSkill.symbol}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="mt-8 rounded-2xl border border-white/12 bg-gradient-to-r from-[#0e101d] via-[#0a0b14] to-[#0e101d] p-6 shadow-[0_12px_40px_rgba(0,0,0,0.45)]"
            >
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div className="flex items-center gap-4">
                  <div
                    className={`flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-2xl border bg-white/[0.03] ${selectedSkill.accent}`}
                  >
                    <span className="font-mono-code text-[10px] opacity-70">
                      {String(selectedSkill.number).padStart(2, "0")}
                    </span>
                    <span className="font-display text-2xl font-bold">
                      {selectedSkill.symbol}
                    </span>
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="font-display text-xl font-bold text-white">
                        {selectedSkill.name}
                      </h3>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${selectedSkill.badgeBg}`}
                      >
                        {selectedSkill.category}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-zinc-300">
                      {selectedSkill.summary}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedSkill(null)}
                  aria-label="Close skill details"
                  className="self-start rounded-lg border border-white/10 bg-white/5 p-2 text-zinc-400 transition-colors hover:text-white sm:self-center"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="mt-4 flex items-center gap-2 border-t border-white/5 pt-3 font-mono-code text-[11px] text-zinc-500">
                <Sparkles className="h-3.5 w-3.5 text-indigo-400" />
                <span>Verified in Prakash&apos;s active toolkit</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
