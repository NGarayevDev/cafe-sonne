"use client";

import { useEffect, useState, useCallback } from "react";
import WithAuth from "./WithAuth";
import { Upload, Trash2, Eye, EyeOff } from "lucide-react";

interface GalleryImage {
  id: string;
  url: string;
  caption_de?: string;
  caption_en?: string;
  sort_order: number;
  is_visible: boolean;
}

function GalleryAdmin() {
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [updating, setUpdating] = useState<string | null>(null);

  const load = useCallback(async () => {
    const res = await fetch("/api/admin/gallery");
    const data = await res.json();
    setImages(data.data ?? []);
    setLoading(false);
  }, []);

  useEffect(() => { load(); }, [load]);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    setUploading(true);
    for (const file of Array.from(files)) {
      const formData = new FormData();
      formData.append("file", file);
      await fetch("/api/admin/gallery", { method: "POST", body: formData });
    }
    await load();
    setUploading(false);
    e.target.value = "";
  };

  const toggleVisibility = async (id: string, current: boolean) => {
    setUpdating(id);
    await fetch(`/api/admin/gallery/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ is_visible: !current }),
    });
    await load();
    setUpdating(null);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Dieses Bild wirklich löschen?")) return;
    setUpdating(id);
    await fetch(`/api/admin/gallery/${id}`, { method: "DELETE" });
    await load();
    setUpdating(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Galerie</h2>
          <p className="text-gray-500 text-sm">{images.length} Bilder</p>
        </div>
        <label className={`flex items-center gap-2 bg-[#2d5a3d] hover:bg-[#1e3a2a] text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors cursor-pointer ${uploading ? "opacity-60 pointer-events-none" : ""}`}>
          <Upload size={16} />
          {uploading ? "Wird hochgeladen..." : "Bilder hochladen"}
          <input type="file" accept="image/*" multiple onChange={handleUpload} className="hidden" />
        </label>
      </div>

      {loading ? (
        <div className="text-center text-gray-400 py-16">Laden...</div>
      ) : images.length === 0 ? (
        <div className="bg-white rounded-2xl border border-dashed border-gray-300 p-16 text-center">
          <Upload size={32} className="text-gray-300 mx-auto mb-3" />
          <p className="text-gray-400 text-sm">Noch keine Bilder vorhanden.</p>
          <p className="text-gray-300 text-xs mt-1">Laden Sie Fotos hoch, um die Galerie zu befüllen.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {images.map((img) => (
            <div key={img.id} className={`relative group rounded-2xl overflow-hidden border ${img.is_visible ? "border-gray-200" : "border-dashed border-gray-300 opacity-60"}`}>
              <div className="aspect-square bg-gray-100 flex items-center justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img.url} alt={img.caption_de ?? ""} className="w-full h-full object-cover" />
              </div>

              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                <button type="button"
                  onClick={() => toggleVisibility(img.id, img.is_visible)}
                  disabled={updating === img.id}
                  className="p-2 rounded-full bg-white/20 hover:bg-white/30 text-white transition-colors"
                  title={img.is_visible ? "Ausblenden" : "Einblenden"}>
                  {img.is_visible ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
                <button type="button"
                  onClick={() => handleDelete(img.id)}
                  disabled={updating === img.id}
                  className="p-2 rounded-full bg-red-500/80 hover:bg-red-600 text-white transition-colors"
                  title="Löschen">
                  <Trash2 size={16} />
                </button>
              </div>

              {!img.is_visible && (
                <div className="absolute top-2 left-2 bg-black/60 text-white text-xs px-2 py-0.5 rounded-full">
                  Ausgeblendet
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function GalleryAdminContent() {
  return <WithAuth><GalleryAdmin /></WithAuth>;
}
