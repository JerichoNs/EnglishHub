"use client";

import Link from "next/link";
import { BookOpen, MessageCircle, Camera, Video, Globe, Send } from "lucide-react";

const platformLinks = [
  { href: "/features", label: "Fitur" },
  { href: "/pricing", label: "Harga" },
  { href: "/about", label: "Tentang" },
  { href: "/blog", label: "Blog" },
];

const featureLinks = [
  { href: "/features/tanya-jawab", label: "Tanya Jawab" },
  { href: "/features/terjemahan", label: "Terjemahan" },
  { href: "/features/tutor", label: "Tutor" },
  { href: "/features/komunitas", label: "Komunitas" },
];

const supportLinks = [
  { href: "/help", label: "Bantuan" },
  { href: "/contact", label: "Kontak" },
  { href: "/privacy", label: "Kebijakan Privasi" },
  { href: "/terms", label: "Syarat & Ketentuan" },
];

const socialLinks = [
  { href: "https://twitter.com", label: "Twitter", icon: MessageCircle },
  { href: "https://instagram.com", label: "Instagram", icon: Camera },
  { href: "https://youtube.com", label: "YouTube", icon: Video },
  { href: "https://github.com", label: "GitHub", icon: Globe },
];

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900">
      {/* Newsletter Section */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="border-b border-slate-200 py-10 dark:border-slate-800 sm:py-12">
          <div className="mx-auto max-w-2xl text-center">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
              Dapatkan Tips Belajar Bahasa Inggris
            </h3>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400 sm:text-base">
              Bergabung dengan newsletter kami dan terima materi belajar gratis setiap minggu.
            </p>
            <form
              className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-center"
              onSubmit={(e) => e.preventDefault()}
            >
              <div className="relative flex-1 sm:max-w-sm">
                <input
                  type="email"
                  placeholder="Masukkan email kamu"
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 pr-4 text-sm text-slate-900 placeholder-slate-400 shadow-sm transition-all duration-200 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder-slate-500 dark:focus:border-blue-400 dark:focus:ring-blue-400/20"
                  required
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-purple-500/25 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/30 hover:brightness-110"
              >
                <Send className="h-4 w-4" />
                Berlangganan
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-5 lg:gap-12">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            <Link href="/" className="group inline-flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 shadow-md shadow-purple-500/20 transition-shadow duration-300 group-hover:shadow-lg group-hover:shadow-purple-500/30">
                <BookOpen className="h-5 w-5 text-white" strokeWidth={2.5} />
              </div>
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-xl font-bold tracking-tight text-transparent">
                EnglishHub
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-500 dark:text-slate-400">
              Platform belajar bahasa Inggris terlengkap untuk pelajar Indonesia. Belajar kapan saja, di mana saja.
            </p>

            {/* Social Icons */}
            <div className="mt-6 flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-400 transition-all duration-200 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-500 dark:border-slate-700 dark:hover:border-blue-500/30 dark:hover:bg-blue-500/10 dark:hover:text-blue-400"
                  aria-label={social.label}
                >
                  <social.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Platform Column */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-900 dark:text-white">
              Platform
            </h4>
            <ul className="mt-4 space-y-3">
              {platformLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-500 transition-colors duration-200 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Fitur Column */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-900 dark:text-white">
              Fitur
            </h4>
            <ul className="mt-4 space-y-3">
              {featureLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-500 transition-colors duration-200 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Dukungan Column */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-900 dark:text-white">
              Dukungan
            </h4>
            <ul className="mt-4 space-y-3">
              {supportLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-500 transition-colors duration-200 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-200 dark:border-slate-800">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 sm:flex-row sm:px-6 lg:px-8">
          <p className="text-sm text-slate-400 dark:text-slate-500">
            © 2026 EnglishHub. Hak cipta dilindungi.
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy"
              className="text-sm text-slate-400 transition-colors duration-200 hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-300"
            >
              Kebijakan Privasi
            </Link>
            <Link
              href="/terms"
              className="text-sm text-slate-400 transition-colors duration-200 hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-300"
            >
              Syarat & Ketentuan
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
