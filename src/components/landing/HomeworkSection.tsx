"use client";

import { motion } from "motion/react";
import {
  Upload,
  ListChecks,
  Lightbulb,
  MessageCircle,
  CheckCircle,
  Clock,
  FileText,
} from "lucide-react";

const features = [
  {
    icon: Upload,
    title: "Upload tugas dengan mudah",
    description:
      "Foto atau upload file tugas bahasa Inggrismu — essay, grammar exercise, reading comprehension, dan lainnya.",
  },
  {
    icon: ListChecks,
    title: "Penjelasan langkah demi langkah",
    description:
      "Setiap jawaban dilengkapi penjelasan detail sehingga kamu benar-benar memahami materinya.",
  },
  {
    icon: Lightbulb,
    title: "Bimbingan belajar, bukan jawaban instan",
    description:
      "Kami membimbing cara berpikir, bukan hanya memberikan jawaban. Kamu belajar untuk jangka panjang.",
  },
  {
    icon: MessageCircle,
    title: "Feedback dari tutor berpengalaman",
    description:
      "Tutor kami memberikan feedback personal untuk membantumu berkembang lebih cepat.",
  },
];

const reviewStages = [
  { label: "Upload", completed: true },
  { label: "Review", active: true },
  { label: "Feedback", completed: false },
  { label: "Done", completed: false },
];

const featureContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.2,
    },
  },
};

const featureItemVariants = {
  hidden: { opacity: 0, x: -30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export default function HomeworkSection() {
  return (
    <section className="relative bg-background py-20 md:py-28 overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-1/2 right-0 w-80 h-80 bg-accent-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
      <div className="absolute bottom-0 left-1/4 w-64 h-64 bg-primary-500/5 rounded-full blur-3xl translate-y-1/2" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-14 md:mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Bantuan{" "}
            <span className="gradient-text">Tugas &amp; PR</span>
          </h2>
          <p className="text-foreground-secondary text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            Upload tugas bahasa Inggrismu dan dapatkan penjelasan langkah demi
            langkah
          </p>
        </motion.div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Feature List */}
          <motion.div
            variants={featureContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="space-y-6"
          >
            {features.map((feature) => (
              <motion.div
                key={feature.title}
                variants={featureItemVariants}
                className="flex gap-4 group"
              >
                <div className="shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500/10 to-accent-500/10 dark:from-primary-500/20 dark:to-accent-500/20 flex items-center justify-center border border-primary-100 dark:border-primary-500/20 group-hover:shadow-[var(--shadow-md)] transition-shadow duration-300">
                  <feature.icon className="w-5 h-5 text-primary-500" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-foreground mb-1 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-foreground-secondary leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}

            {/* CTA */}
            <motion.div
              variants={featureItemVariants}
              className="pt-4"
            >
              <button className="gradient-bg gradient-bg-hover text-white px-8 py-3.5 rounded-full text-base font-semibold shadow-[var(--shadow-lg)] hover:shadow-[var(--shadow-xl)] transition-all duration-300 cursor-pointer inline-flex items-center gap-2 group">
                Coba Sekarang
                <svg
                  className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </motion.div>
          </motion.div>

          {/* Right: Mock UI Card */}
          <motion.div
            initial={{ opacity: 0, x: 40, rotateY: -5 }}
            whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          >
            <div className="relative">
              {/* Glow behind card */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary-500/20 to-accent-500/20 rounded-2xl blur-2xl scale-95" />

              {/* Card */}
              <div className="relative rounded-2xl border border-border bg-background shadow-[var(--shadow-xl)] overflow-hidden">
                {/* Card Header */}
                <div className="flex items-center justify-between px-6 py-4 border-b border-border-light bg-background-secondary/50">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center shadow-md">
                      <FileText className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-foreground">
                        Tugas: Essay tentang Climate Change
                      </h4>
                      <p className="text-xs text-foreground-muted">
                        Dikirim 2 jam yang lalu
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-warning/10 text-warning border border-warning/20">
                    <Clock className="w-3 h-3" />
                    Sedang Direview
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="px-6 py-5">
                  <div className="flex items-center justify-between mb-2">
                    {reviewStages.map((stage, index) => (
                      <div key={stage.label} className="flex items-center flex-1">
                        <div className="flex flex-col items-center">
                          <div
                            className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                              stage.completed
                                ? "bg-success text-white shadow-md"
                                : stage.active
                                ? "gradient-bg text-white shadow-md animate-pulse-glow"
                                : "bg-background-secondary text-foreground-muted border border-border"
                            }`}
                          >
                            {stage.completed ? (
                              <CheckCircle className="w-4 h-4" />
                            ) : (
                              index + 1
                            )}
                          </div>
                          <span
                            className={`text-[11px] mt-1.5 font-medium ${
                              stage.completed || stage.active
                                ? "text-foreground"
                                : "text-foreground-muted"
                            }`}
                          >
                            {stage.label}
                          </span>
                        </div>
                        {index < reviewStages.length - 1 && (
                          <div
                            className={`flex-1 h-0.5 mx-2 rounded-full mt-[-18px] ${
                              stage.completed
                                ? "bg-success"
                                : "bg-border"
                            }`}
                          />
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Text Excerpt with corrections */}
                <div className="px-6 pb-6">
                  <div className="rounded-xl bg-background-secondary/70 border border-border-light p-4 space-y-3">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-2 h-2 rounded-full bg-primary-500" />
                      <span className="text-xs font-semibold text-foreground-secondary uppercase tracking-wider">
                        Preview Koreksi
                      </span>
                    </div>
                    <p className="text-sm text-foreground leading-relaxed">
                      Climate change{" "}
                      <span className="bg-error/10 text-error line-through px-1 rounded">
                        is effect
                      </span>{" "}
                      <span className="bg-success/10 text-success px-1 rounded font-medium">
                        affects
                      </span>{" "}
                      many{" "}
                      <span className="bg-error/10 text-error line-through px-1 rounded">
                        countrys
                      </span>{" "}
                      <span className="bg-success/10 text-success px-1 rounded font-medium">
                        countries
                      </span>{" "}
                      around the world. The temperature{" "}
                      <span className="bg-error/10 text-error line-through px-1 rounded">
                        have been
                      </span>{" "}
                      <span className="bg-success/10 text-success px-1 rounded font-medium">
                        has been
                      </span>{" "}
                      rising significantly over the past decade.
                    </p>
                    <div className="flex items-center gap-4 pt-2 border-t border-border-light">
                      <div className="flex items-center gap-1.5">
                        <div className="w-3 h-3 rounded-sm bg-error/10 border border-error/20" />
                        <span className="text-xs text-foreground-muted">Salah</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <div className="w-3 h-3 rounded-sm bg-success/10 border border-success/20" />
                        <span className="text-xs text-foreground-muted">Koreksi</span>
                      </div>
                      <div className="ml-auto text-xs text-foreground-muted">
                        3 koreksi ditemukan
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
