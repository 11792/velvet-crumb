"use client";

import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-[#D4A5A5] to-[#F9E0E0] px-4 text-center"
    >
      <div className="pointer-events-none absolute inset-0">
        <span className="petal left-[12%] top-[22%]" />
        <span className="petal left-[72%] top-[28%]" />
        <span className="petal left-[20%] top-[70%]" />
        <span className="petal left-[82%] top-[65%]" />
      </div>

      <div className="relative z-10 max-w-3xl">
        <motion.svg
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewBox="0 0 64 64"
          className="mx-auto mb-4 h-11 w-11 text-[#D4AF37]"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M32 12c4 7 10 10 18 10-6 2-10 8-10 14-2-7-7-12-14-14 7-1 11-4 14-10Z" />
          <path d="M22 30c2 4 5 6 9 6-4 1-6 4-6 8-1-4-4-7-8-8 4-1 6-3 5-6Z" />
        </motion.svg>

        <h1 className="script-font text-6xl text-[#4A4A4A] md:text-8xl">
          Velvet Crumb
        </h1>
        <p className="mt-3 text-xl tracking-[0.18em] text-[#4A4A4A]/85 uppercase">
          Artisan Cake Atelier
        </p>
        <p className="mt-4 text-lg text-[#4A4A4A]/85">
          Celebrations made beautifully delicious
        </p>

        <a
          href="#gallery"
          className="mt-8 inline-flex min-h-[44px] items-center rounded-full border border-[#D4AF37] px-7 py-3 text-sm font-medium tracking-[0.08em] text-[#4A4A4A] transition hover:bg-[#D4AF37]/15"
        >
          View Our Collection
        </a>

        <a href="#philosophy" className="mt-8 block text-3xl text-[#4A4A4A] animate-bounce">
          ↓
        </a>
      </div>
    </section>
  );
}
