"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Check, X, Sparkles, Crown, Zap } from "lucide-react";

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

interface PricingTier {
  id: string;
  name: string;
  icon: React.ReactNode;
  monthlyPrice: number;
  yearlyPrice: number;
  description: string;
  features: { text: string; included: boolean }[];
  cta: string;
  popular?: boolean;
}

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const tiers: PricingTier[] = [
  {
    id: "free",
    name: "Gratis",
    icon: <Zap className="h-6 w-6" />,
    monthlyPrice: 0,
    yearlyPrice: 0,
    description: "Mulai belajar tanpa biaya",
    features: [
      { text: "Akses komunitas", included: true },
      { text: "Terjemahan dasar", included: true },
      { text: "Diskusi publik", included: true },
      { text: "5 pertanyaan per hari", included: true },
      { text: "Konsultasi tutor", included: false },
      { text: "Pengecekan tugas", included: false },
    ],
    cta: "Mulai Gratis",
  },
  {
    id: "premium",
    name: "Premium",
    icon: <Sparkles className="h-6 w-6" />,
    monthlyPrice: 99000,
    yearlyPrice: 79000,
    description: "Untuk pelajar yang serius",
    features: [
      { text: "Semua fitur Gratis", included: true },
      { text: "Konsultasi tutor (5x/bulan)", included: true },
      { text: "Pengecekan tugas unlimited", included: true },
      { text: "Latihan speaking", included: true },
      { text: "Prioritas jawaban", included: true },
      { text: "Mentoring TOEFL/IELTS", included: false },
    ],
    cta: "Pilih Premium",
    popular: true,
  },
  {
    id: "pro",
    name: "Pro",
    icon: <Crown className="h-6 w-6" />,
    monthlyPrice: 199000,
    yearlyPrice: 159000,
    description: "Akses penuh tanpa batas",
    features: [
      { text: "Semua fitur Premium", included: true },
      { text: "Konsultasi tutor unlimited", included: true },
      { text: "Mentoring TOEFL/IELTS", included: true },
      { text: "Sesi 1-on-1 mingguan", included: true },
      { text: "Sertifikat kelulusan", included: true },
      { text: "Akses materi eksklusif", included: true },
    ],
    cta: "Pilih Pro",
  },
];

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

function formatRupiah(amount: number): string {
  if (amount === 0) return "0";
  return amount.toLocaleString("id-ID");
}

/* ------------------------------------------------------------------ */
/*  PricingCard                                                        */
/* ------------------------------------------------------------------ */

function PricingCard({
  tier,
  isYearly,
  index,
}: {
  tier: PricingTier;
  isYearly: boolean;
  index: number;
}) {
  const price = isYearly ? tier.yearlyPrice : tier.monthlyPrice;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.6,
        delay: index * 0.15,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`relative flex flex-col rounded-2xl border transition-shadow duration-300 ${
        tier.popular
          ? "z-10 scale-[1.02] border-transparent bg-background shadow-xl shadow-primary-500/10 ring-2 ring-primary-500/40 lg:scale-105"
          : "border-border bg-background shadow-lg hover:shadow-xl"
      }`}
    >
      {/* Popular badge */}
      {tier.popular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2">
          <span className="gradient-bg inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold tracking-wide text-white shadow-lg shadow-primary-500/30">
            <Sparkles className="h-3.5 w-3.5" />
            POPULAR
          </span>
        </div>
      )}

      {/* Gradient glow behind popular card */}
      {tier.popular && (
        <div
          aria-hidden
          className="pointer-events-none absolute -inset-px -z-10 rounded-2xl bg-gradient-to-b from-primary-500/20 via-accent-500/10 to-transparent blur-lg"
        />
      )}

      <div className="flex flex-1 flex-col p-6 sm:p-8">
        {/* Header */}
        <div className="mb-6 flex items-center gap-3">
          <div
            className={`flex h-10 w-10 items-center justify-center rounded-xl ${
              tier.popular
                ? "gradient-bg text-white shadow-md shadow-primary-500/20"
                : "bg-primary-50 text-primary-600 dark:bg-primary-500/10 dark:text-primary-400"
            }`}
          >
            {tier.icon}
          </div>
          <div>
            <h3 className="text-lg font-bold text-foreground">{tier.name}</h3>
            <p className="text-xs text-foreground-muted">{tier.description}</p>
          </div>
        </div>

        {/* Price */}
        <div className="mb-8">
          <div className="flex items-baseline gap-1">
            <span className="text-sm font-medium text-foreground-secondary">
              Rp
            </span>
            <span className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
              {formatRupiah(price)}
            </span>
          </div>
          {tier.monthlyPrice > 0 && (
            <p className="mt-1 text-sm text-foreground-muted">
              per bulan{isYearly ? " (hemat 20%)" : ""}
            </p>
          )}
          {tier.monthlyPrice === 0 && (
            <p className="mt-1 text-sm text-foreground-muted">
              selamanya gratis
            </p>
          )}
        </div>

        {/* Divider */}
        <div className="mb-6 h-px bg-border" />

        {/* Features */}
        <ul className="mb-8 flex flex-1 flex-col gap-3">
          {tier.features.map((feature) => (
            <li key={feature.text} className="flex items-start gap-3">
              {feature.included ? (
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-success" />
              ) : (
                <X className="mt-0.5 h-5 w-5 shrink-0 text-foreground-muted" />
              )}
              <span
                className={`text-sm ${
                  feature.included
                    ? "text-foreground-secondary"
                    : "text-foreground-muted line-through"
                }`}
              >
                {feature.text}
              </span>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <button
          type="button"
          className={`w-full rounded-xl py-3.5 text-sm font-semibold transition-all duration-200 ${
            tier.popular
              ? "gradient-bg gradient-bg-hover text-white shadow-lg shadow-primary-500/25 hover:shadow-xl hover:shadow-primary-500/30"
              : "border border-border bg-background text-foreground hover:border-primary-300 hover:bg-primary-50 hover:text-primary-700 dark:hover:border-primary-500/40 dark:hover:bg-primary-500/10 dark:hover:text-primary-400"
          }`}
        >
          {tier.cta}
        </button>
      </div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  PricingSection                                                     */
/* ------------------------------------------------------------------ */

export function PricingSection() {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <section
      id="pricing"
      className="relative overflow-hidden bg-background-secondary py-20 sm:py-28"
    >
      {/* Decorative blobs */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/4 h-80 w-80 rounded-full bg-primary-500/5 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-40 right-1/4 h-80 w-80 rounded-full bg-accent-500/5 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mb-10 max-w-2xl text-center sm:mb-14"
        >
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Pilih Paket{" "}
            <span className="gradient-text">Belajarmu</span>
          </h2>
          <p className="mt-4 text-base text-foreground-secondary sm:text-lg">
            Mulai gratis, upgrade kapan saja
          </p>
        </motion.div>

        {/* Monthly / Yearly toggle */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mx-auto mb-12 flex items-center justify-center gap-4 sm:mb-16"
        >
          <span
            className={`text-sm font-medium transition-colors ${
              !isYearly ? "text-foreground" : "text-foreground-muted"
            }`}
          >
            Bulanan
          </span>

          <button
            type="button"
            role="switch"
            aria-checked={isYearly}
            onClick={() => setIsYearly((prev) => !prev)}
            className={`relative inline-flex h-7 w-[52px] shrink-0 cursor-pointer items-center rounded-full transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 ${
              isYearly
                ? "bg-gradient-to-r from-primary-500 to-accent-500"
                : "bg-foreground-muted/30"
            }`}
          >
            <span
              className={`pointer-events-none block h-5 w-5 rounded-full bg-white shadow-md ring-0 transition-transform duration-300 ${
                isYearly ? "translate-x-[28px]" : "translate-x-1"
              }`}
            />
          </button>

          <span
            className={`text-sm font-medium transition-colors ${
              isYearly ? "text-foreground" : "text-foreground-muted"
            }`}
          >
            Tahunan
          </span>

          {isYearly && (
            <motion.span
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="rounded-full bg-success/10 px-3 py-1 text-xs font-semibold text-success"
            >
              Hemat 20%
            </motion.span>
          )}
        </motion.div>

        {/* Cards */}
        <div className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-6 md:grid-cols-3 md:gap-0 lg:gap-0">
          {tiers.map((tier, i) => (
            <PricingCard
              key={tier.id}
              tier={tier}
              isYearly={isYearly}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
