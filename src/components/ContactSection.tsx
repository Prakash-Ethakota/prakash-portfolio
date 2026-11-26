"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Copy, Mail, ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { PROFILE } from "@/data/portfolio";

export default function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored if clipboard permission denied
    }
  };

  return (
    <>
      <section id="contact" className="relative py-28 px-6">
        <div className="mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65 }}
            className="relative overflow-hidden rounded-3xl border border-white/12 bg-gradient-to-br from-[#101223] via-[#090a12] to-[#0e1525] p-8 text-center shadow-[0_24px_80px_rgba(0,0,0,0.6)] sm:p-14"
          >
            <div className="pointer-events-none absolute -top-28 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-indigo-500/20 blur-[100px]" />

            <span className="font-mono-code text-xs uppercase tracking-[0.25em] text-indigo-400">
              06 // Get In Touch
            </span>
            <h2 className="font-display mt-4 text-3xl font-bold text-white sm:text-5xl">
              Have an interesting problem to solve?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg">
              Let&apos;s build something meaningful. I&apos;m open to
              internships, collaborations, and opportunities in AI/ML and
              software development.
            </p>

            {/* Primary Actions */}
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-indigo-500 to-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_28px_rgba(99,102,241,0.4)] transition-all hover:scale-[1.02]"
              >
                <Mail className="h-4 w-4" />
                <span>Send an Email</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3.5 text-sm font-medium text-zinc-200 transition-all hover:border-indigo-400/50 hover:bg-indigo-500/10"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-400" />
                    <span className="text-emerald-300">Email Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-indigo-400" />
                    <span>{PROFILE.email}</span>
                  </>
                )}
              </button>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3.5 text-sm font-medium text-zinc-200 transition-all hover:border-indigo-400/50 hover:bg-indigo-500/10"
              >
                <FaGithub className="h-4 w-4" />
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <footer className="border-t border-white/8 py-10 px-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-sm text-zinc-500">
            Designed &amp; built for{" "}
            <span className="text-zinc-300">{PROFILE.name}</span>
          </p>
          <div className="flex items-center gap-5 text-sm text-zinc-400">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-indigo-400"
            >
              <FaGithub className="h-4 w-4" />
              <span>GitHub</span>
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-indigo-400"
            >
              <Mail className="h-4 w-4" />
              <span>Email</span>
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
