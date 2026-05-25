"use client";

import { useState } from "react";
import { motion } from "motion/react";
import {
  ArrowLeftRight,
  BookOpen,
  Volume2,
  MessageSquare,
} from "lucide-react";

type TranslationMode = "formal" | "kasual";

const translations: Record<TranslationMode, { id: string; en: string }> = {
  formal: {
    id: "Saya ingin belajar bahasa Inggris dengan lebih baik",
    en: "I want to learn English better",
  },
  kasual: {
    id: "Aku pengen bisa bahasa Inggris yang lebih oke",
    en: "I wanna get better at English",
  },
};

const featurePills = [
  { icon: BookOpen, label: "Kamus Kata" },
  { icon: MessageSquare, label: "Contoh Kalimat" },
  { icon: Volume2, label: "Cara Pengucapan" },
  { icon: MessageSquare, label: "Frasa Umum" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function TranslationShowcase() {
  const [mode, setMode] = useState<TranslationMode>("formal");
  const [swapped, setSwapped] = useState(false);

  const current = translations[mode];

  const leftLabel = swapped ? "English" : "Bahasa Indonesia";
  const rightLabel = swapped ? "Bahasa Indonesia" : "English";
  const leftText = swapped ? current.en : current.id;
  const rightText = swapped ? current.id : current.en;

  return (
    <section className="relative overflow-hidden bg-background py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col items-center"
        >
          {/* ===== Section Heading ===== */}
          <motion.div variants={itemVariants} className="text-center">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary-200 bg-primary-50 px-4 py-1.5 text-sm font-medium text-primary-600 dark:border-primary-700/40 dark:bg-primary-500/10 dark:text-primary-300">
              <ArrowLeftRight className="h-3.5 w-3.5" />
              Fitur Unggulan
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
              Terjemahan{" "}
              <span className="gradient-text">Instan</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-foreground-secondary">
              Terjemahkan teks antara Bahasa Indonesia dan Inggris dengan mudah
            </p>
          </motion.div>

          {/* ===== Interactive Demo ===== */}
          <motion.div
            variants={itemVariants}
            className="mt-14 w-full max-w-4xl"
          >
            {/* Mode Toggle */}
            <div className="mb-6 flex items-center justify-center gap-2">
              {(["formal", "kasual"] as const).map((m) => (
                <button
                  key={m}
                  onClick={() => setMode(m)}
                  className={`rounded-full px-5 py-2 text-sm font-semibold capitalize transition-all ${
                    mode === m
                      ? "gradient-bg text-white shadow-md"
                      : "bg-background-secondary text-foreground-secondary hover:bg-primary-50 hover:text-primary-600 dark:hover:bg-primary-500/10 dark:hover:text-primary-300"
                  }`}
                >
                  {m === "kasual" ? "Kasual" : "Formal"}
                </button>
              ))}
            </div>

            {/* Translation Card */}
            <div className="rounded-2xl border border-border bg-white shadow-xl dark:bg-slate-800/80">
              <div className="flex flex-col md:flex-row">
                {/* ---- Left Panel ---- */}
                <div className="flex-1 p-6 md:p-8">
                  <div className="mb-4 flex items-center justify-between">
                    <span className="text-sm font-semibold text-foreground-muted">
                      {leftLabel}
                    </span>
                    <button
                      aria-label="Dengarkan pengucapan"
                      className="rounded-lg p-1.5 text-foreground-muted transition-colors hover:bg-primary-50 hover:text-primary-500 dark:hover:bg-primary-500/10"
                    >
                      <Volume2 className="h-4 w-4" />
                    </button>
                  </div>

                  <motion.p
                    key={`left-${mode}-${swapped}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35 }}
                    className="min-h-[72px] text-lg leading-relaxed text-foreground sm:text-xl"
                  >
                    {leftText}
                  </motion.p>
                </div>

                {/* ---- Swap Button ---- */}
                <div className="flex items-center justify-center px-2 py-3 md:py-0">
                  <button
                    onClick={() => setSwapped((s) => !s)}
                    aria-label="Tukar bahasa"
                    className="group flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background-secondary transition-all hover:border-primary-400 hover:bg-primary-50 hover:shadow-md dark:hover:border-primary-500 dark:hover:bg-primary-500/10"
                  >
                    <ArrowLeftRight className="h-4 w-4 text-foreground-muted transition-transform group-hover:rotate-180 group-hover:text-primary-500" />
                  </button>
                </div>

                {/* ---- Right Panel ---- */}
                <div className="flex-1 border-t border-border bg-background-secondary/50 p-6 md:rounded-r-2xl md:border-l md:border-t-0 md:p-8 dark:bg-slate-900/40">
                  <div className="mb-4 flex items-center justify-between">
                    <span className="text-sm font-semibold text-foreground-muted">
                      {rightLabel}
                    </span>
                    <button
                      aria-label="Dengarkan pengucapan"
                      className="rounded-lg p-1.5 text-foreground-muted transition-colors hover:bg-primary-50 hover:text-primary-500 dark:hover:bg-primary-500/10"
                    >
                      <Volume2 className="h-4 w-4" />
                    </button>
                  </div>

                  <motion.p
                    key={`right-${mode}-${swapped}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: 0.1 }}
                    className="min-h-[72px] text-lg font-medium leading-relaxed text-primary-600 sm:text-xl dark:text-primary-400"
                  >
                    {rightText}
                  </motion.p>
                </div>
              </div>

              {/* Bottom bar with word count hint */}
              <div className="flex items-center justify-between border-t border-border px-6 py-3 md:px-8">
                <p className="text-xs text-foreground-muted">
                  {leftText.split(" ").length} kata
                </p>
                <p className="text-xs text-foreground-muted">
                  Powered by EnglishHub AI
                </p>
              </div>
            </div>
          </motion.div>

          {/* ===== Feature Pills ===== */}
          <motion.div
            variants={itemVariants}
            className="mt-10 flex flex-wrap items-center justify-center gap-3"
          >
            {featurePills.map((pill) => {
              const Icon = pill.icon;
              return (
                <span
                  key={pill.label}
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-5 py-2.5 text-sm font-medium text-foreground-secondary shadow-sm transition-all hover:border-primary-300 hover:shadow-md dark:bg-slate-800 dark:hover:border-primary-500"
                >
                  <Icon className="h-4 w-4 text-primary-500" />
                  {pill.label}
                </span>
              );
            })}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
