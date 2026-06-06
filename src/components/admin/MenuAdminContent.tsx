"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import Image from "next/image";
import WithAuth from "./WithAuth";
import { Plus, Pencil, Trash2, Check, X, ImagePlus, Loader2 } from "lucide-react";

interface MenuItem {
  id: string;
  category: string;
  name_de: string;
  name_en: string;
  description_de?: string;
  description_en?: string;
  price: string;
  emoji?: string;
  image_url?: string;
  is_available: boolean;
  sort_order: number;
}

const CATEGORIES = [
  { value: "breakfast", label: "Frühstück" },
  { value: "starters", label: "Suppen & Vorspeisen" },
  { value: "mains", label: "Hauptgerichte" },
  { value: "swabian", label: "Schwäbische Spezialitäten" },
  { value: "desserts", label: "Desserts" },
  { value: "drinks", label: "Getränke" },
];

const EMPTY_FORM = {
  category: "mains",
  name_de: "",
  name_en: "",
  description_de: "",
  description_en: "",
  price: "",
  emoji: "",
  image_url: "",
  is_available: true,
};

function ImageUpload({ value, onChange }: { value: string; onChange: (url: string) => void }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  const handleFile = async (file: File) => {
    setError("");
    setUploading(true);
    const fd = new FormData();
    fd.append("file", file);
    const res = await fetch("/api/admin/menu/upload", { method: "POST", body: fd });
    const data = await res.json();
    setUploading(false);
    if (data.url) {
      onChange(data.url);
    } else {
      setError(data.error ?? "Upload fehlgeschlagen");
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  return (
    <div className="sm:col-span-2">
      <label className="label">Produktbild</label>
      <div
        onDrop={handleDrop}
        onDragOver={(e) => e.preventDefault()}
        onClick={() => !uploading && inputRef.current?.click()}
        className={`relative border-2 border-dashed rounded-xl transition-colors cursor-pointer overflow-hidden min-h-[140px]
          ${value ? "border-[#2d5a3d]/40 bg-[#2d5a3d]/5" : "border-gray-200 bg-gray-50 hover:border-[#2d5a3d]/50 hover:bg-[#2d5a3d]/5"}`}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          aria-label="Produktbild hochladen"
          className="hidden"
          onChange={(e) => { const f = e.target.files?.[0]; if (f) handleFile(f); }}
        />

        {uploading && (
          <div className="absolute inset-0 flex items-center justify-center bg-white/70 z-10">
            <Loader2 size={28} className="animate-spin text-[#2d5a3d]" />
          </div>
        )}

        {value ? (
          <div className="flex items-center gap-4 p-4">
            <div className="relative w-24 h-24 rounded-xl overflow-hidden shrink-0 border border-gray-200 shadow-sm">
              <Image src={value} alt="Produktbild" fill className="object-cover" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-700 truncate">{value.split("/").pop()}</p>
              <p className="text-xs text-gray-400 mt-1">Klicken oder ziehen um zu ersetzen</p>
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); onChange(""); }}
                className="mt-2 flex items-center gap-1.5 text-xs text-red-500 hover:text-red-700 font-medium"
              >
                <X size={12} /> Bild entfernen
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center gap-2 py-8 px-4 text-center">
            <div className="w-10 h-10 rounded-full bg-[#2d5a3d]/10 flex items-center justify-center">
              <ImagePlus size={20} className="text-[#2d5a3d]" />
            </div>
            <p className="text-sm font-medium text-gray-600">Bild hier ablegen oder klicken</p>
            <p className="text-xs text-gray-400">JPG, PNG, WebP – max. 5 MB</p>
          </div>
        )}
      </div>
      {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
    </div>
  );
}

function MenuAdmin() {
  const [items, setItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState<string | null>(null);
  const [filterCat, setFilterCat] = useState("all");

  const load = useCallback(async () => {
    const res = await fetch("/api/admin/menu");
    const data = await res.json();
    setItems(data.data ?? []);
    setLoading(false);
  }, []);

  useEffect(() => { load(); }, [load]);

  const openNew = () => { setForm(EMPTY_FORM); setEditId(null); setShowForm(true); };
  const openEdit = (item: MenuItem) => {
    setForm({
      category: item.category,
      name_de: item.name_de,
      name_en: item.name_en,
      description_de: item.description_de ?? "",
      description_en: item.description_en ?? "",
      price: item.price,
      emoji: item.emoji ?? "",
      image_url: item.image_url ?? "",
      is_available: item.is_available,
    });
    setEditId(item.id);
    setShowForm(true);
  };

  const handleSave = async () => {
    if (!form.name_de || !form.name_en || !form.price) return;
    setSaving(true);
    const url = editId ? `/api/admin/menu/${editId}` : "/api/admin/menu";
    const method = editId ? "PATCH" : "POST";
    await fetch(url, { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    await load();
    setShowForm(false);
    setSaving(false);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Diesen Eintrag wirklich löschen?")) return;
    setDeleting(id);
    await fetch(`/api/admin/menu/${id}`, { method: "DELETE" });
    await load();
    setDeleting(null);
  };

  const filtered = filterCat === "all" ? items : items.filter((i) => i.category === filterCat);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Speisekarte</h2>
          <p className="text-gray-500 text-sm">{items.length} Einträge</p>
        </div>
        <button type="button" onClick={openNew}
          className="flex items-center gap-2 bg-[#2d5a3d] hover:bg-[#1e3a2a] text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors">
          <Plus size={16} /> Neues Gericht
        </button>
      </div>

      {/* Category filter */}
      <div className="flex gap-2 flex-wrap">
        <button type="button" onClick={() => setFilterCat("all")}
          className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${filterCat === "all" ? "bg-[#1e3a2a] text-white border-[#1e3a2a]" : "bg-white text-gray-600 border-gray-200"}`}>
          Alle
        </button>
        {CATEGORIES.map((c) => (
          <button key={c.value} type="button" onClick={() => setFilterCat(c.value)}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${filterCat === c.value ? "bg-[#1e3a2a] text-white border-[#1e3a2a]" : "bg-white text-gray-600 border-gray-200"}`}>
            {c.label}
          </button>
        ))}
      </div>

      {/* Form */}
      {showForm && (
        <div className="bg-white rounded-2xl border border-[#2d5a3d]/30 shadow-md p-6">
          <h3 className="font-bold text-gray-800 mb-5">{editId ? "Eintrag bearbeiten" : "Neues Gericht"}</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="label">Kategorie</label>
              <select value={form.category} onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
                className="input">
                {CATEGORIES.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
              </select>
            </div>
            <div>
              <label className="label">Emoji</label>
              <input value={form.emoji} onChange={(e) => setForm((p) => ({ ...p, emoji: e.target.value }))}
                placeholder="🍽️" className="input" />
            </div>
            <div>
              <label className="label">Name (Deutsch) *</label>
              <input value={form.name_de} onChange={(e) => setForm((p) => ({ ...p, name_de: e.target.value }))}
                placeholder="Kässpätzle" className="input" required />
            </div>
            <div>
              <label className="label">Name (English) *</label>
              <input value={form.name_en} onChange={(e) => setForm((p) => ({ ...p, name_en: e.target.value }))}
                placeholder="Cheese Spätzle" className="input" required />
            </div>
            <div>
              <label className="label">Beschreibung (DE)</label>
              <input value={form.description_de} onChange={(e) => setForm((p) => ({ ...p, description_de: e.target.value }))}
                placeholder="Mit Allgäuer Bergkäse..." className="input" />
            </div>
            <div>
              <label className="label">Description (EN)</label>
              <input value={form.description_en} onChange={(e) => setForm((p) => ({ ...p, description_en: e.target.value }))}
                placeholder="With Allgäu mountain cheese..." className="input" />
            </div>
            <div>
              <label className="label">Preis *</label>
              <input value={form.price} onChange={(e) => setForm((p) => ({ ...p, price: e.target.value }))}
                placeholder="13,50 €" className="input" required />
            </div>
            <div className="flex items-center gap-3 pt-6">
              <input type="checkbox" id="avail" checked={form.is_available}
                onChange={(e) => setForm((p) => ({ ...p, is_available: e.target.checked }))}
                className="w-4 h-4 accent-[#2d5a3d]" />
              <label htmlFor="avail" className="text-sm text-gray-700 font-medium">Verfügbar</label>
            </div>

            {/* Image upload — full width */}
            <ImageUpload
              value={form.image_url}
              onChange={(url) => setForm((p) => ({ ...p, image_url: url }))}
            />
          </div>

          <div className="flex gap-3 mt-5">
            <button type="button" onClick={handleSave} disabled={saving}
              className="flex items-center gap-2 bg-[#2d5a3d] hover:bg-[#1e3a2a] text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-colors disabled:opacity-50">
              <Check size={15} /> {saving ? "Speichern..." : "Speichern"}
            </button>
            <button type="button" onClick={() => setShowForm(false)}
              className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-semibold px-5 py-2.5 rounded-xl transition-colors">
              <X size={15} /> Abbrechen
            </button>
          </div>
        </div>
      )}

      {/* Table */}
      {loading ? (
        <div className="text-center text-gray-400 py-16">Laden...</div>
      ) : (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left text-xs text-gray-500 uppercase tracking-wide border-b border-gray-100 bg-gray-50">
                  <th className="px-5 py-3 font-semibold">Gericht</th>
                  <th className="px-5 py-3 font-semibold">Kategorie</th>
                  <th className="px-5 py-3 font-semibold">Preis</th>
                  <th className="px-5 py-3 font-semibold">Status</th>
                  <th className="px-5 py-3 font-semibold text-right">Aktionen</th>
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-5 py-12 text-center text-gray-400 text-sm">
                      Keine Einträge vorhanden
                    </td>
                  </tr>
                )}
                {filtered.map((item) => (
                  <tr key={item.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        {item.image_url ? (
                          <div className="relative w-10 h-10 rounded-lg overflow-hidden shrink-0 border border-gray-100">
                            <Image src={item.image_url} alt={item.name_de} fill className="object-cover" />
                          </div>
                        ) : (
                          <span className="text-2xl leading-none">{item.emoji}</span>
                        )}
                        <div>
                          <p className="text-sm font-medium text-gray-800">{item.name_de}</p>
                          <p className="text-xs text-gray-400">{item.name_en}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-sm text-gray-600">
                      {CATEGORIES.find((c) => c.value === item.category)?.label ?? item.category}
                    </td>
                    <td className="px-5 py-4 text-sm font-semibold text-[#c8973e]">{item.price}</td>
                    <td className="px-5 py-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${item.is_available ? "bg-green-100 text-green-700 border-green-200" : "bg-gray-100 text-gray-500 border-gray-200"}`}>
                        {item.is_available ? "Verfügbar" : "Nicht verfügbar"}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <button type="button" onClick={() => openEdit(item)}
                          className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 hover:text-gray-800 transition-colors">
                          <Pencil size={15} />
                        </button>
                        <button type="button" onClick={() => handleDelete(item.id)} disabled={deleting === item.id}
                          className="p-2 rounded-lg hover:bg-red-50 text-gray-500 hover:text-red-600 transition-colors disabled:opacity-50">
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

export default function MenuAdminContent() {
  return <WithAuth><MenuAdmin /></WithAuth>;
}
