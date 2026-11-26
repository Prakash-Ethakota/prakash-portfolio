"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ExternalLink, Sparkles, Terminal, Grid3X3, Calculator, CheckSquare } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { PROJECTS, ProjectItem } from "@/data/portfolio";

function ProjectVisualPreview({ project }: { project: ProjectItem }) {
  return (
    <div
      className={`relative flex h-44 w-full items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br ${project.gradient} p-5`}
    >
      {/* Subtle animated grid */}
      <div className="bg-noise pointer-events-none absolute inset-0 opacity-60" />

      {project.previewType === "ai-assistant" && (
        <div className="relative w-full max-w-[280px] rounded-xl border border-indigo-400/30 bg-[#090a14]/90 p-3.5 shadow-xl">
          <div className="mb-2 flex items-center gap-2 text-[11px] font-mono-code text-indigo-300">
            <Terminal className="h-3.5 w-3.5" />
            <span>ai_assistant.py</span>
          </div>
          <div className="space-y-1.5 font-mono-code text-[11px] text-zinc-300">
            <div className="text-emerald-400">&gt; Challenge: Two Sum</div>
            <div className="text-zinc-400">Analyzing solution...</div>
            <div className="inline-flex items-center gap-1 rounded bg-indigo-500/20 px-2 py-0.5 text-indigo-200">
              <Sparkles className="h-3 w-3" /> Guided Hint Ready
            </div>
          </div>
        </div>
      )}

      {project.previewType === "tic-tac-toe" && (
        <div className="relative grid grid-cols-3 gap-1.5 rounded-xl border border-sky-400/30 bg-[#090a14]/90 p-3 shadow-xl">
          {["X", "O", "X", "", "X", "O", "O", "", "X"].map((cell, i) => (
            <div
              key={i}
              className={`flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 font-display text-sm font-bold ${
                cell === "X"
                  ? "bg-sky-500/15 text-sky-300"
                  : cell === "O"
                  ? "bg-indigo-500/15 text-indigo-300"
                  : "bg-white/[0.02]"
              }`}
            >
              {cell}
            </div>
          ))}
        </div>
      )}

      {project.previewType === "marks-calc" && (
        <div className="relative w-full max-w-[260px] rounded-xl border border-emerald-400/30 bg-[#090a14]/90 p-3.5 shadow-xl">
          <div className="mb-2 flex items-center justify-between text-[11px] font-mono-code text-emerald-300">
            <span className="flex items-center gap-1.5">
              <Calculator className="h-3.5 w-3.5" /> Marks Summary
            </span>
            <span>92%</span>
          </div>
          <div className="space-y-2">
            <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
              <div className="h-full w-[92%] rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400" />
            </div>
            <div className="flex justify-between font-mono-code text-[10px] text-zinc-400">
              <span>Total: 460 / 500</span>
              <span className="text-emerald-300">Grade A+</span>
            </div>
          </div>
        </div>
      )}

      {project.previewType === "habit-tracker" && (
        <div className="relative w-full max-w-[260px] rounded-xl border border-fuchsia-400/30 bg-[#090a14]/90 p-3.5 shadow-xl">
          <div className="mb-2.5 flex items-center gap-1.5 font-mono-code text-[11px] text-fuchsia-300">
            <CheckSquare className="h-3.5 w-3.5" />
            <span>Daily Streak</span>
          </div>
          <div className="grid grid-cols-7 gap-1.5">
            {[true, true, true, false, true, true, true].map((done, idx) => (
              <div
                key={idx}
                className={`h-6 rounded-md border ${
                  done
                    ? "border-fuchsia-400/50 bg-fuchsia-500/25"
                    : "border-white/10 bg-white/5"
                }`}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function ProjectsSection() {
  const [expandedId, setExpandedId] = useState<string | null>(PROJECTS[0].id);

  return (
    <section id="projects" className="relative py-24 px-6">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <span className="font-mono-code text-xs uppercase tracking-[0.25em] text-indigo-400">
            04 // Featured Work
          </span>
          <h2 className="font-display mt-3 text-3xl font-bold text-white sm:text-4xl">
            Selected Projects
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-zinc-400 sm:text-base">
            Real-world applications and experiments built with Python,
            JavaScript, HTML, and CSS — each linked directly to its GitHub
            repository.
          </p>
        </motion.div>

        <div className="grid gap-7 md:grid-cols-2">
          {PROJECTS.map((project, idx) => {
            const isExpanded = expandedId === project.id;
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
                className="group flex flex-col justify-between rounded-3xl border border-white/10 bg-[#0a0b13]/90 p-5 transition-all hover:border-indigo-400/40 hover:shadow-[0_18px_50px_rgba(0,0,0,0.55)] sm:p-6"
              >
                <div>
                  <ProjectVisualPreview project={project} />

                  <div className="mt-5 flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-display text-xl font-bold text-white transition-colors group-hover:text-indigo-300">
                        {project.title}
                      </h3>
                      <p className="mt-1 text-xs font-medium text-indigo-300/80">
                        {project.tagline}
                      </p>
                    </div>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Open ${project.title} on GitHub`}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-white/12 bg-white/5 px-3 py-2 text-xs font-medium text-zinc-200 transition-all hover:border-indigo-400/50 hover:bg-indigo-500/15 hover:text-white"
                    >
                      <FaGithub className="h-3.5 w-3.5" />
                      <span>Code</span>
                      <ExternalLink className="h-3 w-3 opacity-70" />
                    </a>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                    {project.description}
                  </p>

                  {/* Tech Tags */}
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-indigo-400/20 bg-indigo-500/10 px-3 py-1 font-mono-code text-[11px] text-indigo-200"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Expandable Highlights */}
                <div className="mt-5 border-t border-white/8 pt-4">
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedId(isExpanded ? null : project.id)
                    }
                    className="flex w-full items-center justify-between text-xs font-medium text-zinc-400 transition-colors hover:text-white"
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <Grid3X3 className="h-3.5 w-3.5 text-indigo-400" />
                      <span>Project Highlights</span>
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-300 ${
                        isExpanded ? "rotate-180 text-indigo-400" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.ul
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden pt-3 space-y-2 text-xs leading-relaxed text-zinc-300"
                      >
                        {project.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-indigo-400" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
