"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#FFF8F5] px-4 pb-14 pt-28 md:px-10 md:pb-20 md:pt-32"
    >
      <div className="pointer-events-none absolute -left-24 top-10 h-64 w-64 rounded-full bg-[#F9E0E0] blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-10 h-72 w-72 rounded-full bg-[#D4A5A5]/45 blur-3xl" />

      <div className="pointer-events-none absolute inset-0">
        <span className="petal left-[7%] top-[16%]" />
        <span className="petal left-[44%] top-[26%]" />
        <span className="petal left-[83%] top-[22%]" />
        <span className="petal left-[20%] top-[74%]" />
        <span className="petal left-[66%] top-[70%]" />
      </div>

      <div className="relative z-10 mx-auto grid max-w-6xl gap-10 md:grid-cols-[1.1fr_0.9fr] md:items-center">
        <div className="text-left">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-white/70 px-4 py-2 text-xs tracking-[0.14em] text-[#4A4A4A]/80 uppercase"
          >
            <span>❀</span> London Cake Atelier
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className="script-font text-6xl leading-none text-[#4A4A4A] md:text-8xl"
          >
            Velvet Crumb
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16 }}
            className="mt-4 max-w-xl text-2xl text-[#4A4A4A]/85 md:text-3xl"
          >
            Artisan Cake Atelier
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.22 }}
            className="mt-4 max-w-xl text-lg text-[#4A4A4A]/80"
          >
            Celebrations made beautifully delicious
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.28 }}
            className="mt-8 flex flex-col gap-3 sm:flex-row"
          >
            <a
              href="#gallery"
              className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#D4A5A5] px-7 py-3 text-sm tracking-[0.08em] text-white uppercase transition hover:bg-[#D4AF37]"
            >
              View Our Collection
            </a>
            <a
              href="#enquire"
              className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#D4AF37] px-7 py-3 text-sm tracking-[0.08em] text-[#4A4A4A] uppercase transition hover:bg-[#D4AF37]/15"
            >
              Enquire
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="relative md:max-w-[440px]"
        >
          <div className="absolute -left-5 -top-5 h-full w-full rounded-[2rem] border border-[#D4AF37]/35 bg-[#F9E0E0]/40" />
          <div className="absolute -right-4 -bottom-4 h-full w-full rounded-[2rem] border border-[#D4A5A5]/35 bg-white/60" />
          <div className="relative overflow-hidden rounded-[2rem] shadow-[0_25px_50px_rgba(74,74,74,0.18)]">
            <Image
              src="https://images.unsplash.com/photo-1535254973040-607b474cb50d?auto=format&fit=crop&w=1800&q=80"
              alt="Elegant multi-tier floral cake"
              width={1400}
              height={1800}
              priority
              className="h-[340px] w-full object-cover md:h-[440px]"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
