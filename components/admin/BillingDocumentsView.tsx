"use client";

import { useState } from "react";
import { Receipt, Printer, FileText, FileSignature, Truck } from "lucide-react";
import { formatIdr, formatShortDate } from "@/lib/admin-utils";
import { siteConfig } from "@/config/site";

export interface BillingBookingData {
  id: string;
  bookingCode: string;
  clientName: string;
  clientPhone: string;
  venueName: string;
  guestCount: number;
  eventDate: string;
  packageName: string;
  packagePrice: number;
  totalAmount: number;
  totalPaid: number;
  revisions: { itemName: string; quantity: number; price: number }[];
  payments: { id: string; termName: string; amount: number; status: string; verifiedAt: string | null }[];
  allocations: { propertyCode: string; propertyName: string; quantity: number }[];
}

type DocType = "INVOICE" | "KWITANSI" | "MOU" | "SURAT_JALAN";

export function BillingDocumentsView({
  bookings,
  initialBookingId,
}: {
  bookings: BillingBookingData[];
  initialBookingId?: string;
}) {
  const [selectedId, setSelectedId] = useState(
    initialBookingId && bookings.some((b) => b.id === initialBookingId)
      ? initialBookingId
      : bookings[0]?.id || ""
  );
  const [docType, setDocType] = useState<DocType>("INVOICE");

  const selected = bookings.find((b) => b.id === selectedId) || bookings[0];

  const handlePrint = () => {
    window.print();
  };

  if (!selected) {
    return (
      <div className="bg-white rounded-2xl p-8 text-center text-stone-500 border">
        Belum ada data tagihan klien.
      </div>
    );
  }

  const remaining = Math.max(0, selected.totalAmount - selected.totalPaid);
  const latestApprovedPayment = selected.payments.find((p) => p.status === "APPROVED");

  return (
    <div className="space-y-6">
      {/* Control Header (Hidden saat Print/Save PDF) */}
      <div className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-5 space-y-4 print:hidden">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h2 className="font-serif text-xl font-bold flex items-center gap-2">
              <Receipt className="w-5 h-5 text-rose-600" />
              Tagihan Termin & Generator Dokumen PDF Otomatis
            </h2>
            <p className="text-xs text-stone-500">
              Cetak Invoice, Kwitansi per Termin, Surat Kontrak Kerja (MoU), atau Surat Jalan Properti dalam satu klik.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <select
              value={selected.id}
              onChange={(e) => setSelectedId(e.target.value)}
              className="px-3.5 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-xs font-semibold"
            >
              {bookings.map((b) => (
                <option key={b.id} value={b.id}>
                  #{b.bookingCode} — {b.clientName}
                </option>
              ))}
            </select>

            <button
              onClick={handlePrint}
              className="px-5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold inline-flex items-center gap-2 shadow-sm"
            >
              <Printer className="w-4 h-4" />
              Cetak / Simpan PDF
            </button>
          </div>
        </div>

        {/* 4 Document Type Selector Tabs */}
        <div className="flex flex-wrap gap-2 pt-2 border-t border-stone-100 dark:border-stone-800">
          {[
            { id: "INVOICE" as const, label: "1. Invoice Resmi", icon: FileText },
            { id: "KWITANSI" as const, label: "2. Kwitansi Termin", icon: Receipt },
            { id: "MOU" as const, label: "3. Kontrak Kerja (MoU)", icon: FileSignature },
            { id: "SURAT_JALAN" as const, label: "4. Surat Jalan Properti", icon: Truck },
          ].map((d) => {
            const Icon = d.icon;
            return (
              <button
                key={d.id}
                onClick={() => setDocType(d.id)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-2 border transition-all ${
                  docType === d.id
                    ? "bg-stone-900 text-white border-stone-900 dark:bg-white dark:text-stone-900"
                    : "bg-stone-50 dark:bg-stone-800 text-stone-700 dark:text-stone-300 border-stone-200 dark:border-stone-700"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{d.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Printable A4 Document Canvas */}
      <div className="bg-white text-stone-900 rounded-2xl border border-stone-200 shadow-lg max-w-4xl mx-auto p-8 sm:p-12 print:shadow-none print:border-none print:p-0 print:max-w-none">
        {/* Formal Letterhead */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b-2 border-stone-900">
          <div>
            <h1 className="font-serif text-2xl font-extrabold tracking-tight text-stone-900">
              {siteConfig.name}
            </h1>
            <p className="text-xs text-stone-500 mt-1">{siteConfig.contact.address}</p>
            <p className="text-xs text-stone-500">
              Telp/WA: {siteConfig.contact.phone} • Email: {siteConfig.contact.email}
            </p>
          </div>
          <div className="sm:text-right">
            <div className="inline-block px-3 py-1 rounded-md bg-stone-900 text-white text-xs font-bold uppercase tracking-widest">
              {docType === "INVOICE" && "INVOICE TAGIHAN"}
              {docType === "KWITANSI" && "KWITANSI PEMBAYARAN"}
              {docType === "MOU" && "SURAT PERJANJIAN (MoU)"}
              {docType === "SURAT_JALAN" && "SURAT JALAN PROPERTI"}
            </div>
            <div className="text-xs font-mono font-bold text-stone-700 mt-2">
              No. Dokumen: {docType.slice(0, 3)}-{selected.bookingCode}
            </div>
            <div className="text-xs text-stone-500">
              Tanggal Acara: {formatShortDate(selected.eventDate)}
            </div>
          </div>
        </div>

        {/* Document Body per Type */}
        <div className="py-6 space-y-6 text-xs leading-relaxed">
          {/* Client Block */}
          <div className="grid grid-cols-2 gap-4 bg-stone-50 p-4 rounded-xl border border-stone-200">
            <div>
              <div className="text-[10px] font-bold uppercase text-stone-400">Kepada Klien</div>
              <div className="font-bold text-sm text-stone-900 mt-0.5">{selected.clientName}</div>
              <div className="text-stone-600">{selected.clientPhone}</div>
            </div>
            <div>
              <div className="text-[10px] font-bold uppercase text-stone-400">Detail Venue & Paket</div>
              <div className="font-bold text-stone-900 mt-0.5">{selected.venueName}</div>
              <div className="text-stone-600">
                {selected.packageName} ({selected.guestCount} Tamu)
              </div>
            </div>
          </div>

          {docType === "INVOICE" && (
            <>
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b-2 border-stone-200 text-stone-500">
                    <th className="py-2.5">Deskripsi Layanan / Item</th>
                    <th className="py-2.5 text-center">Qty</th>
                    <th className="py-2.5 text-right">Subtotal</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  <tr>
                    <td className="py-3 font-semibold">{selected.packageName}</td>
                    <td className="py-3 text-center">1 Paket</td>
                    <td className="py-3 text-right font-semibold">
                      {formatIdr(selected.packagePrice)}
                    </td>
                  </tr>
                  {selected.revisions.map((r, i) => (
                    <tr key={i}>
                      <td className="py-3">Tambahan / Revisi: {r.itemName}</td>
                      <td className="py-3 text-center">{r.quantity}x</td>
                      <td className="py-3 text-right font-semibold">
                        {formatIdr(r.price * r.quantity)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="border-t-2 border-stone-900 pt-4 space-y-1.5 text-right">
                <div className="text-stone-600">
                  Total Tagihan Keseluruhan:{" "}
                  <strong className="text-stone-900 text-sm">{formatIdr(selected.totalAmount)}</strong>
                </div>
                <div className="text-emerald-700">
                  Total Telah Dibayarkan:{" "}
                  <strong>-{formatIdr(selected.totalPaid)}</strong>
                </div>
                <div className="text-base font-extrabold text-rose-700 pt-1">
                  Sisa Tagihan Belum Lunas: {formatIdr(remaining)}
                </div>
              </div>

              <div className="p-4 rounded-xl bg-stone-50 border border-stone-200">
                <div className="font-bold text-stone-800 mb-1">Instruksi Transfer Rekening Resmi:</div>
                <div>Bank BCA: 5400-8899-123 a.n. PT Mahligai Cinta Atelier</div>
                <div>Bank Mandiri: 127-00-0987654-3 a.n. PT Mahligai Cinta Atelier</div>
              </div>
            </>
          )}

          {docType === "KWITANSI" && (
            <div className="p-6 rounded-2xl border-2 border-dashed border-stone-300 space-y-4">
              <div className="flex justify-between">
                <span>Telah Terima Dari:</span>
                <strong className="text-sm">{selected.clientName}</strong>
              </div>
              <div className="flex justify-between">
                <span>Untuk Pembayaran:</span>
                <strong>
                  {latestApprovedPayment?.termName || "Termin Pembayaran"} (#{selected.bookingCode})
                </strong>
              </div>
              <div className="flex justify-between items-center py-3 border-y border-stone-200">
                <span className="font-bold">Sejumlah Uang:</span>
                <span className="px-4 py-1.5 rounded-lg bg-emerald-50 border border-emerald-200 font-serif text-xl font-extrabold text-emerald-800">
                  {formatIdr(latestApprovedPayment?.amount || selected.totalPaid)}
                </span>
              </div>
              <div className="text-[11px] text-stone-500">
                Status: <strong>LUNAS / TERVERIFIKASI</strong> pada{" "}
                {formatShortDate(latestApprovedPayment?.verifiedAt || new Date().toISOString())}.
              </div>
            </div>
          )}

          {docType === "MOU" && (
            <div className="space-y-3 text-justify">
              <p>
                Pada hari ini telah disepakati Perjanjian Kerja Sama Penyelenggaraan Acara Pernikahan antara{" "}
                <strong>{siteConfig.name}</strong> (Pihak Pertama) dan{" "}
                <strong>{selected.clientName}</strong> (Pihak Kedua) dengan rincian sebagai berikut:
              </p>
              <div className="space-y-2 pl-4">
                <p>
                  <strong>Pasal 1 (Lingkup Pekerjaan):</strong> Pihak Pertama berkewajiban menyediakan paket{" "}
                  {selected.packageName} beserta seluruh kru koordinator pada tanggal{" "}
                  {formatShortDate(selected.eventDate)} bertempat di {selected.venueName}.
                </p>
                <p>
                  <strong>Pasal 2 (Nilai Kontrak & Skema Termin):</strong> Nilai total kontrak saat ini adalah{" "}
                  <strong>{formatIdr(selected.totalAmount)}</strong>. Skema pembayaran terdiri dari DP 30%
                  untuk penguncian tanggal, Termin 2 (40%) pada H-60, dan Pelunasan (30%) selambatnya H-7 acara.
                </p>
                <p>
                  <strong>Pasal 3 (Reschedule & Force Majeure):</strong> Perubahan tanggal dapat dilakukan
                  maksimal H-60 tanpa penalti dengan mengikuti ketersediaan slot kalender Pihak Pertama.
                </p>
              </div>
            </div>
          )}

          {docType === "SURAT_JALAN" && (
            <div className="space-y-4">
              <p>
                Harap diserahkan & dipersiapkan oleh Tim Logistik/Loading Dekorasi barang-barang fisik berikut
                untuk keperluan acara <strong>{selected.clientName}</strong> di{" "}
                <strong>{selected.venueName}</strong>:
              </p>
              <table className="w-full text-left border border-stone-200">
                <thead className="bg-stone-100">
                  <tr>
                    <th className="p-2.5 border-b">Kode Barang</th>
                    <th className="p-2.5 border-b">Nama Properti Dekorasi</th>
                    <th className="p-2.5 border-b text-center">Jumlah</th>
                    <th className="p-2.5 border-b text-center">Cek Loading</th>
                    <th className="p-2.5 border-b text-center">Cek Kembali</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200">
                  {selected.allocations.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="p-4 text-center text-stone-400">
                        Belum ada properti fisik yang dialokasikan pada menu Inventaris Properti.
                      </td>
                    </tr>
                  ) : (
                    selected.allocations.map((al, i) => (
                      <tr key={i}>
                        <td className="p-2.5 font-mono">{al.propertyCode}</td>
                        <td className="p-2.5 font-semibold">{al.propertyName}</td>
                        <td className="p-2.5 text-center font-bold">{al.quantity} Unit</td>
                        <td className="p-2.5 text-center">[ &nbsp; ]</td>
                        <td className="p-2.5 text-center">[ &nbsp; ]</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}

          {/* Signatures */}
          <div className="grid grid-cols-2 gap-8 pt-10 text-center">
            <div>
              <div className="font-semibold">Pihak Penyelenggara ({siteConfig.name})</div>
              <div className="h-16" />
              <div className="font-bold underline">Siti Rahmawati, S.E.</div>
              <div className="text-[10px] text-stone-400">Direktur Operasional</div>
            </div>
            <div>
              <div className="font-semibold">
                {docType === "SURAT_JALAN" ? "Koordinator Kru Lapangan" : "Pihak Klien / Pemesan"}
              </div>
              <div className="h-16" />
              <div className="font-bold underline">
                {docType === "SURAT_JALAN" ? "Tim Logistik" : selected.clientName}
              </div>
              <div className="text-[10px] text-stone-400">Tanda Tangan & Nama Terang</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
