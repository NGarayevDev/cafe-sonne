"use client";

import { useEffect, useState, useCallback } from "react";
import WithAuth from "./WithAuth";
import { Mail, CheckCheck, Reply } from "lucide-react";

interface Message {
  id: string;
  created_at: string;
  name: string;
  email: string;
  subject?: string;
  message: string;
  status: "unread" | "read" | "replied";
  locale: string;
}

const STATUS_LABELS = { unread: "Ungelesen", read: "Gelesen", replied: "Beantwortet" };
const STATUS_COLORS = {
  unread: "bg-blue-100 text-blue-700 border-blue-200",
  read: "bg-gray-100 text-gray-600 border-gray-200",
  replied: "bg-green-100 text-green-700 border-green-200",
};

function Messages() {
  const [items, setItems] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<"all" | "unread" | "read" | "replied">("all");
  const [updating, setUpdating] = useState<string | null>(null);

  const load = useCallback(async () => {
    const res = await fetch("/api/admin/messages");
    const data = await res.json();
    setItems(data.data ?? []);
    setLoading(false);
  }, []);

  useEffect(() => { load(); }, [load]);

  const updateStatus = async (id: string, status: string) => {
    setUpdating(id);
    await fetch(`/api/admin/messages/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    await load();
    setUpdating(null);
  };

  const filtered = filter === "all" ? items : items.filter((m) => m.status === filter);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Nachrichten</h2>
          <p className="text-gray-500 text-sm">{items.filter((m) => m.status === "unread").length} ungelesen</p>
        </div>
        <div className="flex gap-2">
          {(["all", "unread", "read", "replied"] as const).map((f) => (
            <button key={f} type="button" onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                filter === f ? "bg-[#1e3a2a] text-white border-[#1e3a2a]" : "bg-white text-gray-600 border-gray-200 hover:border-gray-400"
              }`}>
              {f === "all" ? "Alle" : STATUS_LABELS[f]}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="text-center text-gray-400 py-16">Laden...</div>
      ) : filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-100 p-16 text-center text-gray-400">
          Keine Nachrichten gefunden.
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((m) => (
            <div key={m.id}
              className={`bg-white rounded-2xl border shadow-sm p-6 ${m.status === "unread" ? "border-blue-200 bg-blue-50/30" : "border-gray-100"}`}>
              <div className="flex items-start justify-between mb-3 gap-4">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-semibold text-gray-800">{m.name}</h3>
                    {m.status === "unread" && (
                      <span className="w-2 h-2 rounded-full bg-blue-500 shrink-0" />
                    )}
                  </div>
                  <a href={`mailto:${m.email}`} className="text-sm text-[#2d5a3d] hover:underline">{m.email}</a>
                </div>
                <div className="flex flex-col items-end gap-2 shrink-0">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${STATUS_COLORS[m.status]}`}>
                    {STATUS_LABELS[m.status]}
                  </span>
                  <span className="text-xs text-gray-400">
                    {new Date(m.created_at).toLocaleDateString("de-DE")}
                  </span>
                </div>
              </div>

              {m.subject && (
                <p className="text-xs font-semibold text-[#c8973e] uppercase tracking-wide mb-2">{m.subject}</p>
              )}

              <p className="text-sm text-gray-600 leading-relaxed bg-gray-50 rounded-xl p-4 mb-4 whitespace-pre-wrap">
                {m.message}
              </p>

              <div className="flex gap-2 flex-wrap">
                {m.status !== "read" && m.status !== "replied" && (
                  <button type="button" onClick={() => updateStatus(m.id, "read")} disabled={updating === m.id}
                    className="flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 transition-colors border border-gray-200">
                    <CheckCheck size={13} /> Als gelesen markieren
                  </button>
                )}
                {m.status !== "replied" && (
                  <button type="button" onClick={() => updateStatus(m.id, "replied")} disabled={updating === m.id}
                    className="flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-xl bg-green-50 hover:bg-green-100 text-green-700 transition-colors border border-green-200">
                    <Reply size={13} /> Als beantwortet markieren
                  </button>
                )}
                <a href={`mailto:${m.email}`}
                  className="flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-xl bg-[#1e3a2a] text-white hover:bg-[#2d5a3d] transition-colors">
                  <Mail size={13} /> E-Mail schreiben
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function MessagesContent() {
  return <WithAuth><Messages /></WithAuth>;
}
