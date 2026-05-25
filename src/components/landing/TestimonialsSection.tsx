"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Rina Putri",
    school: "SMA Negeri 1 Jakarta",
    initials: "RP",
    gradient: "from-pink-500 to-rose-400",
    quote:
      "EnglishHub sangat membantu saya persiapan TOEFL. Nilai saya naik dari 450 ke 550 dalam 3 bulan!",
    rating: 5,
  },
  {
    name: "Ahmad Rizki",
    school: "Universitas Indonesia",
    initials: "AR",
    gradient: "from-blue-500 to-cyan-400",
    quote:
      "Fitur tanya jawab di sini lebih cepat dan akurat. Saya selalu dapat jawaban yang jelas.",
    rating: 5,
  },
  {
    name: "Dewi Anggraini",
    school: "SMA 3 Bandung",
    initials: "DA",
    gradient: "from-purple-500 to-violet-400",
    quote:
      "Tutor di EnglishHub sangat sabar dan profesional. Speaking saya jadi lebih percaya diri!",
    rating: 5,
  },
  {
    name: "Farhan Hakim",
    school: "Universitas Gadjah Mada",
    initials: "FH",
    gradient: "from-emerald-500 to-teal-400",
    quote:
      "Fitur pengecekan tugas sangat berguna. Essay saya jadi lebih baik setelah dapat feedback.",
    rating: 5,
  },
  {
    name: "Siti Nurhaliza",
    school: "SMA 5 Surabaya",
    initials: "SN",
    gradient: "from-amber-500 to-orange-400",
    quote:
      "Komunitas belajar di sini sangat aktif dan supportive. Saya tidak merasa belajar sendirian.",
    rating: 5,
  },
  {
    name: "Kevin Pratama",
    school: "Institut Teknologi Bandung",
    initials: "KP",
    gradient: "from-indigo-500 to-blue-400",
    quote:
      "Terjemahan formal dan kasual sangat membantu untuk tugas kuliah dan komunikasi sehari-hari.",
    rating: 5,
  },
];

function TestimonialCard({
  testimonial,
}: {
  testimonial: (typeof testimonials)[number];
}) {
  return (
    <div className="h-full rounded-xl border border-border bg-background p-6 shadow-[var(--shadow-md)] flex flex-col">
      {/* Quote icon */}
      <div className="mb-4">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500/10 to-accent-500/10 dark:from-primary-500/20 dark:to-accent-500/20 flex items-center justify-center">
          <Quote className="w-5 h-5 text-primary-500" />
        </div>
      </div>

      {/* Quote text */}
      <p className="text-foreground text-sm md:text-base leading-relaxed flex-1 mb-5">
        &ldquo;{testimonial.quote}&rdquo;
      </p>

      {/* Star rating */}
      <div className="flex gap-0.5 mb-4">
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <Star
            key={i}
            className="w-4 h-4 fill-amber-400 text-amber-400"
          />
        ))}
      </div>

      {/* Author */}
      <div className="flex items-center gap-3 pt-4 border-t border-border-light">
        <div
          className={`w-10 h-10 rounded-full bg-gradient-to-br ${testimonial.gradient} flex items-center justify-center text-white font-bold text-xs shrink-0 shadow-md`}
        >
          {testimonial.initials}
        </div>
        <div>
          <p className="text-sm font-semibold text-foreground">
            {testimonial.name}
          </p>
          <p className="text-xs text-foreground-muted">
            {testimonial.school}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function TestimonialsSection() {
  const [currentPage, setCurrentPage] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(3);
  const [direction, setDirection] = useState(0);

  const totalPages = Math.ceil(testimonials.length / itemsPerPage);

  // Responsive items per page and handle page reset
  useEffect(() => {
    function handleResize() {
      const newItemsPerPage = window.innerWidth < 768 ? 1 : 3;
      setItemsPerPage(newItemsPerPage);
      
      setCurrentPage((prev) => {
        const maxPage = Math.ceil(testimonials.length / newItemsPerPage) - 1;
        return prev > maxPage ? 0 : prev;
      });
    }
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const goToPage = useCallback(
    (page: number) => {
      const maxPage = Math.ceil(testimonials.length / itemsPerPage) - 1;
      const nextPage = page < 0 ? maxPage : page > maxPage ? 0 : page;
      setDirection(nextPage > currentPage ? 1 : -1);
      setCurrentPage(nextPage);
    },
    [currentPage, itemsPerPage]
  );

  const goNext = useCallback(() => goToPage(currentPage + 1), [currentPage, goToPage]);
  const goPrev = useCallback(() => goToPage(currentPage - 1), [currentPage, goToPage]);

  // Auto-rotate every 5 seconds
  useEffect(() => {
    const timer = setInterval(goNext, 5000);
    return () => clearInterval(timer);
  }, [goNext]);

  const currentItems = testimonials.slice(
    currentPage * itemsPerPage,
    currentPage * itemsPerPage + itemsPerPage
  );

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 300 : -300,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -300 : 300,
      opacity: 0,
    }),
  };

  return (
    <section className="relative bg-background-secondary py-20 md:py-28 overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-1/3 w-72 h-72 bg-primary-500/5 rounded-full blur-3xl -translate-y-1/2" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-accent-500/5 rounded-full blur-3xl translate-y-1/2" />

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
            Apa Kata{" "}
            <span className="gradient-text">Mereka</span>
          </h2>
          <p className="text-foreground-secondary text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            Ribuan pelajar telah terbantu meningkatkan kemampuan bahasa Inggris
            mereka
          </p>
        </motion.div>

        {/* Carousel */}
        <div className="relative">
          {/* Prev / Next Arrows */}
          <button
            onClick={goPrev}
            aria-label="Testimonial sebelumnya"
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 md:-translate-x-5 z-10 w-10 h-10 md:w-12 md:h-12 rounded-full bg-background border border-border shadow-[var(--shadow-md)] flex items-center justify-center text-foreground-secondary hover:text-primary-500 hover:border-primary-400 transition-all duration-200 cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={goNext}
            aria-label="Testimonial berikutnya"
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 md:translate-x-5 z-10 w-10 h-10 md:w-12 md:h-12 rounded-full bg-background border border-border shadow-[var(--shadow-md)] flex items-center justify-center text-foreground-secondary hover:text-primary-500 hover:border-primary-400 transition-all duration-200 cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Cards Container */}
          <div className="overflow-hidden px-6 md:px-10">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={currentPage}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: "spring", stiffness: 300, damping: 30 },
                  opacity: { duration: 0.25 },
                }}
                className="grid grid-cols-1 md:grid-cols-3 gap-6"
              >
                {currentItems.map((testimonial) => (
                  <TestimonialCard
                    key={testimonial.name}
                    testimonial={testimonial}
                  />
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Navigation Dots */}
        <div className="flex justify-center gap-2 mt-10">
          {Array.from({ length: totalPages }).map((_, index) => (
            <button
              key={index}
              onClick={() => goToPage(index)}
              aria-label={`Halaman testimonial ${index + 1}`}
              className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                index === currentPage
                  ? "w-8 gradient-bg shadow-md"
                  : "w-2.5 bg-foreground-muted/30 hover:bg-foreground-muted/50"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
