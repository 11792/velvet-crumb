"use client";

import Image from "next/image";
import { useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import SectionReveal from "./SectionReveal";

const slides = [
  {
    src: "https://images.unsplash.com/photo-1535254973040-607b474cb50d?auto=format&fit=crop&w=1400&q=80",
    title: "Rose Garden Wedding",
  },
  {
    src: "https://images.unsplash.com/photo-1571115764595-644a1f56a55c?auto=format&fit=crop&w=1400&q=80",
    title: "Golden Birthday Glow",
  },
  {
    src: "https://images.unsplash.com/photo-1521302080334-4bebac2763a6?auto=format&fit=crop&w=1400&q=80",
    title: "Cupcake Bouquet",
  },
  {
    src: "https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&w=1400&q=80",
    title: "Celebration Tiers",
  },
];

export default function GallerySection() {
  const [index, setIndex] = useState(-1);

  return (
    <section id="gallery" className="bg-[#F9E0E0]/45 px-4 py-20 md:px-10">
      <div className="mx-auto max-w-6xl">
        <SectionReveal>
          <div className="text-center">
            <p className="script-font text-4xl text-[#D4A5A5]">❀</p>
            <h2 className="mt-2 text-4xl text-[#4A4A4A] md:text-5xl">Signature Creations</h2>
            <div className="mx-auto mt-4 h-[1.5px] w-32 bg-[#D4AF37]" />
          </div>
        </SectionReveal>

        <div className="mt-10 columns-1 gap-4 md:columns-2">
          {slides.map((slide, i) => (
            <button
              type="button"
              key={slide.title}
              onClick={() => setIndex(i)}
              className="group relative mb-4 block w-full overflow-hidden rounded-2xl"
            >
              <Image
                src={slide.src}
                alt={slide.title}
                width={1200}
                height={1200}
                className="h-auto w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <span className="absolute inset-0 bg-black/20 opacity-0 transition group-hover:opacity-100" />
              <span className="absolute bottom-3 left-3 rounded-full bg-white/80 px-3 py-1 text-sm text-[#4A4A4A] opacity-0 transition group-hover:opacity-100">
                {slide.title}
              </span>
            </button>
          ))}
        </div>
      </div>

      <Lightbox
        open={index >= 0}
        close={() => setIndex(-1)}
        index={index}
        slides={slides.map((slide) => ({ src: slide.src }))}
      />
    </section>
  );
}
