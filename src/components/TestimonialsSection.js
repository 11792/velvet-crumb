import SectionReveal from "./SectionReveal";

const reviews = [
  {
    quote:
      "The most beautiful wedding cake we've ever seen. Our guests are still talking about it.",
    by: "Sarah & James",
  },
  {
    quote:
      "Every detail was perfect, from the flavor pairing to the floral piping.",
    by: "Olivia M.",
  },
  {
    quote:
      "Velvet Crumb made our celebration feel truly special and personal.",
    by: "Priya & Daniel",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="bg-[#F9E0E0]/45 px-4 py-20 md:px-10">
      <div className="mx-auto max-w-6xl">
        <SectionReveal>
          <h2 className="text-center text-4xl text-[#4A4A4A] md:text-5xl">Sweet Words</h2>
        </SectionReveal>
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {reviews.map((review, idx) => (
            <SectionReveal key={review.by} delay={idx * 0.08}>
              <article className="rounded-2xl bg-white/85 p-6 shadow-sm">
                <p className="text-[#D4AF37]">★ ★ ★ ★ ★</p>
                <p className="mt-3 text-[#4A4A4A]/85">&quot;{review.quote}&quot;</p>
                <p className="mt-3 text-sm text-[#D4A5A5]">— {review.by}</p>
              </article>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
