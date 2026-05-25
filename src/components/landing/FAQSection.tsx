"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, HelpCircle, MessageCircle } from "lucide-react";

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    id: 1,
    question: "Apa itu EnglishHub?",
    answer:
      "EnglishHub adalah platform belajar bahasa Inggris terlengkap yang dirancang khusus untuk pelajar Indonesia. Kami menyediakan fitur tanya jawab, terjemahan, konsultasi tutor, latihan speaking, dan komunitas belajar aktif.",
  },
  {
    id: 2,
    question: "Apakah EnglishHub gratis?",
    answer:
      "Ya! Kami menyediakan paket gratis yang mencakup akses komunitas, terjemahan dasar, dan diskusi publik. Untuk fitur premium seperti konsultasi tutor dan pengecekan tugas, tersedia paket berbayar mulai dari Rp 99.000/bulan.",
  },
  {
    id: 3,
    question: "Bagaimana cara konsultasi dengan tutor?",
    answer:
      "Anda bisa memilih tutor dari marketplace kami, melihat profil dan review mereka, lalu booking sesi melalui chat, voice call, atau video call sesuai jadwal yang tersedia.",
  },
  {
    id: 4,
    question: "Apakah tutor di EnglishHub terverifikasi?",
    answer:
      "Ya, semua tutor melalui proses verifikasi ketat termasuk pengecekan kualifikasi, pengalaman mengajar, dan kemampuan bahasa Inggris. Kami juga memiliki sistem review dari siswa.",
  },
  {
    id: 5,
    question:
      "Bisakah saya menggunakan EnglishHub untuk persiapan TOEFL/IELTS?",
    answer:
      "Tentu! Kami memiliki tutor khusus TOEFL dan IELTS, modul persiapan terstruktur, dan latihan soal yang akan membantu Anda mencapai target skor.",
  },
  {
    id: 6,
    question: "Apakah ada fitur untuk latihan speaking?",
    answer:
      "Ya, kami menyediakan fitur rekaman suara, latihan pengucapan, tantangan speaking harian, dan sesi speaking dengan tutor untuk meningkatkan kepercayaan diri Anda.",
  },
  {
    id: 7,
    question: "Bagaimana sistem poin dan leaderboard?",
    answer:
      "Anda mendapatkan poin setiap kali menjawab pertanyaan, menyelesaikan modul, atau berkontribusi di komunitas. Poin ini menentukan peringkat Anda di leaderboard dan membuka achievement badges.",
  },
  {
    id: 8,
    question: "Apakah EnglishHub tersedia di mobile?",
    answer:
      "Ya, EnglishHub sepenuhnya responsive dan bisa diakses dari browser mobile. Kami juga berencana meluncurkan aplikasi mobile dalam waktu dekat.",
  },
];

/* ------------------------------------------------------------------ */
/*  AccordionItem                                                      */
/* ------------------------------------------------------------------ */

function AccordionItem({
  item,
  isOpen,
  onToggle,
  index,
}: {
  item: FAQItem;
  isOpen: boolean;
  onToggle: () => void;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        duration: 0.5,
        delay: index * 0.07,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`overflow-hidden rounded-xl border transition-colors duration-200 ${
        isOpen
          ? "border-primary-200 bg-primary-50/50 shadow-md dark:border-primary-500/30 dark:bg-primary-500/5"
          : "border-border bg-background hover:border-primary-200/60 hover:bg-background-secondary dark:hover:border-primary-500/20"
      }`}
    >
      {/* Question button */}
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="flex w-full items-center gap-4 px-5 py-5 text-left sm:px-6"
      >
        <div
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors duration-200 ${
            isOpen
              ? "bg-gradient-to-br from-primary-500 to-accent-500 text-white"
              : "bg-primary-100 text-primary-600 dark:bg-primary-500/10 dark:text-primary-400"
          }`}
        >
          <HelpCircle className="h-4 w-4" />
        </div>

        <span
          className={`flex-1 text-sm font-semibold transition-colors sm:text-base ${
            isOpen ? "text-primary-700 dark:text-primary-300" : "text-foreground"
          }`}
        >
          {item.question}
        </span>

        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="shrink-0"
        >
          <ChevronDown
            className={`h-5 w-5 transition-colors ${
              isOpen
                ? "text-primary-500"
                : "text-foreground-muted"
            }`}
          />
        </motion.span>
      </button>

      {/* Answer */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="answer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-5 pl-[4.25rem] sm:px-6 sm:pb-6 sm:pl-[4.5rem]">
              <p className="text-sm leading-relaxed text-foreground-secondary sm:text-base">
                {item.answer}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  FAQSection                                                         */
/* ------------------------------------------------------------------ */

export function FAQSection() {
  const [openId, setOpenId] = useState<number | null>(null);

  function toggle(id: number) {
    setOpenId((prev) => (prev === id ? null : id));
  }

  return (
    <section
      id="faq"
      className="relative overflow-hidden bg-background py-20 sm:py-28"
    >
      {/* Subtle decorative gradient */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_110%,rgba(139,92,246,0.06),transparent)]"
      />

      <div className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mb-12 max-w-2xl text-center sm:mb-16"
        >
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Pertanyaan yang Sering{" "}
            <span className="gradient-text">Diajukan</span>
          </h2>
          <p className="mt-4 text-base text-foreground-secondary sm:text-lg">
            Temukan jawaban untuk pertanyaan umum tentang EnglishHub
          </p>
        </motion.div>

        {/* Accordion */}
        <div className="flex flex-col gap-3">
          {faqs.map((faq, i) => (
            <AccordionItem
              key={faq.id}
              item={faq}
              isOpen={openId === faq.id}
              onToggle={() => toggle(faq.id)}
              index={i}
            />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 text-center sm:mt-16"
        >
          <div className="glass-card mx-auto inline-flex flex-col items-center gap-4 px-8 py-6 sm:flex-row sm:gap-6 sm:px-10 sm:py-7">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-primary-500 to-accent-500 text-white shadow-lg shadow-primary-500/20">
              <MessageCircle className="h-6 w-6" />
            </div>
            <div className="text-center sm:text-left">
              <p className="text-base font-semibold text-foreground">
                Masih punya pertanyaan?
              </p>
              <p className="mt-0.5 text-sm text-foreground-secondary">
                Tim kami siap membantu Anda kapan saja
              </p>
            </div>
            <a
              href="#contact"
              className="gradient-bg gradient-bg-hover inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-primary-500/25 transition-all hover:shadow-lg hover:shadow-primary-500/30"
            >
              Hubungi Kami
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
