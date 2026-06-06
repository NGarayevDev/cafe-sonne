"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Mail, Lock, Eye, EyeOff, AlertCircle } from "lucide-react";

export default function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/admin/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      router.replace("/admin/dashboard");
      router.refresh();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "E-Mail oder Passwort ist falsch.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-2xl p-8 space-y-5">
      <h2 className="text-xl font-bold text-gray-800 mb-2">Anmelden</h2>

      <div>
        <label htmlFor="admin-email" className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
          E-Mail
        </label>
        <div className="relative">
          <Mail size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input id="admin-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
            placeholder="admin@cafesonne.de"
            className="w-full pl-9 pr-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#2d5a3d] focus:ring-1 focus:ring-[#2d5a3d]" />
        </div>
      </div>

      <div>
        <label htmlFor="admin-password" className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
          Passwort
        </label>
        <div className="relative">
          <Lock size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input id="admin-password" type={showPw ? "text" : "password"} required value={password}
            onChange={(e) => setPassword(e.target.value)} placeholder="••••••••"
            className="w-full pl-9 pr-10 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#2d5a3d] focus:ring-1 focus:ring-[#2d5a3d]" />
          <button type="button" onClick={() => setShowPw(!showPw)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
            {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
          </button>
        </div>
      </div>

      {error && (
        <div className="flex items-center gap-2 text-red-600 text-sm bg-red-50 border border-red-200 rounded-xl px-4 py-3">
          <AlertCircle size={15} className="shrink-0" />
          {error}
        </div>
      )}

      <button type="submit" disabled={loading}
        className="w-full bg-[#2d5a3d] hover:bg-[#1e3a2a] disabled:opacity-60 text-white font-semibold py-3 rounded-xl transition-colors text-sm">
        {loading ? "Wird angemeldet..." : "Anmelden"}
      </button>
    </form>
  );
}
