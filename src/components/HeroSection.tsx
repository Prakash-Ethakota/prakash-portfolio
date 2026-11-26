"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDown, ArrowRight, RotateCcw, Sparkles } from "lucide-react";
import MiniatureCharacter3D from "./MiniatureCharacter3D";
import { PROFILE } from "@/data/portfolio";

export default function HeroSection() {
  const [lineIndex, setLineIndex] = useState(0);
  const [isSpeaking, setIsSpeaking] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setLineIndex((prev) => {
        if (prev < PROFILE.speechLines.length - 1) {
          return prev + 1;
        }
        setIsSpeaking(false);
        return prev;
      });
    }, 3200);

    return () => clearInterval(interval);
  }, []);

  const replayIntro = () => {
    setLineIndex(0);
    setIsSpeaking(true);
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16"
    >
      {/* Ambient cinematic glows */}
      <div className="pointer-events-none absolute -top-32 left-1/4 h-[520px] w-[520px] rounded-full bg-indigo-600/15 blur-[130px]" />
      <div className="pointer-events-none absolute right-1/4 bottom-0 h-[440px] w-[440px] rounded-full bg-cyan-500/10 blur-[130px]" />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-10 px-6 lg:grid-cols-12 lg:gap-8">
        {/* Left: Editorial Hero Typography */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="order-2 flex flex-col items-start lg:order-1 lg:col-span-6"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-indigo-400/25 bg-indigo-500/10 px-3.5 py-1.5 text-xs font-medium text-indigo-300">
            <Sparkles className="h-3.5 w-3.5 text-indigo-400" />
            <span>Open to Internships &amp; Collaborations</span>
          </div>

          <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-[4.25rem] lg:leading-[1.04]">
            PRAKASH
            <span className="block bg-gradient-to-r from-indigo-300 via-white to-cyan-300 bg-clip-text text-transparent">
              ETHAKOTA
            </span>
          </h1>

          <p className="mt-4 font-mono-code text-sm tracking-wide text-indigo-300 sm:text-base">
            {PROFILE.title}
          </p>

          <p className="mt-5 max-w-lg text-base leading-relaxed text-zinc-400 sm:text-lg">
            {PROFILE.tagline}{" "}
            <span className="text-zinc-300">{PROFILE.subTagline}</span>
          </p>

          {/* Two Premium CTA Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-indigo-500 to-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_28px_rgba(99,102,241,0.35)] transition-all hover:scale-[1.02] hover:shadow-[0_0_38px_rgba(99,102,241,0.55)]"
            >
              <span>Explore My Work</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-zinc-200 backdrop-blur-md transition-all hover:border-indigo-400/50 hover:bg-indigo-500/10 hover:text-white"
            >
              Let&apos;s Connect
            </a>
          </div>
        </motion.div>

        {/* Right: 3D Miniature Character + Animated Speech Bubble */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative order-1 flex flex-col items-center lg:order-2 lg:col-span-6"
        >
          {/* Animated Speech Bubble */}
          <div className="relative z-10 -mb-4 w-full max-w-md rounded-2xl border border-white/12 bg-[#0c0c16]/85 p-4 shadow-[0_12px_40px_rgba(0,0,0,0.6)] backdrop-blur-xl sm:p-5">
            <div className="mb-2 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span
                  className={`h-2 w-2 rounded-full ${
                    isSpeaking ? "animate-pulse bg-emerald-400" : "bg-indigo-400"
                  }`}
                />
                <span className="font-mono-code text-[11px] uppercase tracking-wider text-zinc-400">
                  {isSpeaking ? "Prakash • Speaking" : "Prakash • Online"}
                </span>
              </div>
              <button
                type="button"
                onClick={replayIntro}
                title="Replay introduction"
                className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] text-zinc-400 transition-colors hover:bg-white/5 hover:text-white"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Replay</span>
              </button>
            </div>

            <div className="min-h-[3.25rem]">
              <AnimatePresence mode="wait">
                <motion.p
                  key={lineIndex}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.35 }}
                  className="text-sm leading-relaxed text-zinc-100 sm:text-[15px]"
                >
                  &ldquo;{PROFILE.speechLines[lineIndex]}&rdquo;
                </motion.p>
              </AnimatePresence>
            </div>

            {/* Speech progress dots */}
            <div className="mt-3 flex items-center gap-1.5">
              {PROFILE.speechLines.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  aria-label={`Show intro line ${idx + 1}`}
                  onClick={() => {
                    setLineIndex(idx);
                    setIsSpeaking(idx < PROFILE.speechLines.length - 1);
                  }}
                  className={`h-1.5 rounded-full transition-all ${
                    idx === lineIndex
                      ? "w-6 bg-indigo-400"
                      : "w-1.5 bg-white/15 hover:bg-white/30"
                  }`}
                />
              ))}
            </div>

            {/* Bubble pointer */}
            <div className="absolute -bottom-2 left-1/2 h-4 w-4 -translate-x-1/2 rotate-45 border-r border-b border-white/12 bg-[#0c0c16]" />
          </div>

          {/* 3D Miniature Character Canvas */}
          <div className="w-full cursor-grab active:cursor-grabbing">
            <MiniatureCharacter3D isSpeaking={isSpeaking} />
          </div>
        </motion.div>
      </div>

      {/* Subtle Scroll Indicator */}
      <motion.a
        href="#identity"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.8 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs text-zinc-500 transition-colors hover:text-zinc-300 sm:flex"
      >
        <span className="font-mono-code text-[10px] uppercase tracking-[0.25em]">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="h-4 w-4 text-indigo-400" />
        </motion.div>
      </motion.a>
    </section>
  );
}
