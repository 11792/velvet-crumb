import SectionReveal from "./SectionReveal";

const items = [
  {
    icon: "◍◍",
    title: "Wedding Cakes",
    desc: "Elegant tiers, custom florals, timeless designs",
  },
  {
    icon: "🕯",
    title: "Birthday Cakes",
    desc: "Whimsical, personalized, made to impress",
  },
  {
    icon: "🧁",
    title: "Cupcake Towers",
    desc: "Perfect for sharing, beautifully piped",
  },
  {
    icon: "🍰",
    title: "Dessert Tables",
    desc: "Curated spreads for unforgettable events",
  },
];

export default function CollectionSection() {
  return (
    <section className="bg-[#FFF8F5] px-4 py-20 md:px-10">
      <div className="mx-auto max-w-6xl">
        <SectionReveal>
          <h2 className="text-center text-4xl text-[#4A4A4A] md:text-5xl">
            Made for Your Moment
          </h2>
        </SectionReveal>
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {items.map((item, idx) => (
            <SectionReveal key={item.title} delay={idx * 0.06}>
              <article className="rounded-2xl border border-[#F9E0E0] bg-white/70 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                <p className="text-2xl text-[#D4AF37]">{item.icon}</p>
                <h3 className="mt-3 text-2xl text-[#4A4A4A]">{item.title}</h3>
                <p className="mt-2 text-[#4A4A4A]/80">{item.desc}</p>
                <a href="#enquire" className="gold-link mt-4 inline-block text-sm text-[#D4AF37]">
                  Inquire
                </a>
              </article>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
