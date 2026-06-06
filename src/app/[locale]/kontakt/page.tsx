import { useTranslations } from "next-intl";
import ContactForm from "@/components/ContactForm";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

function KontaktContent() {
  const t = useTranslations("contact_page");
  const tf = useTranslations("footer");

  const infoCards = [
    {
      icon: MapPin,
      title: t("address_title"),
      lines: ["Lindauer Str. 2", "87534 Oberstaufen", "Bayern, Deutschland"],
    },
    {
      icon: Phone,
      title: t("phone_title"),
      lines: ["08386 4466"],
      href: "tel:+4983864466",
    },
    {
      icon: Mail,
      title: t("email_title"),
      lines: ["info@sonne-oberstaufen.de"],
      href: "mailto:info@sonne-oberstaufen.de",
    },
    {
      icon: Clock,
      title: t("hours_title"),
      lines: [
        `${tf("mon")}: ${tf("closed")}`,
        `Di–Do: 09:00–19:00`,
        `${tf("fri")}: 09:00–23:00`,
        `${tf("sat")}: 09:00–15:00`,
        `${tf("sun")}: ${tf("closed")}`,
      ],
    },
  ];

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
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-5 gap-12">
          <div className="lg:col-span-2 space-y-6">
            {infoCards.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="bg-white rounded-2xl p-6 border border-[#f0ebe0] flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#1e3a2a] flex items-center justify-center shrink-0">
                    <Icon size={18} className="text-[#c8973e]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#1e3a2a] text-sm mb-1">{item.title}</h3>
                    {item.href ? (
                      <a href={item.href} className="text-[#c8973e] text-sm hover:underline">
                        {item.lines[0]}
                      </a>
                    ) : (
                      item.lines.map((line) => (
                        <p key={line} className="text-[#6b4c3b] text-sm">{line}</p>
                      ))
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="lg:col-span-3">
            <ContactForm />
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
          <div className="rounded-2xl overflow-hidden border border-[#e8e0d5]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2665.123456789!2d10.0175!3d47.5595!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x479cb7c2e8f0b3a1%3A0x1234567890!2sLindauer+Str.+2%2C+87534+Oberstaufen!5e0!3m2!1sde!2sde!4v1234567890"
              width="100%"
              height="350"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Café Sonne Oberstaufen"
            />
          </div>
        </div>
      </section>
    </>
  );
}

export default function KontaktPage() {
  return <KontaktContent />;
}
