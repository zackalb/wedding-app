"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Boxes, ShieldAlert, CheckCircle2, Plus, CalendarCheck } from "lucide-react";
import { formatShortDate } from "@/lib/admin-utils";
import {
  createPropertyAction,
  updatePropertyConditionAction,
  allocatePropertyAction,
} from "@/app/admin/actions";

export interface PropertyRow {
  id: string;
  code: string;
  name: string;
  category: string;
  totalStock: number;
  condition: string;
  allocations: {
    id: string;
    bookingCode: string;
    clientName: string;
    eventDate: string;
    quantity: number;
    status: string;
  }[];
}

export function InventoryView({
  properties,
  bookings,
}: {
  properties: PropertyRow[];
  bookings: { id: string; bookingCode: string; clientName: string; eventDate: string }[];
}) {
  const router = useRouter();
  const [selectedDateFilter, setSelectedDateFilter] = useState(
    bookings[0]?.eventDate.split("T")[0] || "2026-12-01"
  );

  // Allocation Form
  const [allocPropId, setAllocPropId] = useState(properties[0]?.id || "");
  const [allocBookingId, setAllocBookingId] = useState(bookings[0]?.id || "");
  const [allocQty, setAllocQty] = useState(1);
  const [allocFeedback, setAllocFeedback] = useState<{
    type: "error" | "success";
    message: string;
  } | null>(null);

  // Add Property Form
  const [showAdd, setShowAdd] = useState(false);
  const [code, setCode] = useState("PROP-NEW-01");
  const [name, setName] = useState("");
  const [category, setCategory] = useState("Pelaminan");
  const [totalStock, setTotalStock] = useState(2);

  const handleAllocate = async (e: React.FormEvent) => {
    e.preventDefault();
    setAllocFeedback(null);
    const res = await allocatePropertyAction({
      propertyId: allocPropId,
      bookingId: allocBookingId,
      quantity: allocQty,
    });
    if (!res.ok) {
      setAllocFeedback({
        type: "error",
        message: res.error || "Terjadi bentrok alokasi stok!",
      });
    } else {
      setAllocFeedback({
        type: "success",
        message: "Alokasi properti berhasil dikunci tanpa bentrok!",
      });
      router.refresh();
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-xl font-bold flex items-center gap-2">
            <Boxes className="w-5 h-5 text-rose-600" />
            Inventaris Properti Dekorasi (Anti-Bentrok)
          </h2>
          <p className="text-xs text-stone-500">
            Validasi alokasi stok fisik per tanggal acara untuk mencegah pemakaian ganda di dua gedung berbeda.
          </p>
        </div>

        <button
          onClick={() => setShowAdd(!showAdd)}
          className="px-4 py-2 rounded-xl bg-stone-900 dark:bg-white text-white dark:text-stone-900 text-xs font-semibold inline-flex items-center gap-1.5"
        >
          <Plus className="w-4 h-4" /> Tambah Properti Baru
        </button>
      </div>

      {/* Add Property Drawer */}
      {showAdd && (
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            await createPropertyAction({
              code,
              name,
              category,
              totalStock,
              condition: "BAIK",
            });
            setName("");
            setShowAdd(false);
            router.refresh();
          }}
          className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-5 grid grid-cols-1 sm:grid-cols-12 gap-3 text-xs"
        >
          <input
            type="text"
            required
            placeholder="Kode (PROP-01)"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="sm:col-span-2 px-3 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700"
          />
          <input
            type="text"
            required
            placeholder="Nama Properti (Kursi / Backdrop / Lampu)"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="sm:col-span-4 px-3 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700"
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="sm:col-span-2 px-3 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700"
          >
            <option value="Pelaminan">Pelaminan</option>
            <option value="Backdrop">Backdrop</option>
            <option value="Lighting">Lighting</option>
            <option value="Bunga/Aisle">Bunga / Aisle</option>
            <option value="Perlengkapan">Perlengkapan</option>
          </select>
          <input
            type="number"
            min={1}
            required
            value={totalStock}
            onChange={(e) => setTotalStock(Number(e.target.value))}
            className="sm:col-span-2 px-3 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700"
          />
          <button
            type="submit"
            className="sm:col-span-2 py-2 rounded-xl bg-rose-600 text-white font-semibold"
          >
            Simpan
          </button>
        </form>
      )}

      {/* Alokasi Properti Anti-Bentrok Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-4 bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-5 space-y-4 h-fit">
          <div>
            <h3 className="font-serif text-base font-bold flex items-center gap-2">
              <CalendarCheck className="w-4 h-4 text-emerald-600" />
              Alokasikan Barang ke Acara
            </h3>
            <p className="text-xs text-stone-500">
              Sistem otomatis menolak jika stok habis pada tanggal acara tersebut atau barang sedang diperbaiki.
            </p>
          </div>

          <form onSubmit={handleAllocate} className="space-y-3 text-xs">
            <div>
              <label className="font-semibold">Pilih Properti Fisik</label>
              <select
                value={allocPropId}
                onChange={(e) => setAllocPropId(e.target.value)}
                className="w-full mt-1 px-3 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700"
              >
                {properties.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} (Total: {p.totalStock} • {p.condition})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="font-semibold">Pesanan / Tanggal Acara</label>
              <select
                value={allocBookingId}
                onChange={(e) => setAllocBookingId(e.target.value)}
                className="w-full mt-1 px-3 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700"
              >
                {bookings.map((b) => (
                  <option key={b.id} value={b.id}>
                    #{b.bookingCode} — {b.clientName} ({formatShortDate(b.eventDate)})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="font-semibold">Jumlah Unit Dialokasikan</label>
              <input
                type="number"
                min={1}
                required
                value={allocQty}
                onChange={(e) => setAllocQty(Number(e.target.value))}
                className="w-full mt-1 px-3 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700"
              />
            </div>

            {allocFeedback && (
              <div
                className={`p-3 rounded-xl border text-xs flex items-start gap-2 ${
                  allocFeedback.type === "error"
                    ? "bg-rose-50 text-rose-700 border-rose-200"
                    : "bg-emerald-50 text-emerald-700 border-emerald-200"
                }`}
              >
                {allocFeedback.type === "error" ? (
                  <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
                ) : (
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                )}
                <span>{allocFeedback.message}</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-semibold"
            >
              Validasi & Kunci Alokasi
            </button>
          </form>
        </div>

        {/* Table Inventaris & Cek Tanggal */}
        <div className="lg:col-span-8 bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-5 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-stone-100 dark:border-stone-800">
            <h3 className="font-serif text-base font-bold">
              Stok Tersedia Per Tanggal Acara
            </h3>
            <div className="flex items-center gap-2 text-xs">
              <span className="text-stone-500 font-medium">Simulasi Cek Tanggal:</span>
              <input
                type="date"
                value={selectedDateFilter}
                onChange={(e) => setSelectedDateFilter(e.target.value)}
                className="px-3 py-1.5 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 font-semibold"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-stone-50 dark:bg-stone-800/60 border-b border-stone-200 dark:border-stone-800 text-stone-500">
                <tr>
                  <th className="p-3.5">Barang Fisik</th>
                  <th className="p-3.5">Total Stok</th>
                  <th className="p-3.5">Terpakai Tgl Ini</th>
                  <th className="p-3.5">Tersisa</th>
                  <th className="p-3.5">Kondisi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 dark:divide-stone-800">
                {properties.map((p) => {
                  const usedOnDate = p.allocations
                    .filter(
                      (a) =>
                        a.status === "BOOKED" &&
                        a.eventDate.split("T")[0] === selectedDateFilter
                    )
                    .reduce((sum, a) => sum + a.quantity, 0);
                  const remaining = Math.max(0, p.totalStock - usedOnDate);

                  return (
                    <tr key={p.id}>
                      <td className="p-3.5">
                        <div className="font-mono text-[10px] text-stone-400">{p.code}</div>
                        <div className="font-bold text-stone-900 dark:text-white">{p.name}</div>
                        <div className="text-[11px] text-stone-500">{p.category}</div>
                        {p.allocations.length > 0 && (
                          <div className="mt-1 flex flex-wrap gap-1">
                            {p.allocations.map((al) => (
                              <span
                                key={al.id}
                                className="px-1.5 py-0.5 rounded bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 text-[10px]"
                              >
                                {al.quantity}x @ {formatShortDate(al.eventDate)} (#{al.bookingCode})
                              </span>
                            ))}
                          </div>
                        )}
                      </td>
                      <td className="p-3.5 font-semibold">{p.totalStock} Unit</td>
                      <td className="p-3.5 text-amber-600 font-semibold">{usedOnDate} Unit</td>
                      <td className="p-3.5">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                            remaining > 0 && p.condition === "BAIK"
                              ? "bg-emerald-100 text-emerald-700"
                              : "bg-rose-100 text-rose-700"
                          }`}
                        >
                          {p.condition !== "BAIK" ? "0 (Non-Aktif)" : `${remaining} Unit`}
                        </span>
                      </td>
                      <td className="p-3.5">
                        <select
                          value={p.condition}
                          onChange={async (e) => {
                            await updatePropertyConditionAction(p.id, e.target.value);
                            router.refresh();
                          }}
                          className={`px-2.5 py-1 rounded-xl text-[11px] font-bold border ${
                            p.condition === "BAIK"
                              ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                              : p.condition === "PERBAIKAN"
                              ? "bg-amber-50 text-amber-700 border-amber-200"
                              : "bg-rose-50 text-rose-700 border-rose-200"
                          }`}
                        >
                          <option value="BAIK">BAIK</option>
                          <option value="PERBAIKAN">PERBAIKAN</option>
                          <option value="RUSAK">RUSAK</option>
                        </select>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
