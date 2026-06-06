"use client";

import { useEffect, useState, useCallback } from "react";
import WithAuth from "./WithAuth";
import { Check, X, Mail, Phone, Users, Calendar, Clock, MessageSquare } from "lucide-react";

interface Reservation {
  id: string;
  created_at: string;
  name: string;
  email: string;
  phone?: string;
  date: string;
  time: string;
  guests: string;
  message?: string;
  status: "pending" | "confirmed" | "cancelled";
  locale: string;
}

const STATUS_LABELS = { pending: "Ausstehend", confirmed: "Bestätigt", cancelled: "Abgesagt" };
const STATUS_COLORS = {
  pending: "bg-amber-100 text-amber-700 border-amber-200",
  confirmed: "bg-green-100 text-green-700 border-green-200",
  cancelled: "bg-red-100 text-red-700 border-red-200",
};

function Reservations() {
  const [items, setItems] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<"all" | "pending" | "confirmed" | "cancelled">("all");
  const [updating, setUpdating] = useState<string | null>(null);

  const load = useCallback(async () => {
    const res = await fetch("/api/admin/reservations");
    const data = await res.json();
    setItems(data.data ?? []);
    setLoading(false);
  }, []);

  useEffect(() => { load(); }, [load]);

  const updateStatus = async (id: string, status: string) => {
    setUpdating(id);
    await fetch(`/api/admin/reservations/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    await load();
    setUpdating(null);
  };

  const filtered = filter === "all" ? items : items.filter((r) => r.status === filter);

  return (
    <div className="space-y-6">
      {/* Header + filters */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Reservierungen</h2>
          <p className="text-gray-500 text-sm">{items.length} Einträge gesamt</p>
        </div>
        <div className="flex gap-2">
          {(["all", "pending", "confirmed", "cancelled"] as const).map((f) => (
            <button key={f} type="button" onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                filter === f ? "bg-[#1e3a2a] text-white border-[#1e3a2a]" : "bg-white text-gray-600 border-gray-200 hover:border-gray-400"
              }`}>
              {f === "all" ? "Alle" : STATUS_LABELS[f]}
            </button>
          ))}
        </div>
      </div>

      {/* Cards */}
      {loading ? (
        <div className="text-center text-gray-400 py-16">Laden...</div>
      ) : filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-100 p-16 text-center text-gray-400">
          Keine Reservierungen gefunden.
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filtered.map((r) => (
            <div key={r.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              {/* Top row */}
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-semibold text-gray-800">{r.name}</h3>
                  <p className="text-gray-500 text-xs mt-0.5">
                    {new Date(r.created_at).toLocaleDateString("de-DE", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" })}
                  </p>
                </div>
                <span className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${STATUS_COLORS[r.status]}`}>
                  {STATUS_LABELS[r.status]}
                </span>
              </div>

              {/* Details grid */}
              <div className="grid grid-cols-2 gap-3 mb-4 text-sm">
                <div className="flex items-center gap-2 text-gray-600">
                  <Calendar size={14} className="text-[#c8973e]" />
                  {r.date}
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Clock size={14} className="text-[#c8973e]" />
                  {r.time} Uhr
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Users size={14} className="text-[#c8973e]" />
                  {r.guests} Personen
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Mail size={14} className="text-[#c8973e]" />
                  <a href={`mailto:${r.email}`} className="hover:text-[#2d5a3d] truncate">{r.email}</a>
                </div>
                {r.phone && (
                  <div className="flex items-center gap-2 text-gray-600 col-span-2">
                    <Phone size={14} className="text-[#c8973e]" />
                    <a href={`tel:${r.phone}`} className="hover:text-[#2d5a3d]">{r.phone}</a>
                  </div>
                )}
              </div>

              {r.message && (
                <div className="flex items-start gap-2 text-sm text-gray-500 bg-gray-50 rounded-xl p-3 mb-4">
                  <MessageSquare size={13} className="mt-0.5 shrink-0 text-gray-400" />
                  {r.message}
                </div>
              )}

              {/* Actions */}
              {r.status === "pending" && (
                <div className="flex gap-2">
                  <button type="button"
                    disabled={updating === r.id}
                    onClick={() => updateStatus(r.id, "confirmed")}
                    className="flex-1 flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 disabled:opacity-50 text-white text-sm font-semibold py-2.5 rounded-xl transition-colors">
                    <Check size={15} /> Bestätigen
                  </button>
                  <button type="button"
                    disabled={updating === r.id}
                    onClick={() => updateStatus(r.id, "cancelled")}
                    className="flex-1 flex items-center justify-center gap-2 bg-red-50 hover:bg-red-100 disabled:opacity-50 text-red-600 text-sm font-semibold py-2.5 rounded-xl transition-colors border border-red-200">
                    <X size={15} /> Absagen
                  </button>
                </div>
              )}
              {r.status === "confirmed" && (
                <button type="button" onClick={() => updateStatus(r.id, "cancelled")}
                  disabled={updating === r.id}
                  className="w-full flex items-center justify-center gap-2 bg-red-50 hover:bg-red-100 text-red-600 text-sm font-semibold py-2.5 rounded-xl transition-colors border border-red-200">
                  <X size={15} /> Absagen
                </button>
              )}
              {r.status === "cancelled" && (
                <button type="button" onClick={() => updateStatus(r.id, "pending")}
                  disabled={updating === r.id}
                  className="w-full flex items-center justify-center gap-2 bg-gray-50 hover:bg-gray-100 text-gray-600 text-sm font-semibold py-2.5 rounded-xl transition-colors border border-gray-200">
                  Wiederherstellen
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function ReservationsContent() {
  return <WithAuth><Reservations /></WithAuth>;
}
