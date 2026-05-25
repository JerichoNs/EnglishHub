"use client";

import { motion } from "motion/react";
import { Star, Video, Phone, MessageCircle, Clock, Users } from "lucide-react";

const tutors = [
  {
    name: "Sarah Johnson",
    initials: "SJ",
    gradient: "from-blue-500 to-cyan-400",
    specialties: ["Native Speaker", "IELTS Mentor"],
    rating: 4.9,
    sessions: "1.2K+",
    price: "Rp 75.000",
    status: "online" as const,
    statusLabel: "Online",
  },
  {
    name: "Budi Santoso",
    initials: "BS",
    gradient: "from-purple-500 to-pink-400",
    specialties: ["TOEFL Expert", "Grammar Specialist"],
    rating: 4.8,
    sessions: "800+",
    price: "Rp 50.000",
    status: "online" as const,
    statusLabel: "Online",
  },
  {
    name: "Emma Williams",
    initials: "EW",
    gradient: "from-amber-500 to-orange-400",
    specialties: ["Academic Writing", "Speaking Coach"],
    rating: 4.9,
    sessions: "2K+",
    price: "Rp 100.000",
    status: "busy" as const,
    statusLabel: "Busy",
  },
];

const categoryPills = [
  "TOEFL Mentor",
  "IELTS Mentor",
  "Grammar Tutor",
  "Academic Writing",
  "Speaking Coach",
  "Native Speaker",
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

const pillContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.6,
    },
  },
};

const pillVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.4, ease: [0, 0, 0.58, 1] as const },
  },
};

export default function TutorSection() {
  return (
    <section className="relative bg-background-secondary py-20 md:py-28 overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-primary-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent-500/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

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
            Konsultasi dengan{" "}
            <span className="gradient-text">Tutor Ahli</span>
          </h2>
          <p className="text-foreground-secondary text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            Belajar langsung dengan tutor bahasa Inggris berpengalaman melalui
            chat, voice call, atau video call
          </p>
        </motion.div>

        {/* Communication method icons */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex justify-center gap-6 mb-12"
        >
          {[
            { icon: MessageCircle, label: "Chat" },
            { icon: Phone, label: "Voice Call" },
            { icon: Video, label: "Video Call" },
          ].map((method) => (
            <div key={method.label} className="flex items-center gap-2 text-foreground-secondary">
              <div className="w-10 h-10 rounded-xl bg-primary-500/10 dark:bg-primary-500/20 flex items-center justify-center">
                <method.icon className="w-5 h-5 text-primary-500" />
              </div>
              <span className="text-sm font-medium hidden sm:inline">{method.label}</span>
            </div>
          ))}
        </motion.div>

        {/* Tutor Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-14"
        >
          {tutors.map((tutor) => (
            <motion.div
              key={tutor.name}
              variants={cardVariants}
              whileHover={{ y: -6, transition: { duration: 0.3 } }}
              className="group relative rounded-xl border border-border bg-background p-6 shadow-[var(--shadow-md)] hover:shadow-[var(--shadow-xl)] transition-shadow duration-300"
            >
              {/* Status indicator top-right */}
              <div className="absolute top-4 right-4 flex items-center gap-1.5">
                <span
                  className={`w-2.5 h-2.5 rounded-full ${
                    tutor.status === "online"
                      ? "bg-success animate-pulse"
                      : "bg-warning"
                  }`}
                />
                <span
                  className={`text-xs font-medium ${
                    tutor.status === "online"
                      ? "text-success"
                      : "text-warning"
                  }`}
                >
                  {tutor.statusLabel}
                </span>
              </div>

              {/* Avatar + Info */}
              <div className="flex items-center gap-4 mb-5">
                <div
                  className={`relative w-14 h-14 rounded-full bg-gradient-to-br ${tutor.gradient} flex items-center justify-center text-white font-bold text-lg shrink-0 shadow-lg`}
                >
                  {tutor.initials}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground group-hover:text-primary-600 transition-colors">
                    {tutor.name}
                  </h3>
                  <div className="flex items-center gap-1 mt-0.5">
                    <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                    <span className="text-sm font-semibold text-foreground">
                      {tutor.rating}
                    </span>
                    <span className="text-foreground-muted text-sm mx-1">·</span>
                    <Users className="w-3.5 h-3.5 text-foreground-muted" />
                    <span className="text-sm text-foreground-secondary">
                      {tutor.sessions} sesi
                    </span>
                  </div>
                </div>
              </div>

              {/* Specialties */}
              <div className="flex flex-wrap gap-2 mb-5">
                {tutor.specialties.map((specialty) => (
                  <span
                    key={specialty}
                    className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-primary-50 text-primary-600 dark:bg-primary-500/10 dark:text-primary-400 border border-primary-100 dark:border-primary-500/20"
                  >
                    {specialty}
                  </span>
                ))}
              </div>

              {/* Price + Booking */}
              <div className="flex items-center justify-between pt-4 border-t border-border-light">
                <div>
                  <p className="text-xs text-foreground-muted uppercase tracking-wide">
                    Mulai dari
                  </p>
                  <p className="text-xl font-bold text-foreground">
                    {tutor.price}
                    <span className="text-sm font-normal text-foreground-secondary">
                      /sesi
                    </span>
                  </p>
                </div>
                <button className="gradient-bg gradient-bg-hover text-white px-5 py-2.5 rounded-xl text-sm font-semibold shadow-[var(--shadow-md)] hover:shadow-[var(--shadow-lg)] transition-all duration-300 cursor-pointer flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  Booking
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Category Pills */}
        <motion.div
          variants={pillContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categoryPills.map((pill) => (
            <motion.button
              key={pill}
              variants={pillVariants}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="px-5 py-2 rounded-full text-sm font-medium bg-background border border-border text-foreground-secondary hover:border-primary-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-200 cursor-pointer shadow-[var(--shadow-sm)]"
            >
              {pill}
            </motion.button>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center"
        >
          <button className="gradient-bg gradient-bg-hover text-white px-8 py-3.5 rounded-full text-base font-semibold shadow-[var(--shadow-lg)] hover:shadow-[var(--shadow-xl)] transition-all duration-300 cursor-pointer inline-flex items-center gap-2 group">
            Lihat Semua Tutor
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
      </div>
    </section>
  );
}
