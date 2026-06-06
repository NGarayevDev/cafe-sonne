import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export default function MenuPreview() {
  const t = useTranslations("menu_preview");

  const dishes = [
    {
      category: t("cat1"),
      emoji: "🥐",
      items: ["Allgäuer Frühstücksbrettl", "Rührei mit Allgäuer Käse", "Frischer Obstsalat"],
    },
    {
      category: t("cat2"),
      emoji: "🍽️",
      items: ["Bergkäse-Schupfnudeln", "Leberkäse mit Kartoffelsalat", "Schnitzel nach Wiener Art"],
    },
    {
      category: t("cat3"),
      emoji: "🥟",
      items: ["Maultaschen in Brühe", "Fleischküchle", "Kässpätzle"],
    },
    {
      category: t("cat4"),
      emoji: "☕",
      items: ["Kaiserschmarrn", "Germknödel", "Hausgemachter Kuchen"],
    },
  ];

  return (
    <section className="py-24 bg-[#1e3a2a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-[#c8973e] text-sm font-semibold uppercase tracking-widest mb-3">
            {t("label")}
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4 [font-family:var(--font-playfair)]">
            {t("title")}
          </h2>
          <p className="text-white/50 max-w-xl mx-auto text-sm">{t("subtitle")}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {dishes.map((cat) => (
            <div
              key={cat.category}
              className="bg-[#2d5a3d]/60 border border-white/10 rounded-2xl p-6 hover:bg-[#2d5a3d] transition-colors"
            >
              <div className="text-3xl mb-3">{cat.emoji}</div>
              <h3 className="text-[#c8973e] font-bold mb-3 text-lg [font-family:var(--font-playfair)]">
                {cat.category}
              </h3>
              <ul className="space-y-2">
                {cat.items.map((item) => (
                  <li key={item} className="text-white/60 text-sm flex items-start gap-2">
                    <span className="text-[#c8973e] mt-1 text-xs">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link
            href="/menu"
            className="inline-flex items-center gap-2 border border-[#c8973e] text-[#c8973e] hover:bg-[#c8973e] hover:text-white font-semibold px-8 py-3 rounded-full transition-all duration-200 text-sm"
          >
            {t("cta")}
          </Link>
        </div>
      </div>
    </section>
  );
}
