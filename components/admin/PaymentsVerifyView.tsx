"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { BadgeCheck, CheckCircle2, XCircle, Clock, Plus, X, Eye } from "lucide-react";
import { formatIdr, formatShortDate } from "@/lib/admin-utils";
import { verifyPaymentAction, createPaymentRecordAction } from "@/app/admin/actions";

export interface PaymentQueueRow {
  id: string;
  bookingId: string;
  bookingCode: string;
  clientName: string;
  termName: string;
  amount: number;
  dueDate: string | null;
  proofUrl: string | null;
  status: string;
  rejectionReason: string | null;
  paidAt: string | null;
}

export function PaymentsVerifyView({
  payments,
  bookings,
}: {
  payments: PaymentQueueRow[];
  bookings: { id: string; bookingCode: string; clientName: string }[];
}) {
  const router = useRouter();
  const [filterStatus, setFilterStatus] = useState("PENDING");
  const [rejectModalItem, setRejectModalItem] = useState<PaymentQueueRow | null>(null);
  const [rejectReason, setRejectReason] = useState(
    "Nominal transfer tidak sesuai atau bukti transfer buram"
  );
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [showAdd, setShowAdd] = useState(false);

  const [newBookingId, setNewBookingId] = useState(bookings[0]?.id || "");
  const [newTermName, setNewTermName] = useState("DP 30%");
  const [newAmount, setNewAmount] = useState(25000000);
  const [newDueDate, setNewDueDate] = useState("2026-12-05");

  const filtered =
    filterStatus === "ALL"
      ? payments
      : payments.filter((p) => p.status === filterStatus);

  const handleApprove = async (id: string) => {
    await verifyPaymentAction({ paymentId: id, decision: "APPROVED" });
    router.refresh();
  };

  const handleRejectSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!rejectModalItem) return;
    await verifyPaymentAction({
      paymentId: rejectModalItem.id,
      decision: "REJECTED",
      rejectionReason: rejectReason,
    });
    setRejectModalItem(null);
    router.refresh();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-xl font-bold flex items-center gap-2">
            <BadgeCheck className="w-5 h-5 text-rose-600" />
            Verifikasi Pembayaran Termin
          </h2>
          <p className="text-xs text-stone-500">
            Periksa bukti transfer Booking Fee, DP 30%, Termin 2, hingga Pelunasan klien.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-xl bg-stone-100 dark:bg-stone-800 p-1 text-xs">
            {[
              { key: "PENDING", label: "Menunggu" },
              { key: "APPROVED", label: "Disetujui" },
              { key: "REJECTED", label: "Ditolak" },
              { key: "ALL", label: "Semua" },
            ].map((t) => (
              <button
                key={t.key}
                onClick={() => setFilterStatus(t.key)}
                className={`px-3 py-1.5 rounded-lg font-semibold ${
                  filterStatus === t.key
                    ? "bg-white dark:bg-stone-900 text-stone-900 dark:text-white shadow-xs"
                    : "text-stone-500"
                }`}
              >
                {t.label} (
                {t.key === "ALL"
                  ? payments.length
                  : payments.filter((p) => p.status === t.key).length}
                )
              </button>
            ))}
          </div>
          <button
            onClick={() => setShowAdd(!showAdd)}
            className="px-3.5 py-2 rounded-xl bg-stone-900 dark:bg-white text-white dark:text-stone-900 text-xs font-semibold inline-flex items-center gap-1"
          >
            <Plus className="w-3.5 h-3.5" /> Catat Pembayaran
          </button>
        </div>
      </div>

      {/* Add Payment Form */}
      {showAdd && (
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            await createPaymentRecordAction({
              bookingId: newBookingId,
              termName: newTermName,
              amount: newAmount,
              dueDate: newDueDate,
            });
            setShowAdd(false);
            router.refresh();
          }}
          className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-5 grid grid-cols-1 sm:grid-cols-12 gap-3 text-xs"
        >
          <select
            value={newBookingId}
            onChange={(e) => setNewBookingId(e.target.value)}
            className="sm:col-span-4 px-3 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700"
          >
            {bookings.map((b) => (
              <option key={b.id} value={b.id}>
                #{b.bookingCode} — {b.clientName}
              </option>
            ))}
          </select>
          <select
            value={newTermName}
            onChange={(e) => setNewTermName(e.target.value)}
            className="sm:col-span-2 px-3 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700"
          >
            <option value="Booking Fee">Booking Fee</option>
            <option value="DP 30%">DP 30%</option>
            <option value="Termin 2 (40%)">Termin 2 (40%)</option>
            <option value="Pelunasan (30%)">Pelunasan (30%)</option>
          </select>
          <input
            type="number"
            required
            step={500000}
            value={newAmount}
            onChange={(e) => setNewAmount(Number(e.target.value))}
            className="sm:col-span-2 px-3 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700"
          />
          <input
            type="date"
            value={newDueDate}
            onChange={(e) => setNewDueDate(e.target.value)}
            className="sm:col-span-2 px-3 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700"
          />
          <button type="submit" className="sm:col-span-2 py-2 rounded-xl bg-rose-600 text-white font-semibold">
            Simpan
          </button>
        </form>
      )}

      {/* Queue List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filtered.length === 0 ? (
          <div className="col-span-full bg-white dark:bg-stone-900 rounded-2xl p-10 text-center text-xs text-stone-400 border">
            Tidak ada data pembayaran pada kategori ini.
          </div>
        ) : (
          filtered.map((pay) => (
            <div
              key={pay.id}
              className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-5 flex gap-4 shadow-xs"
            >
              {/* Proof Thumbnail */}
              <div
                onClick={() => pay.proofUrl && setPreviewUrl(pay.proofUrl)}
                className="relative w-24 h-28 rounded-xl overflow-hidden bg-stone-100 dark:bg-stone-800 shrink-0 cursor-pointer border border-stone-200 dark:border-stone-700 flex items-center justify-center group"
              >
                {pay.proofUrl ? (
                  <>
                    <Image src={pay.proofUrl} alt="Bukti transfer" fill className="object-cover" />
                    <div className="absolute inset-0 bg-stone-950/40 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white transition-opacity">
                      <Eye className="w-5 h-5" />
                    </div>
                  </>
                ) : (
                  <span className="text-[10px] text-stone-400 text-center px-2">Belum Upload Bukti</span>
                )}
              </div>

              <div className="flex-1 min-w-0 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold text-rose-600">
                      #{pay.bookingCode}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        pay.status === "APPROVED"
                          ? "bg-emerald-100 text-emerald-700"
                          : pay.status === "REJECTED"
                          ? "bg-rose-100 text-rose-700"
                          : "bg-amber-100 text-amber-800"
                      }`}
                    >
                      {pay.status === "APPROVED"
                        ? "Disetujui"
                        : pay.status === "REJECTED"
                        ? "Ditolak"
                        : "Menunggu Verifikasi"}
                    </span>
                  </div>
                  <h4 className="font-serif text-base font-bold text-stone-900 dark:text-white truncate mt-0.5">
                    {pay.clientName}
                  </h4>
                  <div className="text-xs text-stone-500 mt-1">
                    <strong>{pay.termName}</strong> •{" "}
                    <span className="font-bold text-stone-900 dark:text-white">
                      {formatIdr(pay.amount)}
                    </span>
                  </div>
                  <div className="text-[11px] text-stone-400 mt-0.5 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    Jatuh tempo: {formatShortDate(pay.dueDate)}
                  </div>
                  {pay.rejectionReason && (
                    <div className="mt-2 p-2 rounded-lg bg-rose-50 text-rose-700 text-[11px]">
                      Alasan Penolakan: {pay.rejectionReason}
                    </div>
                  )}
                </div>

                {pay.status === "PENDING" && (
                  <div className="flex items-center gap-2 pt-3 mt-2 border-t border-stone-100 dark:border-stone-800">
                    <button
                      onClick={() => handleApprove(pay.id)}
                      className="flex-1 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold inline-flex items-center justify-center gap-1"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" /> Approve
                    </button>
                    <button
                      onClick={() => setRejectModalItem(pay)}
                      className="flex-1 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-semibold inline-flex items-center justify-center gap-1 border border-rose-200"
                    >
                      <XCircle className="w-3.5 h-3.5" /> Reject
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Reject Reason Modal */}
      {rejectModalItem && (
        <div
          className="fixed inset-0 z-50 bg-stone-950/70 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setRejectModalItem(null)}
        >
          <div
            className="bg-white dark:bg-stone-900 rounded-2xl p-6 max-w-md w-full border border-stone-200 dark:border-stone-800 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="font-serif text-lg font-bold text-rose-600">
              Tolak Bukti Pembayaran
            </h3>
            <p className="text-xs text-stone-500">
              Penolakan untuk {rejectModalItem.termName} ({rejectModalItem.clientName}) akan dikirimkan beserta catatan alasan.
            </p>
            <form onSubmit={handleRejectSubmit} className="space-y-3 text-xs">
              <textarea
                rows={3}
                required
                value={rejectReason}
                onChange={(e) => setRejectReason(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700"
              />
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setRejectModalItem(null)}
                  className="px-4 py-2 rounded-xl border font-semibold"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-rose-600 text-white font-semibold"
                >
                  Konfirmasi Penolakan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Proof Image Lightbox */}
      {previewUrl && (
        <div
          className="fixed inset-0 z-50 bg-stone-950/90 flex items-center justify-center p-4"
          onClick={() => setPreviewUrl(null)}
        >
          <button
            onClick={() => setPreviewUrl(null)}
            className="absolute top-6 right-6 p-2 rounded-full bg-stone-800 text-white"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="relative w-full max-w-xl aspect-[3/4] max-h-[85vh]">
            <Image src={previewUrl} alt="Preview bukti" fill className="object-contain" />
          </div>
        </div>
      )}
    </div>
  );
}
