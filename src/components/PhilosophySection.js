import Image from "next/image";
import SectionReveal from "./SectionReveal";

export default function PhilosophySection() {
  return (
    <section id="philosophy" className="bg-[#FFF8F5] px-4 py-20 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2 md:items-center">
        <SectionReveal>
          <blockquote className="text-3xl leading-tight text-[#4A4A4A] md:text-5xl">
            &quot;We believe every celebration deserves a cake as unique as the story
            behind it.&quot;
          </blockquote>
          <p className="mt-6 text-lg text-[#D4A5A5]">— Founder, Elena</p>
        </SectionReveal>
        <SectionReveal delay={0.12}>
          <div className="overflow-hidden rounded-3xl">
            <Image
              src="https://images.unsplash.com/photo-1464306076886-da185f6a9d05?auto=format&fit=crop&w=1400&q=80"
              alt="Cake being decorated"
              width={1400}
              height={1000}
              className="h-[420px] w-full object-cover"
            />
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
