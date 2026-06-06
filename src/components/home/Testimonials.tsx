import { useTranslations } from "next-intl";

export default function Testimonials() {
  const t = useTranslations("testimonials");

  const reviews = [
    { name: "Maria K.", location: "München", text: t("r1_text"), stars: 5 },
    { name: "Thomas B.", location: "Stuttgart", text: t("r2_text"), stars: 5 },
    { name: "Sandra L.", location: "Bregenz", text: t("r3_text"), stars: 5 },
  ];

  return (
    <section className="py-24 bg-[#f0ebe0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-[#c8973e] text-sm font-semibold uppercase tracking-widest mb-3">
            {t("label")}
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold text-[#1e3a2a] [font-family:var(--font-playfair)]">
            {t("title")}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((r) => (
            <div
              key={r.name}
              className="bg-white rounded-2xl p-8 shadow-sm border border-[#e8e0d5] hover:shadow-md transition-shadow"
            >
              <div className="text-[#c8973e] text-lg mb-4">{"★".repeat(r.stars)}</div>
              <p className="text-[#6b4c3b] text-sm leading-relaxed mb-6 italic">
                &ldquo;{r.text}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#1e3a2a] flex items-center justify-center text-[#c8973e] font-bold text-sm">
                  {r.name[0]}
                </div>
                <div>
                  <p className="text-[#1e3a2a] font-semibold text-sm">{r.name}</p>
                  <p className="text-[#6b4c3b] text-xs">{r.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
