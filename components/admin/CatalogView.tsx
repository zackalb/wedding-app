"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Package, Plus, Trash2, Edit3, Sparkles, X, Check } from "lucide-react";
import { formatIdr } from "@/lib/admin-utils";
import {
  savePackageAction,
  deletePackageAction,
  saveAddOnAction,
  deleteAddOnAction,
} from "@/app/admin/actions";

export interface AdminPackageRow {
  id: string;
  name: string;
  theme: string;
  price: number;
  guestCapacity: number;
  coverImage: string;
  description: string;
  facilities: string[];
}

export interface AdminAddOnRow {
  id: string;
  name: string;
  category: string;
  price: number;
  unit: string;
}

export function CatalogView({
  packages,
  addOns,
}: {
  packages: AdminPackageRow[];
  addOns: AdminAddOnRow[];
}) {
  const router = useRouter();
  const [tab, setTab] = useState<"packages" | "addons">("packages");
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | undefined>(undefined);

  // Package Form
  const [name, setName] = useState("");
  const [theme, setTheme] = useState("Modern");
  const [price, setPrice] = useState(85000000);
  const [guestCapacity, setGuestCapacity] = useState(500);
  const [coverImage, setCoverImage] = useState(
    "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80"
  );
  const [description, setDescription] = useState("");
  const [facilitiesText, setFacilitiesText] = useState(
    "Dekorasi Pelaminan 12m\nMakeup & Busana Pengantin\nKatering 500 Porsi\nDokumentasi 4K"
  );

  // AddOn Form
  const [addonName, setAddonName] = useState("");
  const [addonCategory, setAddonCategory] = useState("Catering");
  const [addonPrice, setAddonPrice] = useState(3500000);
  const [addonUnit, setAddonUnit] = useState("paket");
  const [cateringExtraRate, setCateringExtraRate] = useState(150000);

  const openCreateModal = () => {
    setEditingId(undefined);
    setName("");
    setTheme("Modern");
    setPrice(85000000);
    setGuestCapacity(500);
    setDescription("");
    setFacilitiesText(
      "Dekorasi Pelaminan 12m\nMakeup & Busana Pengantin\nKatering 500 Porsi\nDokumentasi 4K"
    );
    setShowModal(true);
  };

  const openEditModal = (pkg: AdminPackageRow) => {
    setEditingId(pkg.id);
    setName(pkg.name);
    setTheme(pkg.theme);
    setPrice(pkg.price);
    setGuestCapacity(pkg.guestCapacity);
    setCoverImage(pkg.coverImage);
    setDescription(pkg.description);
    setFacilitiesText(pkg.facilities.join("\n"));
    setShowModal(true);
  };

  const handleSavePackage = async (e: React.FormEvent) => {
    e.preventDefault();
    await savePackageAction({
      id: editingId,
      name,
      theme,
      price,
      guestCapacity,
      coverImage,
      description,
      facilities: facilitiesText
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
    });
    setShowModal(false);
    router.refresh();
  };

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-xl font-bold flex items-center gap-2">
            <Package className="w-5 h-5 text-rose-600" />
            Manajemen Paket & Custom Item Builder
          </h2>
          <p className="text-xs text-stone-500">
            Data di sini otomatis tersinkron ke Katalog & Kalkulator Budget Landing Page.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="inline-flex rounded-xl bg-stone-100 dark:bg-stone-800 p-1 text-xs">
            <button
              onClick={() => setTab("packages")}
              className={`px-3.5 py-1.5 rounded-lg font-semibold ${
                tab === "packages"
                  ? "bg-white dark:bg-stone-900 text-stone-900 dark:text-white shadow-xs"
                  : "text-stone-500"
              }`}
            >
              Paket All-In ({packages.length})
            </button>
            <button
              onClick={() => setTab("addons")}
              className={`px-3.5 py-1.5 rounded-lg font-semibold ${
                tab === "addons"
                  ? "bg-white dark:bg-stone-900 text-stone-900 dark:text-white shadow-xs"
                  : "text-stone-500"
              }`}
            >
              Item Custom & Add-On ({addOns.length})
            </button>
          </div>
          {tab === "packages" && (
            <button
              onClick={openCreateModal}
              className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold inline-flex items-center gap-1"
            >
              <Plus className="w-4 h-4" /> Tambah Paket
            </button>
          )}
        </div>
      </div>

      {tab === "packages" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 overflow-hidden flex flex-col justify-between shadow-xs"
            >
              <div>
                <div className="relative h-44 bg-stone-100">
                  <Image src={pkg.coverImage} alt={pkg.name} fill className="object-cover" />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-bold bg-white/90 text-rose-700 uppercase">
                    Tema {pkg.theme}
                  </span>
                </div>
                <div className="p-5 space-y-2">
                  <h3 className="font-serif text-base font-bold">{pkg.name}</h3>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-rose-600">{formatIdr(pkg.price)}</span>
                    <span className="text-stone-500">Kapasitas {pkg.guestCapacity} Tamu</span>
                  </div>
                  <p className="text-xs text-stone-500 line-clamp-2">{pkg.description}</p>
                  <div className="pt-2 space-y-1">
                    {pkg.facilities.slice(0, 3).map((f, i) => (
                      <div key={i} className="text-[11px] text-stone-600 dark:text-stone-300 flex items-center gap-1.5">
                        <Check className="w-3 h-3 text-emerald-500 shrink-0" />
                        <span className="truncate">{f}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="px-5 py-3 border-t border-stone-100 dark:border-stone-800 flex justify-end gap-2">
                <button
                  onClick={() => openEditModal(pkg)}
                  className="px-3 py-1.5 rounded-xl bg-stone-100 dark:bg-stone-800 text-xs font-semibold inline-flex items-center gap-1 hover:bg-amber-50"
                >
                  <Edit3 className="w-3.5 h-3.5" /> Edit
                </button>
                <button
                  onClick={async () => {
                    await deletePackageAction(pkg.id);
                    router.refresh();
                  }}
                  className="px-3 py-1.5 rounded-xl bg-rose-50 text-rose-600 text-xs font-semibold inline-flex items-center gap-1 hover:bg-rose-100"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Hapus
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-4 space-y-4">
            <div className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-5 space-y-3 text-xs">
              <h3 className="font-serif text-base font-bold flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-500" />
                Aturan Kalkulasi Porsi Katering
              </h3>
              <p className="text-stone-500">
                Tarif otomatis per 1 tamu tambahan saat klien menggeser slider tamu melebihi kapasitas paket dasar.
              </p>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  step={10000}
                  value={cateringExtraRate}
                  onChange={(e) => setCateringExtraRate(Number(e.target.value))}
                  className="flex-1 px-3 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 font-bold"
                />
                <span className="text-stone-500">/ tamu</span>
              </div>
            </div>

            <div className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-5 space-y-3 text-xs">
              <h3 className="font-serif text-base font-bold">Tambah Item Custom Builder</h3>
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  await saveAddOnAction({
                    name: addonName,
                    category: addonCategory,
                    price: addonPrice,
                    unit: addonUnit,
                  });
                  setAddonName("");
                  router.refresh();
                }}
                className="space-y-3"
              >
                <input
                  type="text"
                  required
                  placeholder="Nama Add-On (mis. Live Saxophone)"
                  value={addonName}
                  onChange={(e) => setAddonName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700"
                />
                <div className="grid grid-cols-2 gap-2">
                  <select
                    value={addonCategory}
                    onChange={(e) => setAddonCategory(e.target.value)}
                    className="px-3 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700"
                  >
                    <option value="Catering">Catering</option>
                    <option value="Entertainment">Entertainment</option>
                    <option value="Dokumentasi">Dokumentasi</option>
                    <option value="Dekorasi">Dekorasi</option>
                  </select>
                  <input
                    type="text"
                    required
                    placeholder="Satuan (paket/porsi)"
                    value={addonUnit}
                    onChange={(e) => setAddonUnit(e.target.value)}
                    className="px-3 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700"
                  />
                </div>
                <input
                  type="number"
                  required
                  step={100000}
                  value={addonPrice}
                  onChange={(e) => setAddonPrice(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700"
                />
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-rose-600 text-white font-semibold"
                >
                  + Simpan Add-On
                </button>
              </form>
            </div>
          </div>

          <div className="lg:col-span-8 bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 overflow-hidden">
            <table className="w-full text-left text-xs">
              <thead className="bg-stone-50 dark:bg-stone-800/60 border-b border-stone-200 dark:border-stone-800 text-stone-500">
                <tr>
                  <th className="p-4">Nama Item Add-On</th>
                  <th className="p-4">Kategori</th>
                  <th className="p-4">Satuan</th>
                  <th className="p-4 text-right">Harga</th>
                  <th className="p-4 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 dark:divide-stone-800">
                {addOns.map((a) => (
                  <tr key={a.id}>
                    <td className="p-4 font-semibold">{a.name}</td>
                    <td className="p-4">
                      <span className="px-2 py-0.5 rounded-full bg-stone-100 dark:bg-stone-800 text-[11px] font-medium">
                        {a.category}
                      </span>
                    </td>
                    <td className="p-4 text-stone-500">{a.unit}</td>
                    <td className="p-4 text-right font-bold text-rose-600">{formatIdr(a.price)}</td>
                    <td className="p-4 text-right">
                      <button
                        onClick={async () => {
                          await deleteAddOnAction(a.id);
                          router.refresh();
                        }}
                        className="p-1.5 rounded-lg text-stone-400 hover:text-rose-600"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Modal Form Paket */}
      {showModal && (
        <div
          className="fixed inset-0 z-50 bg-stone-950/70 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setShowModal(false)}
        >
          <div
            className="bg-white dark:bg-stone-900 rounded-3xl max-w-lg w-full p-6 border border-stone-200 dark:border-stone-800 space-y-4 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-lg font-bold">
                {editingId ? "Edit Paket Pernikahan" : "Tambah Paket Baru"}
              </h3>
              <button onClick={() => setShowModal(false)} className="p-1.5 rounded-full hover:bg-stone-100">
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleSavePackage} className="space-y-3 text-xs">
              <div>
                <label className="font-semibold">Nama Paket</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full mt-1 px-3 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700"
                />
              </div>
              <div className="grid grid-cols-3 gap-2">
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
                  <label className="font-semibold">Harga Dasar (Rp)</label>
                  <input
                    type="number"
                    required
                    step={500000}
                    value={price}
                    onChange={(e) => setPrice(Number(e.target.value))}
                    className="w-full mt-1 px-3 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700"
                  />
                </div>
                <div>
                  <label className="font-semibold">Kapasitas Tamu</label>
                  <input
                    type="number"
                    required
                    step={50}
                    value={guestCapacity}
                    onChange={(e) => setGuestCapacity(Number(e.target.value))}
                    className="w-full mt-1 px-3 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700"
                  />
                </div>
              </div>
              <div>
                <label className="font-semibold">URL Foto Cover</label>
                <input
                  type="url"
                  required
                  value={coverImage}
                  onChange={(e) => setCoverImage(e.target.value)}
                  className="w-full mt-1 px-3 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700"
                />
              </div>
              <div>
                <label className="font-semibold">Deskripsi</label>
                <textarea
                  rows={2}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full mt-1 px-3 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700"
                />
              </div>
              <div>
                <label className="font-semibold">Fasilitas Inti (1 baris per poin)</label>
                <textarea
                  rows={4}
                  required
                  value={facilitiesText}
                  onChange={(e) => setFacilitiesText(e.target.value)}
                  className="w-full mt-1 px-3 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 rounded-xl border">
                  Batal
                </button>
                <button type="submit" className="px-5 py-2 rounded-xl bg-rose-600 text-white font-semibold">
                  Simpan Paket
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
