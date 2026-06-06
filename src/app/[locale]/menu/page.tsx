import { useTranslations } from "next-intl";

const categories = [
  {
    key: "breakfast",
    emoji: "🥐",
    items: [
      { name: "Allgäuer Frühstücksbrettl", desc: "Käse, Wurst, Butter, Marmelade, Brot", price: "9,90 €" },
      { name: "Rührei mit Allgäuer Bergkäse", desc: "Mit Schnittlauch und Toast", price: "8,50 €" },
      { name: "Müsli mit frischen Früchten", desc: "Mit Joghurt und Honig", price: "6,90 €" },
      { name: "Frischer Obstsalat", desc: "Saisonale Früchte", price: "5,50 €" },
    ],
  },
  {
    key: "starters",
    emoji: "🍲",
    items: [
      { name: "Allgäuer Käsesuppe", desc: "Mit Croutons und Schnittlauch", price: "6,50 €" },
      { name: "Geräucherter Lachs mit Rösti", desc: "Auf Salatbett mit Dillcreme", price: "12,90 €" },
      { name: "Gemischter Salat", desc: "Mit Hausdressing", price: "7,90 €" },
    ],
  },
  {
    key: "mains",
    emoji: "🍽️",
    items: [
      { name: "Bergkäse-Schupfnudeln", desc: "Mit gebräunter Butter und Röstzwiebeln", price: "13,90 €" },
      { name: "Leberkäse mit Kartoffelsalat", desc: "Original Bayerischer Leberkäse", price: "11,90 €" },
      { name: "Schnitzel nach Wiener Art", desc: "Mit Kartoffelsalat oder Pommes", price: "16,90 €" },
      { name: "Gemüse-Chili-Spaghetti", desc: "Mit Parmesan und Basilikum", price: "12,50 €" },
      { name: "Krokanter Hähnchenburger", desc: "Mit Salat, Tomate und hausgemachter Soße", price: "13,50 €" },
    ],
  },
  {
    key: "swabian",
    emoji: "🥟",
    items: [
      { name: "Kässpätzle", desc: "Mit Allgäuer Bergkäse und Röstzwiebeln", price: "13,50 €" },
      { name: "Maultaschen in Brühe", desc: "Mit Schnittlauch und Brot", price: "11,90 €" },
      { name: "Fleischküchle", desc: "Mit Kartoffelsalat", price: "12,90 €" },
      { name: "2 Fleischpflanzerl mit Kartoffelsalat", desc: "Hausgemacht", price: "13,50 €" },
    ],
  },
  {
    key: "desserts",
    emoji: "🍮",
    items: [
      { name: "Kaiserschmarrn", desc: "Mit Zwetschgenröster und Puderzucker", price: "9,90 €" },
      { name: "Germknödel", desc: "Mit Vanillesauce und Mohn", price: "8,50 €" },
      { name: "Hausgemachter Kuchen", desc: "Wechselnde Tagessorten", price: "4,50 €" },
      { name: "Apfelstrudel", desc: "Mit Vanilleeis", price: "7,50 €" },
    ],
  },
  {
    key: "drinks",
    emoji: "☕",
    items: [
      { name: "Espresso", desc: "Doppelt geröstet", price: "2,50 €" },
      { name: "Cappuccino", desc: "Mit Milchschaum", price: "3,20 €" },
      { name: "Allgäuer Heumilch", desc: "0,25 l", price: "2,50 €" },
      { name: "Weißbier", desc: "0,5 l – Hefeweizen", price: "4,20 €" },
      { name: "Allgäuer Mineralwasser", desc: "0,5 l", price: "2,80 €" },
    ],
  },
];

function MenuContent() {
  const t = useTranslations("menu_page");

  const catLabels: Record<string, { name: string; sub: string }> = {
    breakfast: { name: t("cat_breakfast"), sub: t("cat_breakfast_sub") },
    starters: { name: t("cat_starters"), sub: t("cat_starters_sub") },
    mains: { name: t("cat_mains"), sub: t("cat_mains_sub") },
    swabian: { name: t("cat_swabian"), sub: t("cat_swabian_sub") },
    desserts: { name: t("cat_desserts"), sub: t("cat_desserts_sub") },
    drinks: { name: t("cat_drinks"), sub: t("cat_drinks_sub") },
  };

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
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {categories.map((cat) => {
            const label = catLabels[cat.key];
            return (
              <div key={cat.key}>
                <div className="flex items-center gap-4 mb-8">
                  <span className="text-4xl">{cat.emoji}</span>
                  <div>
                    <h2 className="text-2xl font-bold text-[#1e3a2a] [font-family:var(--font-playfair)]">
                      {label.name}
                    </h2>
                    <p className="text-[#c8973e] text-xs font-medium">{label.sub}</p>
                  </div>
                  <div className="flex-1 h-px bg-[#e8e0d5] ml-4" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {cat.items.map((item) => (
                    <div
                      key={item.name}
                      className="bg-white rounded-xl p-5 border border-[#f0ebe0] hover:shadow-sm transition-shadow flex justify-between gap-4"
                    >
                      <div>
                        <h3 className="font-semibold text-[#1e3a2a] text-sm mb-1">{item.name}</h3>
                        <p className="text-[#6b4c3b] text-xs leading-relaxed">{item.desc}</p>
                      </div>
                      <span className="text-[#c8973e] font-bold text-sm shrink-0 mt-0.5">
                        {item.price}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}

          <p className="text-center text-[#6b4c3b] text-xs">{t("allergy_note")}</p>
        </div>
      </section>
    </>
  );
}

export default function MenuPage() {
  return <MenuContent />;
}
