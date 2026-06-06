"use client";

import { useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { useLocale } from "next-intl";
import { Menu, X, Globe } from "lucide-react";

export default function Navbar() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const router = useRouter();
  const locale = useLocale();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navLinks = [
    { href: "/", label: t("home") },
    { href: "/menu", label: t("menu") },
    { href: "/galerie", label: t("gallery") },
    { href: "/reservierung", label: t("reservation") },
    { href: "/kontakt", label: t("contact") },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const toggleLocale = () => {
    const next = locale === "de" ? "en" : "de";
    router.replace(pathname, { locale: next });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#1e3a2a]/95 backdrop-blur-md shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex flex-col leading-none">
            <span className="text-[#c8973e] text-2xl font-bold [font-family:var(--font-playfair)]">
              Café Sonne
            </span>
            <span className="text-white/70 text-xs tracking-widest uppercase">
              Oberstaufen
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm tracking-wide transition-colors duration-200 ${
                  pathname === link.href
                    ? "text-[#c8973e] font-semibold"
                    : "text-white/80 hover:text-[#c8973e]"
                }`}
              >
                {link.label}
              </Link>
            ))}

            {/* Language switcher */}
            <button
              onClick={toggleLocale}
              className="flex items-center gap-1.5 text-white/70 hover:text-[#c8973e] transition-colors text-sm font-medium"
              title={locale === "de" ? "Switch to English" : "Auf Deutsch wechseln"}
              type="button"
            >
              <Globe size={15} />
              <span>{locale === "de" ? "EN" : "DE"}</span>
            </button>

            <Link
              href="/reservierung"
              className="ml-2 bg-[#c8973e] hover:bg-[#e8b85a] text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors duration-200"
            >
              {t("reserve_btn")}
            </Link>
          </nav>

          {/* Mobile right side */}
          <div className="md:hidden flex items-center gap-3">
            <button
              type="button"
              onClick={toggleLocale}
              className="text-white/70 hover:text-[#c8973e] transition-colors text-sm font-semibold flex items-center gap-1"
            >
              <Globe size={14} />
              {locale === "de" ? "EN" : "DE"}
            </button>
            <button
              type="button"
              className="text-white p-2"
              onClick={() => setOpen(!open)}
              aria-label="Menü öffnen"
            >
              {open ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-[#1e3a2a] border-t border-white/10">
          <nav className="flex flex-col px-6 py-4 gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-base py-1 transition-colors ${
                  pathname === link.href
                    ? "text-[#c8973e] font-semibold"
                    : "text-white/80"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/reservierung"
              className="mt-2 bg-[#c8973e] text-white text-center font-semibold px-5 py-3 rounded-full"
            >
              {t("reserve_btn")}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
