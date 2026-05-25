"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { Users, MessageCircle, GraduationCap, Star } from "lucide-react";
import type { LucideIcon } from "lucide-react";

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

interface StatItem {
  id: string;
  icon: LucideIcon;
  target: number;
  suffix: string;
  label: string;
  /** If the number contains a decimal (e.g. 4.9) we keep one decimal place */
  decimals?: number;
}

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const stats: StatItem[] = [
  {
    id: "learners",
    icon: Users,
    target: 50000,
    suffix: "+",
    label: "Pelajar Aktif",
  },
  {
    id: "questions",
    icon: MessageCircle,
    target: 100000,
    suffix: "+",
    label: "Pertanyaan Dijawab",
  },
  {
    id: "tutors",
    icon: GraduationCap,
    target: 500,
    suffix: "+",
    label: "Tutor Terverifikasi",
  },
  {
    id: "rating",
    icon: Star,
    target: 4.9,
    suffix: "/5",
    label: "Rating Rata-rata",
    decimals: 1,
  },
];

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

/** Format a number with dot-thousands separator (Indonesian style). */
function formatNumber(n: number, decimals = 0): string {
  if (decimals > 0) {
    return n.toFixed(decimals);
  }
  return Math.floor(n)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

/* ------------------------------------------------------------------ */
/*  useCountUp hook                                                    */
/* ------------------------------------------------------------------ */

function useCountUp(target: number, isActive: boolean, duration = 2000) {
  const [value, setValue] = useState(0);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isActive) return;

    const start = performance.now();

    function tick(now: number) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(eased * target);

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        setValue(target);
      }
    }

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [isActive, target, duration]);

  return value;
}

/* ------------------------------------------------------------------ */
/*  StatCard                                                           */
/* ------------------------------------------------------------------ */

function StatCard({
  stat,
  index,
  isActive,
}: {
  stat: StatItem;
  index: number;
  isActive: boolean;
}) {
  const count = useCountUp(stat.target, isActive, 2200);
  const Icon = stat.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{
        duration: 0.6,
        delay: index * 0.15,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group"
    >
      <div className="glass-card relative flex flex-col items-center gap-4 p-8 text-center transition-transform duration-300 hover:scale-[1.04] hover:shadow-glow">
        {/* Gradient circle behind icon */}
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-primary-500 to-accent-500 shadow-lg shadow-primary-500/20 transition-transform duration-300 group-hover:scale-110">
          <Icon className="h-8 w-8 text-white" strokeWidth={1.8} />
        </div>

        {/* Animated number */}
        <p className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
          {formatNumber(count, stat.decimals)}
          <span className="gradient-text">{stat.suffix}</span>
        </p>

        {/* Label */}
        <p className="text-sm font-medium text-foreground-secondary sm:text-base">
          {stat.label}
        </p>
      </div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  StatsSection                                                       */
/* ------------------------------------------------------------------ */

export function StatsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [hasTriggered, setHasTriggered] = useState(false);

  /* IntersectionObserver — fire the count‐up once */
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasTriggered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="stats"
      className="relative overflow-hidden bg-background py-20 sm:py-28"
    >
      {/* Subtle gradient overlay */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(59,130,246,0.08),transparent)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mb-14 max-w-2xl text-center sm:mb-20"
        >
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            EnglishHub dalam{" "}
            <span className="gradient-text">Angka</span>
          </h2>
          <p className="mt-4 text-base text-foreground-secondary sm:text-lg">
            Bergabung dengan ribuan pelajar yang telah meningkatkan kemampuan
            bahasa Inggris mereka
          </p>
        </motion.div>

        {/* Stat grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <StatCard
              key={stat.id}
              stat={stat}
              index={i}
              isActive={hasTriggered}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
