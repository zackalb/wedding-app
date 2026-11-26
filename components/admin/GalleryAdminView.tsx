"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Image as ImageIcon, Plus, Trash2, MapPin } from "lucide-react";
import { createGalleryItemAction, deleteGalleryItemAction } from "@/app/admin/actions";

export interface GalleryRow {
  id: string;
  title: string;
  theme: string;
  location: string;
  imageUrl: string;
  caption: string | null;
}

export function GalleryAdminView({ items }: { items: GalleryRow[] }) {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [theme, setTheme] = useState("Modern");
  const [location, setLocation] = useState("Indoor");
  const [imageUrl, setImageUrl] = useState(
    "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80"
  );
  const [caption, setCaption] = useState("");

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-4 bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-5 h-fit space-y-4">
          <div>
            <h2 className="font-serif text-lg font-bold flex items-center gap-2">
              <Plus className="w-4 h-4 text-rose-600" />
              Tambah Foto Galeri & Moodboard
            </h2>
            <p className="text-xs text-stone-500">
              Foto langsung tampil di bagian Portofolio Dekorasi website utama.
            </p>
          </div>
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              await createGalleryItemAction({ title, theme, location, imageUrl, caption });
              setTitle("");
              setCaption("");
              router.refresh();
            }}
            className="space-y-3 text-xs"
          >
            <div>
              <label className="font-semibold">Judul Dekorasi / Acara</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Misal: Pelaminan Crystal Garden"
                className="w-full mt-1 px-3 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="font-semibold">Tema</label>
                <select
                  value={theme}
                  onChange={(e) => setTheme(e.target.value)}
                  className="w-full mt-1 px-3 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700"
                >
                  <option value="Adat">Adat</option>
                  <option value="Modern">Modern</option>
                  <option value="Rustic">Rustic</option>
                  <option value="Outdoor">Outdoor</option>
                </select>
              </div>
              <div>
                <label className="font-semibold">Lokasi</label>
                <select
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full mt-1 px-3 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700"
                >
                  <option value="Indoor">Indoor</option>
                  <option value="Outdoor">Outdoor</option>
                </select>
              </div>
            </div>
            <div>
              <label className="font-semibold">URL Gambar</label>
              <input
                type="url"
                required
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                className="w-full mt-1 px-3 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700"
              />
            </div>
            <div>
              <label className="font-semibold">Keterangan Singkat</label>
              <textarea
                rows={2}
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                className="w-full mt-1 px-3 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700"
              />
            </div>
            <button type="submit" className="w-full py-2.5 rounded-xl bg-rose-600 text-white font-semibold">
              Simpan ke Galeri
            </button>
          </form>
        </div>

        <div className="lg:col-span-8 bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-5 space-y-4">
          <h3 className="font-serif text-lg font-bold flex items-center gap-2">
            <ImageIcon className="w-5 h-5 text-rose-600" />
            Koleksi Galeri Tema ({items.length} Foto)
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {items.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-stone-200 dark:border-stone-800 overflow-hidden bg-stone-50/50 dark:bg-stone-950"
              >
                <div className="relative h-36">
                  <Image src={item.imageUrl} alt={item.title} fill className="object-cover" />
                  <button
                    onClick={async () => {
                      await deleteGalleryItemAction(item.id);
                      router.refresh();
                    }}
                    className="absolute top-2 right-2 p-1.5 rounded-lg bg-rose-600/90 text-white hover:bg-rose-700"
                    title="Hapus"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="p-3 text-xs space-y-1">
                  <div className="flex items-center gap-1.5">
                    <span className="px-2 py-0.5 rounded-full bg-rose-100 text-rose-700 text-[10px] font-bold">
                      {item.theme}
                    </span>
                    <span className="text-[10px] text-stone-500 inline-flex items-center gap-0.5">
                      <MapPin className="w-3 h-3" /> {item.location}
                    </span>
                  </div>
                  <div className="font-bold line-clamp-1">{item.title}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
