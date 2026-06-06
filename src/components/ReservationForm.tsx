"use client";

import { useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { Calendar, Users, Clock, User, Mail, Phone, MessageSquare, CheckCircle, AlertCircle } from "lucide-react";

export default function ReservationForm() {
  const t = useTranslations("reservation_form");
  const locale = useLocale();
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    name: "", email: "", phone: "", date: "", time: "", guests: "2", message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, locale }),
      });
      if (!res.ok) throw new Error("Server error");
      setSent(true);
    } catch {
      setError(locale === "de" ? "Fehler beim Senden. Bitte versuchen Sie es erneut oder rufen Sie uns an." : "Error sending. Please try again or call us.");
    } finally {
      setLoading(false);
    }
  };

  if (sent) {
    return (
      <div className="bg-white rounded-2xl border border-[#f0ebe0] p-12 text-center">
        <div className="w-16 h-16 rounded-full bg-[#2d5a3d]/10 flex items-center justify-center mx-auto mb-4">
          <CheckCircle size={32} className="text-[#2d5a3d]" />
        </div>
        <h3 className="text-2xl font-bold text-[#1e3a2a] mb-2 [font-family:var(--font-playfair)]">
          {t("success_title")}
        </h3>
        <p className="text-[#6b4c3b] text-sm">{t("success_desc")}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-[#f0ebe0] p-8 space-y-5">
      <h2 className="text-2xl font-bold text-[#1e3a2a] mb-6 [font-family:var(--font-playfair)]">
        {t("title")}
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs font-semibold text-[#1e3a2a] uppercase tracking-wide mb-2">
            {t("name")} *
          </label>
          <div className="relative">
            <User size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#c8973e]" />
            <input type="text" name="name" required value={form.name} onChange={handleChange}
              placeholder="Max Mustermann"
              className="w-full pl-9 pr-4 py-3 rounded-xl border border-[#e8e0d5] text-sm focus:outline-none focus:border-[#2d5a3d] focus:ring-1 focus:ring-[#2d5a3d] bg-[#faf7f2]" />
          </div>
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#1e3a2a] uppercase tracking-wide mb-2">
            {t("email")} *
          </label>
          <div className="relative">
            <Mail size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#c8973e]" />
            <input type="email" name="email" required value={form.email} onChange={handleChange}
              placeholder="max@email.de"
              className="w-full pl-9 pr-4 py-3 rounded-xl border border-[#e8e0d5] text-sm focus:outline-none focus:border-[#2d5a3d] focus:ring-1 focus:ring-[#2d5a3d] bg-[#faf7f2]" />
          </div>
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-[#1e3a2a] uppercase tracking-wide mb-2">
          {t("phone")}
        </label>
        <div className="relative">
          <Phone size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#c8973e]" />
          <input type="tel" name="phone" value={form.phone} onChange={handleChange}
            placeholder="+49 123 456789"
            className="w-full pl-9 pr-4 py-3 rounded-xl border border-[#e8e0d5] text-sm focus:outline-none focus:border-[#2d5a3d] focus:ring-1 focus:ring-[#2d5a3d] bg-[#faf7f2]" />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div>
          <label htmlFor="res-date" className="block text-xs font-semibold text-[#1e3a2a] uppercase tracking-wide mb-2">
            {t("date")} *
          </label>
          <div className="relative">
            <Calendar size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#c8973e]" />
            <input id="res-date" type="date" name="date" required value={form.date} onChange={handleChange}
              min={new Date().toISOString().split("T")[0]}
              title={t("date")}
              className="w-full pl-9 pr-4 py-3 rounded-xl border border-[#e8e0d5] text-sm focus:outline-none focus:border-[#2d5a3d] focus:ring-1 focus:ring-[#2d5a3d] bg-[#faf7f2]" />
          </div>
        </div>
        <div>
          <label htmlFor="res-time" className="block text-xs font-semibold text-[#1e3a2a] uppercase tracking-wide mb-2">
            {t("time")} *
          </label>
          <div className="relative">
            <Clock size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#c8973e]" />
            <select id="res-time" name="time" required value={form.time} onChange={handleChange}
              title={t("time")}
              className="w-full pl-9 pr-4 py-3 rounded-xl border border-[#e8e0d5] text-sm focus:outline-none focus:border-[#2d5a3d] focus:ring-1 focus:ring-[#2d5a3d] bg-[#faf7f2] appearance-none">
              <option value="">{t("time_placeholder")}</option>
              {["09:00","09:30","10:00","10:30","11:00","11:30","12:00","12:30","13:00","13:30","14:00","14:30","17:00","17:30","18:00","18:30","19:00","19:30","20:00"].map((time) => (
                <option key={time} value={time}>{time} Uhr</option>
              ))}
            </select>
          </div>
        </div>
        <div>
          <label htmlFor="res-guests" className="block text-xs font-semibold text-[#1e3a2a] uppercase tracking-wide mb-2">
            {t("guests")} *
          </label>
          <div className="relative">
            <Users size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#c8973e]" />
            <select id="res-guests" name="guests" required value={form.guests} onChange={handleChange}
              title={t("guests")}
              className="w-full pl-9 pr-4 py-3 rounded-xl border border-[#e8e0d5] text-sm focus:outline-none focus:border-[#2d5a3d] focus:ring-1 focus:ring-[#2d5a3d] bg-[#faf7f2] appearance-none">
              {[1,2,3,4,5,6,7,8].map((n) => (
                <option key={n} value={n}>{n} {n === 1 ? t("person") : t("persons")}</option>
              ))}
              <option value="9+">9+ {t("persons")}</option>
            </select>
          </div>
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-[#1e3a2a] uppercase tracking-wide mb-2">
          {t("notes")}
        </label>
        <div className="relative">
          <MessageSquare size={15} className="absolute left-3 top-3 text-[#c8973e]" />
          <textarea name="message" value={form.message} onChange={handleChange} rows={3}
            placeholder={t("notes_placeholder")}
            className="w-full pl-9 pr-4 py-3 rounded-xl border border-[#e8e0d5] text-sm focus:outline-none focus:border-[#2d5a3d] focus:ring-1 focus:ring-[#2d5a3d] bg-[#faf7f2] resize-none" />
        </div>
      </div>

      <button type="submit" disabled={loading}
        className="w-full bg-[#2d5a3d] hover:bg-[#1e3a2a] disabled:opacity-60 text-white font-semibold py-3.5 rounded-xl transition-colors text-sm">
        {loading ? t("submitting") : t("submit")}
      </button>

      {error && (
        <div className="flex items-center gap-2 text-red-600 text-sm bg-red-50 border border-red-200 rounded-xl px-4 py-3">
          <AlertCircle size={16} className="shrink-0" />
          {error}
        </div>
      )}

      <p className="text-center text-[#6b4c3b] text-xs">
        * {t("required_note")}{" "}
        <a href="tel:+4983864466" className="text-[#c8973e] font-medium">08386 4466</a>
      </p>
    </form>
  );
}
