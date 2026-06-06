import { useTranslations } from "next-intl";
import { Coffee, Heart, MapPin } from "lucide-react";

export default function About() {
  const t = useTranslations("about");

  const features = [
    { icon: Coffee, title: t("f1_title"), desc: t("f1_desc") },
    { icon: Heart, title: t("f2_title"), desc: t("f2_desc") },
    { icon: MapPin, title: t("f3_title"), desc: t("f3_desc") },
  ];

  return (
    <section className="py-24 bg-[#faf7f2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-[#c8973e] text-sm font-semibold uppercase tracking-widest mb-4">
              {t("label")}
            </p>
            <h2 className="text-4xl sm:text-5xl font-bold text-[#1e3a2a] mb-6 leading-tight [font-family:var(--font-playfair)]">
              {t("title")}{" "}
              <span className="text-[#c8973e]">{t("title_highlight")}</span>
            </h2>
            <p className="text-[#6b4c3b] text-base leading-relaxed mb-6">{t("desc1")}</p>
            <p className="text-[#6b4c3b] text-base leading-relaxed mb-8">{t("desc2")}</p>

            <div className="flex items-center gap-4 bg-[#f0ebe0] rounded-2xl p-4">
              <div className="w-12 h-12 rounded-full bg-[#2d5a3d] flex items-center justify-center shrink-0">
                <span className="text-[#c8973e] text-lg font-bold [font-family:var(--font-playfair)]">4.4</span>
              </div>
              <div>
                <p className="text-[#1e3a2a] font-semibold text-sm">{t("rating_title")}</p>
                <p className="text-[#6b4c3b] text-xs">{t("rating_sub")}</p>
              </div>
              <div className="ml-auto text-[#c8973e] text-lg">★★★★★</div>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            {features.map((f) => {
              const Icon = f.icon;
              return (
                <div
                  key={f.title}
                  className="flex gap-5 p-6 bg-white rounded-2xl shadow-sm border border-[#f0ebe0] hover:shadow-md transition-shadow"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#1e3a2a] flex items-center justify-center shrink-0">
                    <Icon size={22} className="text-[#c8973e]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#1e3a2a] mb-1 [font-family:var(--font-playfair)]">
                      {f.title}
                    </h3>
                    <p className="text-[#6b4c3b] text-sm leading-relaxed">{f.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
