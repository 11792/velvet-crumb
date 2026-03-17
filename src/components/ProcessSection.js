import Image from "next/image";
import SectionReveal from "./SectionReveal";

const steps = [
  {
    title: "The Consultation",
    icon: "💬",
    desc: "We discuss your vision, flavors, and design",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "The Creation",
    icon: "🥣",
    desc: "Handcrafted with premium ingredients",
    image:
      "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "The Reveal",
    icon: "📷",
    desc: "Delivered and set up for your celebration",
    image:
      "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=1200&q=80",
  },
];

export default function ProcessSection() {
  return (
    <section className="bg-[#F9E0E0]/45 px-4 py-20 md:px-10">
      <div className="mx-auto max-w-6xl">
        <h2 className="script-font text-center text-5xl text-[#4A4A4A] md:text-6xl">How It&apos;s Made</h2>
        <div className="mx-auto mt-8 h-[1px] w-full max-w-4xl bg-[#D4AF37]/40" />
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {steps.map((step, idx) => (
            <SectionReveal key={step.title} delay={idx * 0.08}>
              <article className="rounded-2xl bg-white/80 p-4">
                <Image
                  src={step.image}
                  alt={step.title}
                  width={1000}
                  height={800}
                  className="h-52 w-full rounded-xl object-cover"
                />
                <p className="mt-4 text-xl text-[#D4AF37]">{step.icon}</p>
                <h3 className="mt-2 text-2xl text-[#4A4A4A]">{step.title}</h3>
                <p className="mt-1 text-[#4A4A4A]/80">{step.desc}</p>
              </article>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
