import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Phone, Calendar } from "lucide-react";

export default function CTASection() {
  const t = useTranslations("cta_section");

  return (
    <section className="py-20 bg-[#faf7f2]">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <div className="bg-[#1e3a2a] rounded-3xl p-12 relative overflow-hidden">
          <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-[#c8973e]/10" />
          <div className="absolute -bottom-16 -left-16 w-64 h-64 rounded-full bg-[#c8973e]/5" />

          <div className="relative z-10">
            <p className="text-[#c8973e] text-sm font-semibold uppercase tracking-widest mb-3">
              {t("label")}
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 [font-family:var(--font-playfair)]">
              {t("title")}
            </h2>
            <p className="text-white/60 text-sm mb-10 max-w-md mx-auto">{t("subtitle")}</p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/reservierung"
                className="inline-flex items-center justify-center gap-2 bg-[#c8973e] hover:bg-[#e8b85a] text-white font-semibold px-7 py-3.5 rounded-full transition-all duration-200 text-sm shadow-lg shadow-[#c8973e]/30"
              >
                <Calendar size={16} />
                {t("btn_online")}
              </Link>
              <a
                href="tel:+4983864466"
                className="inline-flex items-center justify-center gap-2 border border-white/30 hover:border-white text-white font-semibold px-7 py-3.5 rounded-full transition-all duration-200 text-sm"
              >
                <Phone size={16} />
                {t("btn_phone")}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
