import SectionReveal from "./SectionReveal";

const flavors = [
  {
    name: "Earl Grey & Lavender",
    desc: "Subtle bergamot with floral notes",
    pair: "Vanilla buttercream",
    popular: false,
  },
  {
    name: "Dark Chocolate & Raspberry",
    desc: "Rich ganache with tart fruit",
    pair: "Chocolate Swiss meringue",
    popular: true,
  },
  {
    name: "Lemon & Elderflower",
    desc: "Bright citrus with delicate floral",
    pair: "Lemon cream cheese",
    popular: false,
  },
  {
    name: "Red Velvet",
    desc: "Classic with a hint of cocoa",
    pair: "Cream cheese frosting",
    popular: true,
  },
];

export default function FlavorsSection() {
  return (
    <section className="bg-[#FFF8F5] px-4 py-20 md:px-10">
      <div className="mx-auto max-w-6xl">
        <SectionReveal>
          <h2 className="text-center text-4xl text-[#4A4A4A] md:text-5xl">Choose Your Layers</h2>
        </SectionReveal>
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {flavors.map((flavor, idx) => (
            <SectionReveal key={flavor.name} delay={idx * 0.06}>
              <article className="group relative rounded-2xl border border-[#F9E0E0] bg-white p-6 transition hover:border-[#D4A5A5]">
                {flavor.popular && (
                  <span className="absolute right-4 top-4 hidden rounded-full bg-[#D4AF37] px-2 py-1 text-xs text-white group-hover:inline-block">
                    Popular
                  </span>
                )}
                <h3 className="text-2xl text-[#4A4A4A]">{flavor.name}</h3>
                <p className="mt-2 text-[#4A4A4A]/80">{flavor.desc}</p>
                <p className="mt-3 text-sm text-[#D4A5A5]">Pairing: {flavor.pair}</p>
              </article>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
