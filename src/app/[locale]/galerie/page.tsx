import { useTranslations } from "next-intl";

const galleryItems = [
  { label: "Gemütliche Atmosphäre", emoji: "🏡", bg: "#2d5a3d", col: "col-span-2 row-span-2" },
  { label: "Frischer Kaiserschmarrn", emoji: "🍮", bg: "#c8973e", col: "" },
  { label: "Allgäuer Bergkäse", emoji: "🧀", bg: "#6b4c3b", col: "" },
  { label: "Unsere Terrasse", emoji: "🌿", bg: "#3d7a52", col: "" },
  { label: "Hausgemachter Kuchen", emoji: "🍰", bg: "#8b6344", col: "" },
  { label: "Kässpätzle", emoji: "🥘", bg: "#1e3a2a", col: "col-span-2" },
  { label: "Frühstücksbuffet", emoji: "🥐", bg: "#c8973e", col: "" },
  { label: "Maultaschen", emoji: "🥟", bg: "#4a7c59", col: "" },
];

function GalerieContent() {
  const t = useTranslations("gallery_page");

  return (
    <>
      <section className="bg-[#1e3a2a] pt-32 pb-16 text-center">
        <p className="text-[#c8973e] text-sm font-semibold uppercase tracking-widest mb-3">
          {t("label")}
        </p>
        <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4 [font-family:var(--font-playfair)]">
          {t("title")}
        </h1>
        <p className="text-white/50 text-sm max-w-md mx-auto">{t("subtitle")}</p>
      </section>

      <section className="py-16 bg-[#faf7f2]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[200px]">
            {galleryItems.map((item) => (
              <div
                key={item.label}
                className={`rounded-2xl flex flex-col items-center justify-center gap-3 cursor-pointer hover:scale-[1.02] transition-transform ${item.col}`}
                style={{ backgroundColor: item.bg }}
              >
                <span className="text-5xl">{item.emoji}</span>
                <span className="text-white/80 text-xs font-medium tracking-wide text-center px-2">
                  {item.label}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-[#1e3a2a] rounded-2xl p-8 text-center">
            <p className="text-[#c8973e] text-xl font-bold mb-2 [font-family:var(--font-playfair)]">
              {t("coming_soon")}
            </p>
            <p className="text-white/60 text-sm">{t("coming_soon_desc")}</p>
          </div>
        </div>
      </section>
    </>
  );
}

export default function GaleriePage() {
  return <GalerieContent />;
}
