import { useTranslations } from "next-intl";
import ReservationForm from "@/components/ReservationForm";
import { Clock, MapPin, Phone } from "lucide-react";

function ReservierungContent() {
  const t = useTranslations("reservation_page");
  const tf = useTranslations("footer");

  const hours = [
    { day: tf("mon"), time: tf("closed"), closed: true },
    { day: "Di – Do", time: "09:00 – 19:00", closed: false },
    { day: tf("fri"), time: "09:00 – 23:00", closed: false },
    { day: tf("sat"), time: "09:00 – 15:00", closed: false },
    { day: tf("sun"), time: tf("closed"), closed: true },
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
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-[#1e3a2a] rounded-2xl p-6 text-white">
              <h2 className="text-[#c8973e] font-bold text-lg mb-5 [font-family:var(--font-playfair)]">
                {t("hours_title")}
              </h2>
              <ul className="space-y-3">
                {hours.map((h) => (
                  <li key={h.day} className="flex justify-between text-sm">
                    <span className={h.closed ? "text-white/30" : "text-white/70"}>{h.day}</span>
                    <span className={h.closed ? "text-white/30" : "text-[#c8973e] font-medium"}>{h.time}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-[#f0ebe0] space-y-4">
              <h2 className="text-[#1e3a2a] font-bold text-lg [font-family:var(--font-playfair)]">
                {t("contact_title")}
              </h2>
              <div className="flex items-center gap-3 text-sm text-[#6b4c3b]">
                <MapPin size={16} className="text-[#c8973e]" />
                <span>Lindauer Str. 2, 87534 Oberstaufen</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-[#6b4c3b]">
                <Phone size={16} className="text-[#c8973e]" />
                <a href="tel:+4983864466" className="hover:text-[#c8973e]">08386 4466</a>
              </div>
              <div className="flex items-center gap-3 text-sm text-[#6b4c3b]">
                <Clock size={16} className="text-[#c8973e]" />
                <span>{t("response_time")}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            <ReservationForm />
          </div>
        </div>
      </section>
    </>
  );
}

export default function ReservierungPage() {
  return <ReservierungContent />;
}
