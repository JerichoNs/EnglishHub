"use client";

import { motion } from "motion/react";
import {
  ArrowRight,
  Play,
  MessageCircle,
  Languages,
  GraduationCap,
} from "lucide-react";

const stats = [
  { value: "50K+", label: "Pelajar" },
  { value: "10K+", label: "Pertanyaan Dijawab" },
  { value: "500+", label: "Tutor Aktif" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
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

export function HeroSection() {
  return (
    <section
      className="relative min-h-[90vh] flex items-center overflow-hidden"
      style={{ background: "var(--gradient-hero)" }}
    >
      {/* Dark mode overlay */}
      <div
        className="absolute inset-0 hidden dark:block"
        style={{ background: "var(--gradient-dark-hero)" }}
      />

      {/* ===== Decorative Blobs ===== */}
      <div
        aria-hidden
        className="animate-blob absolute -top-32 -left-32 h-[500px] w-[500px] rounded-full bg-gradient-to-br from-blue-400 to-purple-500 opacity-30 blur-3xl dark:opacity-20"
      />
      <div
        aria-hidden
        className="animate-blob-delay absolute top-1/3 right-0 h-[400px] w-[400px] rounded-full bg-gradient-to-br from-purple-400 to-pink-500 opacity-30 blur-3xl dark:opacity-20"
      />
      <div
        aria-hidden
        className="animate-blob-delay-2 absolute -bottom-24 left-1/3 h-[350px] w-[350px] rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 opacity-30 blur-3xl dark:opacity-20"
      />

      {/* ===== Content ===== */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-12 lg:flex-row lg:items-center lg:gap-16">
          {/* ---------- Left Column ---------- */}
          <motion.div
            className="flex flex-1 flex-col items-center text-center lg:items-start lg:text-left"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Badge */}
            <motion.div variants={itemVariants}>
              <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary-200 bg-primary-50 px-4 py-1.5 text-sm font-medium text-primary-600 dark:border-primary-700/40 dark:bg-primary-500/10 dark:text-primary-300">
                <Play className="h-3.5 w-3.5 fill-current" />
                Platform #1 untuk Pelajar Indonesia
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={itemVariants}
              className="mt-4 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl md:text-6xl lg:text-7xl"
            >
              Belajar Bahasa Inggris
              <br />
              <span className="gradient-text">Jadi Lebih Mudah</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              variants={itemVariants}
              className="mt-6 max-w-xl text-lg leading-relaxed text-foreground-secondary sm:text-xl"
            >
              Platform terlengkap untuk pelajar Indonesia. Tanya jawab,
              terjemahan, konsultasi tutor, latihan speaking, dan komunitas
              belajar — semua dalam satu tempat.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="mt-8 flex flex-col gap-4 sm:flex-row"
            >
              <a
                href="#mulai"
                className="gradient-bg gradient-bg-hover group inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 text-lg font-semibold text-white shadow-lg transition-all hover:shadow-xl"
              >
                Mulai Belajar Gratis
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#fitur"
                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-border px-8 py-4 text-lg font-semibold text-foreground transition-colors hover:border-primary-500 hover:text-primary-500 dark:border-border dark:hover:border-primary-400 dark:hover:text-primary-400"
              >
                <Play className="h-5 w-5" />
                Lihat Fitur
              </a>
            </motion.div>

            {/* Stats Row */}
            <motion.div
              variants={itemVariants}
              className="mt-12 flex flex-wrap items-center justify-center gap-8 lg:justify-start"
            >
              {stats.map((stat, idx) => (
                <div key={stat.label} className="flex items-center gap-3">
                  {idx > 0 && (
                    <div className="hidden h-10 w-px bg-border sm:block" />
                  )}
                  <div className={idx > 0 ? "sm:pl-3" : ""}>
                    <p className="text-2xl font-bold text-foreground sm:text-3xl">
                      {stat.value}
                    </p>
                    <p className="text-sm text-foreground-muted">{stat.label}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* ---------- Right Column: Floating Preview Cards ---------- */}
          <motion.div
            className="relative hidden h-[480px] w-full max-w-md flex-shrink-0 lg:block xl:max-w-lg"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Translation Card */}
            <div className="animate-float absolute left-0 top-4 z-20 w-72 rounded-2xl border border-border-light bg-white/90 p-5 shadow-xl backdrop-blur-md dark:border-border dark:bg-slate-800/90">
              <div className="mb-3 flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-500/20">
                  <Languages className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                </div>
                <span className="text-sm font-semibold text-foreground">
                  Terjemahan Instan
                </span>
              </div>
              <div className="space-y-2 rounded-xl bg-background-secondary p-3">
                <p className="text-xs text-foreground-muted">Bahasa Indonesia</p>
                <p className="text-sm text-foreground">
                  Apa kabar? Senang bertemu denganmu.
                </p>
                <div className="my-1 h-px w-full bg-border" />
                <p className="text-xs text-foreground-muted">English</p>
                <p className="text-sm font-medium text-primary-600 dark:text-primary-400">
                  How are you? Nice to meet you.
                </p>
              </div>
            </div>

            {/* Q&A Card */}
            <div className="animate-float-delay absolute right-0 top-32 z-30 w-64 rounded-2xl border border-border-light bg-white/90 p-5 shadow-xl backdrop-blur-md dark:border-border dark:bg-slate-800/90">
              <div className="mb-3 flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-100 dark:bg-purple-500/20">
                  <MessageCircle className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                </div>
                <span className="text-sm font-semibold text-foreground">
                  Tanya Jawab
                </span>
              </div>
              <div className="space-y-2">
                <div className="rounded-lg bg-background-secondary p-2.5">
                  <p className="text-xs text-foreground-secondary">
                    &quot;Kapan pakai present perfect?&quot;
                  </p>
                </div>
                <div className="rounded-lg bg-primary-50 p-2.5 dark:bg-primary-500/10">
                  <p className="text-xs text-primary-700 dark:text-primary-300">
                    &quot;Present perfect digunakan untuk aksi yang dimulai di masa
                    lalu dan masih berlanjut...&quot;
                  </p>
                </div>
              </div>
            </div>

            {/* Tutor Card */}
            <div className="animate-float-slow absolute bottom-0 left-8 z-10 w-60 rounded-2xl border border-border-light bg-white/90 p-5 shadow-xl backdrop-blur-md dark:border-border dark:bg-slate-800/90">
              <div className="mb-3 flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-green-100 dark:bg-green-500/20">
                  <GraduationCap className="h-4 w-4 text-green-600 dark:text-green-400" />
                </div>
                <span className="text-sm font-semibold text-foreground">
                  Tutor Online
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  {[
                    "bg-gradient-to-br from-blue-400 to-blue-600",
                    "bg-gradient-to-br from-purple-400 to-purple-600",
                    "bg-gradient-to-br from-pink-400 to-pink-600",
                  ].map((gradient, i) => (
                    <div
                      key={i}
                      className={`flex h-8 w-8 items-center justify-center rounded-full border-2 border-white text-[10px] font-bold text-white dark:border-slate-800 ${gradient}`}
                    >
                      {["RA", "BD", "KS"][i]}
                    </div>
                  ))}
                </div>
                <div>
                  <p className="text-xs font-medium text-foreground">
                    3 tutor online
                  </p>
                  <p className="text-[10px] text-success">● Tersedia sekarang</p>
                </div>
              </div>
            </div>

            {/* Decorative ring */}
            <div className="absolute left-1/2 top-1/2 -z-10 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary-200/50 dark:border-primary-700/20" />
            <div className="absolute left-1/2 top-1/2 -z-10 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary-100/40 dark:border-primary-800/10" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
