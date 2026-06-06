"use client";

import { useEffect, useState } from "react";
import WithAuth from "./WithAuth";
import { CalendarCheck, MessageSquare, UtensilsCrossed, Clock, TrendingUp } from "lucide-react";

interface Stats {
  reservations_total: number;
  reservations_pending: number;
  messages_unread: number;
  menu_items: number;
}

function Dashboard() {
  const [stats, setStats] = useState<Stats>({ reservations_total: 0, reservations_pending: 0, messages_unread: 0, menu_items: 0 });
  const [recentReservations, setRecentReservations] = useState<Array<{ id: string; name: string; date: string; time: string; guests: string; status: string }>>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch("/api/admin/stats").then((r) => r.json()),
      fetch("/api/admin/reservations?limit=5").then((r) => r.json()),
    ]).then(([statsData, resData]) => {
      if (statsData) setStats(statsData);
      if (resData?.data) setRecentReservations(resData.data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const statCards = [
    { label: "Reservierungen gesamt", value: stats.reservations_total, icon: CalendarCheck, color: "bg-[#1e3a2a] text-white" },
    { label: "Ausstehend", value: stats.reservations_pending, icon: Clock, color: "bg-amber-500 text-white" },
    { label: "Neue Nachrichten", value: stats.messages_unread, icon: MessageSquare, color: "bg-blue-600 text-white" },
    { label: "Speisekarten-Einträge", value: stats.menu_items, icon: UtensilsCrossed, color: "bg-[#c8973e] text-white" },
  ];

  const statusBadge = (status: string) => {
    const map: Record<string, string> = {
      pending: "bg-amber-100 text-amber-700",
      confirmed: "bg-green-100 text-green-700",
      cancelled: "bg-red-100 text-red-700",
    };
    const labels: Record<string, string> = { pending: "Ausstehend", confirmed: "Bestätigt", cancelled: "Abgesagt" };
    return (
      <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${map[status] ?? "bg-gray-100 text-gray-600"}`}>
        {labels[status] ?? status}
      </span>
    );
  };

  return (
    <div className="space-y-6">
      {/* Welcome */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Willkommen zurück 👋</h2>
          <p className="text-gray-500 text-sm mt-1">Hier ist eine Übersicht der aktuellen Aktivitäten.</p>
        </div>
        <div className="flex items-center gap-2 text-sm text-green-600 bg-green-50 px-3 py-1.5 rounded-full border border-green-200">
          <TrendingUp size={14} />
          Café Sonne Online
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.label} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${card.color}`}>
                <Icon size={20} />
              </div>
              <div className="text-3xl font-bold text-gray-800 mb-1">
                {loading ? "—" : card.value}
              </div>
              <div className="text-sm text-gray-500">{card.label}</div>
            </div>
          );
        })}
      </div>

      {/* Recent reservations */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm">
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
          <h3 className="font-semibold text-gray-800">Aktuelle Reservierungen</h3>
          <a href="/admin/reservations" className="text-xs text-[#2d5a3d] hover:underline font-medium">Alle ansehen →</a>
        </div>
        {loading ? (
          <div className="p-8 text-center text-gray-400 text-sm">Laden...</div>
        ) : recentReservations.length === 0 ? (
          <div className="p-8 text-center text-gray-400 text-sm">Noch keine Reservierungen vorhanden.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left text-xs text-gray-500 uppercase tracking-wide border-b border-gray-100">
                  <th className="px-6 py-3 font-semibold">Name</th>
                  <th className="px-6 py-3 font-semibold">Datum</th>
                  <th className="px-6 py-3 font-semibold">Uhrzeit</th>
                  <th className="px-6 py-3 font-semibold">Personen</th>
                  <th className="px-6 py-3 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody>
                {recentReservations.map((r) => (
                  <tr key={r.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 text-sm font-medium text-gray-800">{r.name}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{r.date}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{r.time}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{r.guests}</td>
                    <td className="px-6 py-4">{statusBadge(r.status)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default function DashboardContent() {
  return <WithAuth><Dashboard /></WithAuth>;
}
