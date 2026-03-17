import Image from "next/image";
import SectionReveal from "./SectionReveal";

const insta = [
  "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1461009312844-e80697a81cc7?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1481391032119-d89fee407e44?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&w=900&q=80",
];

export default function EnquireSection() {
  return (
    <section id="enquire" className="bg-[#FFF8F5] px-4 py-20 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2">
        <SectionReveal>
          <h2 className="text-4xl text-[#4A4A4A] md:text-5xl">Enquire</h2>
          <form className="mt-6 space-y-3">
            {["Name", "Email", "Event Type", "Date"].map((field) => (
              <input
                key={field}
                placeholder={field}
                className="min-h-[44px] w-full rounded-lg border border-[#D4A5A5]/40 bg-white px-3 py-2 text-[#4A4A4A] outline-none"
              />
            ))}
            <textarea
              rows={4}
              placeholder="Message"
              className="w-full rounded-lg border border-[#D4A5A5]/40 bg-white px-3 py-2 text-[#4A4A4A] outline-none"
            />
            <button
              type="button"
              className="min-h-[44px] rounded-full bg-[#D4A5A5] px-6 py-3 text-sm tracking-[0.08em] text-white transition hover:bg-[#D4AF37]"
            >
              Send Enquiry
            </button>
          </form>
          <p className="mt-4 text-sm text-[#4A4A4A]/70">
            We&apos;ll respond within 24 hours to schedule your consultation.
          </p>
        </SectionReveal>

        <SectionReveal delay={0.1}>
          <h3 className="text-2xl text-[#4A4A4A]">Instagram Preview</h3>
          <div className="mt-4 grid grid-cols-2 gap-3">
            {insta.map((src) => (
              <Image
                key={src}
                src={src}
                alt="Velvet Crumb Instagram preview"
                width={700}
                height={700}
                className="h-36 w-full rounded-xl object-cover md:h-44"
              />
            ))}
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
