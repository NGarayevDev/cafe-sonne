import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { ChevronDown } from "lucide-react";

export default function Hero() {
  const t = useTranslations("hero");

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#1e3a2a] via-[#2d5a3d] to-[#1a2e1e]" />
      <div className="absolute inset-0 opacity-5 hero-pattern" />

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 bg-[#c8973e]/20 border border-[#c8973e]/40 rounded-full px-4 py-1.5 mb-8">
          <span className="text-[#c8973e] text-xs font-medium tracking-widest uppercase">
            {t("badge")}
          </span>
        </div>

        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight [font-family:var(--font-playfair)]">
          {t("title")}{" "}
          <span className="text-[#c8973e]">{t("title_highlight")}</span>
        </h1>

        <p className="text-white/70 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          {t("subtitle")}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/reservierung"
            className="bg-[#c8973e] hover:bg-[#e8b85a] text-white font-semibold px-8 py-4 rounded-full transition-all duration-200 text-sm tracking-wide shadow-lg shadow-[#c8973e]/30"
          >
            {t("cta_primary")}
          </Link>
          <Link
            href="/menu"
            className="border border-white/40 hover:border-white text-white hover:bg-white/10 font-semibold px-8 py-4 rounded-full transition-all duration-200 text-sm tracking-wide"
          >
            {t("cta_secondary")}
          </Link>
        </div>

        <div className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto border-t border-white/10 pt-8">
          {[
            { value: "40+", label: t("stat_years") },
            { value: "4.4★", label: t("stat_tripadvisor") },
            { value: "#6", label: t("stat_rank") },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-[#c8973e] text-2xl font-bold [font-family:var(--font-playfair)]">
                {stat.value}
              </div>
              <div className="text-white/50 text-xs mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/40 animate-bounce">
        <ChevronDown size={28} />
      </div>
    </section>
  );
}
