"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { GraduationCap, MapPin } from "lucide-react";
import { PROFILE, VERIFIED_STATS } from "@/data/portfolio";

function AnimatedCounter({ target }: { target: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 900;
    const stepTime = Math.max(Math.floor(duration / target), 45);
    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start >= target) {
        clearInterval(timer);
      }
    }, stepTime);
    return () => clearInterval(timer);
  }, [inView, target]);

  return <span ref={ref}>{count}</span>;
}

export default function EducationAndImpact() {
  return (
    <section id="education" className="relative py-24 px-6">
      <div className="mx-auto max-w-6xl space-y-16">
        {/* Verified Highlights Strip */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="grid gap-5 rounded-3xl border border-white/10 bg-gradient-to-r from-[#0d0e1a] via-[#090a12] to-[#0d0e1a] p-8 sm:grid-cols-3"
        >
          {VERIFIED_STATS.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-start border-white/10 sm:border-r sm:last:border-r-0 sm:pr-6"
            >
              <div className="font-display text-4xl font-bold text-white sm:text-5xl">
                <AnimatedCounter target={stat.value} />
                <span className="text-indigo-400">{stat.suffix}</span>
              </div>
              <p className="mt-2 text-sm text-zinc-400">{stat.label}</p>
            </div>
          ))}
        </motion.div>

        {/* Education */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <span className="font-mono-code text-xs uppercase tracking-[0.25em] text-indigo-400">
              05 // Education
            </span>
            <h2 className="font-display mt-3 text-3xl font-bold text-white sm:text-4xl">
              Academic Foundation
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden rounded-3xl border border-white/12 bg-white/[0.03] p-7 sm:p-10"
          >
            <div className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-indigo-500/10 blur-3xl" />

            <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-5">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-indigo-400/30 bg-indigo-500/15 text-indigo-300">
                  <GraduationCap className="h-7 w-7" />
                </div>
                <div>
                  <h3 className="font-display text-2xl font-bold text-white">
                    {PROFILE.institution}
                  </h3>
                  <p className="mt-1 text-base font-medium text-indigo-300">
                    {PROFILE.degree}
                  </p>
                  <div className="mt-2 flex items-center gap-2 text-sm text-zinc-400">
                    <MapPin className="h-4 w-4 text-zinc-500" />
                    <span>{PROFILE.location}</span>
                  </div>
                </div>
              </div>

              <div className="self-start rounded-full border border-indigo-400/25 bg-indigo-500/10 px-4 py-1.5 font-mono-code text-xs text-indigo-200 sm:self-center">
                AI &amp; Machine Learning
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
