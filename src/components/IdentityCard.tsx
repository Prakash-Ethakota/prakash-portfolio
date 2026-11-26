"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { RotateCw, Cpu, GraduationCap, MapPin, Mail } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { PROFILE } from "@/data/portfolio";

export default function IdentityCard() {
  const [flipped, setFlipped] = useState(false);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: -y * 16,
      rotateY: x * 18,
    });
  };

  const resetTilt = () => setTilt({ rotateX: 0, rotateY: 0 });

  return (
    <section id="identity" className="relative py-24 px-6">
      <div className="mx-auto max-w-6xl">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Context */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <span className="font-mono-code text-xs uppercase tracking-[0.25em] text-indigo-400">
              01 // Digital Identity
            </span>
            <h2 className="font-display mt-3 text-3xl font-bold text-white sm:text-4xl">
              Interactive Developer Pass
            </h2>
            <p className="mt-4 text-base leading-relaxed text-zinc-400">
              Move your cursor across the card for subtle 3D depth, or click it
              to flip between my profile badge and engineering summary.
            </p>
            <button
              type="button"
              onClick={() => setFlipped((f) => !f)}
              className="mt-6 inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/5 px-4 py-2.5 text-sm font-medium text-zinc-200 transition-all hover:border-indigo-400/50 hover:bg-indigo-500/10"
            >
              <RotateCw className="h-4 w-4 text-indigo-400" />
              <span>{flipped ? "Show Front Side" : "Flip Identity Card"}</span>
            </button>
          </motion.div>

          {/* Right 3D Floating Flip Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="flex justify-center lg:col-span-7"
          >
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              className="w-full max-w-[440px]"
              style={{ perspective: 1200 }}
            >
              <div
                onMouseMove={handleMouseMove}
                onMouseLeave={resetTilt}
                onClick={() => setFlipped((f) => !f)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setFlipped((f) => !f);
                  }
                }}
                aria-label="Interactive 3D Digital Identity Card — click to flip"
                className="relative h-[280px] w-full cursor-pointer select-none sm:h-[290px]"
                style={{
                  transformStyle: "preserve-3d",
                  transform: `rotateX(${tilt.rotateX}deg) rotateY(${
                    tilt.rotateY + (flipped ? 180 : 0)
                  }deg)`,
                  transition: "transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              >
                {/* FRONT FACE */}
                <div
                  className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-br from-[#121324] via-[#0a0b14] to-[#0d1526] p-6 shadow-[0_24px_60px_rgba(0,0,0,0.65)]"
                  style={{ backfaceVisibility: "hidden" }}
                >
                  {/* Holographic top accent */}
                  <div className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-indigo-500/20 blur-3xl" />
                  <div className="pointer-events-none absolute -bottom-24 -left-24 h-56 w-56 rounded-full bg-cyan-500/15 blur-3xl" />

                  <div className="relative flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-indigo-400/40 bg-indigo-500/15 font-display text-lg font-bold text-indigo-300">
                        {PROFILE.initials}
                      </div>
                      <div>
                        <span className="font-mono-code text-[10px] uppercase tracking-[0.22em] text-cyan-300">
                          {PROFILE.idCode}
                        </span>
                        <h3 className="font-display text-xl font-bold text-white">
                          {PROFILE.name}
                        </h3>
                      </div>
                    </div>
                    <Cpu className="h-6 w-6 text-indigo-400/80" />
                  </div>

                  <div className="relative space-y-2">
                    <p className="text-sm font-medium text-indigo-300">
                      {PROFILE.title}
                    </p>
                    <div className="flex items-center gap-2 text-xs text-zinc-400">
                      <GraduationCap className="h-4 w-4 text-zinc-500" />
                      <span>{PROFILE.institution}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-zinc-400">
                      <MapPin className="h-4 w-4 text-zinc-500" />
                      <span>{PROFILE.location}</span>
                    </div>
                  </div>

                  <div className="relative flex items-center justify-between border-t border-white/10 pt-3">
                    <div className="flex gap-2">
                      {["Python", "Java", "C", "ML"].map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 font-mono-code text-[10px] text-zinc-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="font-mono-code text-[10px] text-zinc-500">
                      CLICK TO FLIP →
                    </span>
                  </div>
                </div>

                {/* BACK FACE */}
                <div
                  className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-3xl border border-indigo-400/30 bg-gradient-to-br from-[#0e1020] via-[#080911] to-[#111827] p-6 shadow-[0_24px_60px_rgba(0,0,0,0.65)]"
                  style={{
                    backfaceVisibility: "hidden",
                    transform: "rotateY(180deg)",
                  }}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono-code text-xs uppercase tracking-[0.2em] text-indigo-300">
                      Developer Summary
                    </span>
                    <span className="rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] text-emerald-300">
                      Active Builder
                    </span>
                  </div>

                  <p className="text-sm leading-relaxed text-zinc-300">
                    B.Tech AI &amp; ML student passionate about building
                    practical software—from AI-powered coding assistants to
                    clean, responsive web apps using Python, Java, C, and modern
                    web tools.
                  </p>

                  <div className="flex items-center justify-between border-t border-white/10 pt-4">
                    <div className="flex items-center gap-3">
                      <a
                        href={PROFILE.github}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-zinc-200 transition-colors hover:border-indigo-400/50 hover:text-white"
                      >
                        <FaGithub className="h-3.5 w-3.5" />
                        <span>GitHub</span>
                      </a>
                      <a
                        href={`mailto:${PROFILE.email}`}
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-zinc-200 transition-colors hover:border-indigo-400/50 hover:text-white"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        <span>Email</span>
                      </a>
                    </div>
                    <span className="font-mono-code text-[10px] text-zinc-500">
                      ← FLIP BACK
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
