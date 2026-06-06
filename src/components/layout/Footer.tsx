import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function Footer() {
  const t = useTranslations("footer");

  return (
    <footer className="bg-[#1e3a2a] text-white/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <h3 className="text-[#c8973e] text-2xl font-bold mb-3 [font-family:var(--font-playfair)]">
              Café Sonne
            </h3>
            <p className="text-xs tracking-widest uppercase text-white/40 mb-4">Oberstaufen</p>
            <p className="text-sm leading-relaxed text-white/60">{t("desc")}</p>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-widest mb-5">
              {t("contact_title")}
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-[#c8973e] mt-0.5 shrink-0" />
                <span>Lindauer Str. 2<br />87534 Oberstaufen</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-[#c8973e] shrink-0" />
                <a href="tel:+4983864466" className="hover:text-[#c8973e] transition-colors">08386 4466</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-[#c8973e] shrink-0" />
                <a href="mailto:info@sonne-oberstaufen.de" className="hover:text-[#c8973e] transition-colors">
                  info@sonne-oberstaufen.de
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-widest mb-5">
              {t("hours_title")}
            </h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-3">
                <Clock size={16} className="text-[#c8973e] shrink-0" />
                <span className="text-white/40">{t("mon")}</span>
                <span className="ml-auto text-white/40">{t("closed")}</span>
              </li>
              <li className="flex justify-between">
                <span className="text-white/60 pl-7">{t("tue_thu")}</span>
                <span>09:00 – 19:00</span>
              </li>
              <li className="flex justify-between">
                <span className="text-white/60 pl-7">{t("fri")}</span>
                <span>09:00 – 23:00</span>
              </li>
              <li className="flex justify-between">
                <span className="text-white/60 pl-7">{t("sat")}</span>
                <span>09:00 – 15:00</span>
              </li>
              <li className="flex justify-between">
                <span className="text-white/40 pl-7">{t("sun")}</span>
                <span className="text-white/40">{t("closed")}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-white/30">
          <p>© {new Date().getFullYear()} Café Sonne Oberstaufen. {t("copyright")}</p>
          <div className="flex gap-6">
            <Link href="/impressum" className="hover:text-white/60 transition-colors">{t("impressum")}</Link>
            <Link href="/datenschutz" className="hover:text-white/60 transition-colors">{t("privacy")}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
