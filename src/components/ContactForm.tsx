"use client";

import { useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { User, Mail, MessageSquare, CheckCircle, AlertCircle } from "lucide-react";

export default function ContactForm() {
  const t = useTranslations("contact_form");
  const locale = useLocale();
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, locale }),
      });
      if (!res.ok) throw new Error("Server error");
      setSent(true);
    } catch {
      setError(locale === "de" ? "Fehler beim Senden. Bitte versuchen Sie es erneut." : "Error sending. Please try again.");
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
          <label htmlFor="contact-name" className="block text-xs font-semibold text-[#1e3a2a] uppercase tracking-wide mb-2">
            {t("name")} *
          </label>
          <div className="relative">
            <User size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#c8973e]" />
            <input id="contact-name" type="text" name="name" required value={form.name} onChange={handleChange}
              placeholder={t("name_placeholder")}
              className="w-full pl-9 pr-4 py-3 rounded-xl border border-[#e8e0d5] text-sm focus:outline-none focus:border-[#2d5a3d] focus:ring-1 focus:ring-[#2d5a3d] bg-[#faf7f2]" />
          </div>
        </div>
        <div>
          <label htmlFor="contact-email" className="block text-xs font-semibold text-[#1e3a2a] uppercase tracking-wide mb-2">
            {t("email")} *
          </label>
          <div className="relative">
            <Mail size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#c8973e]" />
            <input id="contact-email" type="email" name="email" required value={form.email} onChange={handleChange}
              placeholder={t("email_placeholder")}
              className="w-full pl-9 pr-4 py-3 rounded-xl border border-[#e8e0d5] text-sm focus:outline-none focus:border-[#2d5a3d] focus:ring-1 focus:ring-[#2d5a3d] bg-[#faf7f2]" />
          </div>
        </div>
      </div>

      <div>
        <label htmlFor="contact-subject" className="block text-xs font-semibold text-[#1e3a2a] uppercase tracking-wide mb-2">
          {t("subject")}
        </label>
        <select id="contact-subject" name="subject" value={form.subject} onChange={handleChange}
          title={t("subject")}
          className="w-full px-4 py-3 rounded-xl border border-[#e8e0d5] text-sm focus:outline-none focus:border-[#2d5a3d] focus:ring-1 focus:ring-[#2d5a3d] bg-[#faf7f2]">
          <option value="">{t("subject_placeholder")}</option>
          <option value="reservierung">{t("subject_reservation")}</option>
          <option value="veranstaltung">{t("subject_event")}</option>
          <option value="feedback">{t("subject_feedback")}</option>
          <option value="sonstiges">{t("subject_other")}</option>
        </select>
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-xs font-semibold text-[#1e3a2a] uppercase tracking-wide mb-2">
          {t("message")} *
        </label>
        <div className="relative">
          <MessageSquare size={15} className="absolute left-3 top-3 text-[#c8973e]" />
          <textarea id="contact-message" name="message" required value={form.message} onChange={handleChange}
            rows={5} placeholder={t("message_placeholder")}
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
    </form>
  );
}
