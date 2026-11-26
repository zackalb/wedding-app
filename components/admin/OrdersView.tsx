"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Search,
  Plus,
  FileText,
  Sparkles,
  History,
  X,
  Phone,
  MapPin,
  Users,
  Calendar,
  ExternalLink,
} from "lucide-react";
import {
  BOOKING_STATUS_META,
  PIPELINE_STATUSES,
  formatIdr,
  formatShortDate,
  formatDateTimeId,
  buildWaLink,
} from "@/lib/admin-utils";
import {
  createBookingAction,
  updateBookingStatusAction,
  addOrderRevisionAction,
} from "@/app/admin/actions";
import type { BookingStatus } from "@/lib/generated/prisma/enums";

export interface OrderRevisionItem {
  id: string;
  itemName: string;
  category: string;
  quantity: number;
  price: number;
  notes: string | null;
  createdAt: string;
}

export interface OrderRow {
  id: string;
  bookingCode: string;
  clientName: string;
  clientPhone: string;
  clientEmail: string | null;
  venueName: string | null;
  guestCount: number;
  eventDate: string;
  status: string;
  totalAmount: number;
  totalPaid: number;
  picStaffName: string | null;
  notes: string | null;
  packageId: string | null;
  packageName: string;
  revisions: OrderRevisionItem[];
}

export interface SimplePackageOption {
  id: string;
  name: string;
  price: number;
  guestCapacity: number;
}

export function OrdersView({
  orders,
  packages,
}: {
  orders: OrderRow[];
  packages: SimplePackageOption[];
}) {
  const router = useRouter();
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [search, setSearch] = useState("");
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // Create booking form state
  const [newClientName, setNewClientName] = useState("");
  const [newPhone, setNewPhone] = useState("");
  const [newVenue, setNewVenue] = useState("");
  const [newDate, setNewDate] = useState("2027-03-14");
  const [newGuests, setNewGuests] = useState(500);
  const [newPackageId, setNewPackageId] = useState(packages[0]?.id || "");
  const [newPic, setNewPic] = useState("Bima Arya");
  const [newNotes, setNewNotes] = useState("");

  // Revision / Add-on form state
  const [revName, setRevName] = useState("");
  const [revCat, setRevCat] = useState("Katering");
  const [revQty, setRevQty] = useState(1);
  const [revPrice, setRevPrice] = useState(1500000);
  const [revNotes, setRevNotes] = useState("");

  const selectedOrder = orders.find((o) => o.id === selectedOrderId) || null;

  const filteredOrders = orders.filter((o) => {
    const matchStatus = statusFilter === "ALL" || o.status === statusFilter;
    const q = search.toLowerCase();
    const matchSearch =
      !q ||
      o.bookingCode.toLowerCase().includes(q) ||
      o.clientName.toLowerCase().includes(q) ||
      (o.venueName || "").toLowerCase().includes(q);
    return matchStatus && matchSearch;
  });

  const handleCreateOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const pkg = packages.find((p) => p.id === newPackageId);
      await createBookingAction({
        clientName: newClientName,
        clientPhone: newPhone,
        venueName: newVenue,
        eventDate: newDate,
        guestCount: newGuests,
        packageId: newPackageId || undefined,
        totalAmount: pkg ? pkg.price : 55000000,
        picStaffName: newPic,
        notes: newNotes,
        status: "LEAD",
      });
      setShowCreateModal(false);
      setNewClientName("");
      setNewPhone("");
      setNewVenue("");
      setNewNotes("");
      router.refresh();
    } finally {
      setSubmitting(false);
    }
  };

  const handleStatusChange = async (orderId: string, newStatus: BookingStatus) => {
    setSubmitting(true);
    try {
      await updateBookingStatusAction(orderId, newStatus);
      router.refresh();
    } finally {
      setSubmitting(false);
    }
  };

  const handleAddRevision = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedOrder || !revName.trim()) return;
    setSubmitting(true);
    try {
      await addOrderRevisionAction({
        bookingId: selectedOrder.id,
        itemName: revName,
        category: revCat,
        quantity: revQty,
        price: revPrice,
        notes: revNotes,
      });
      setRevName("");
      setRevNotes("");
      setRevQty(1);
      router.refresh();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header & Controls */}
      <div className="bg-white dark:bg-stone-900 p-5 rounded-2xl border border-stone-200 dark:border-stone-800 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-serif text-xl font-bold">Manajemen Booking & Order</h2>
            <p className="text-xs text-stone-500">
              Kelola pipeline dari Inquiry/Lead hingga Hari-H serta revisi add-on dadakan.
            </p>
          </div>
          <button
            onClick={() => setShowCreateModal(true)}
            className="px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold inline-flex items-center gap-1.5 shadow-sm transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Buat Pesanan / Lead Baru</span>
          </button>
        </div>

        {/* Status Pipeline Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-stone-100 dark:border-stone-800">
          <button
            onClick={() => setStatusFilter("ALL")}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
              statusFilter === "ALL"
                ? "bg-stone-900 text-white dark:bg-white dark:text-stone-900"
                : "bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300"
            }`}
          >
            Semua ({orders.length})
          </button>
          {PIPELINE_STATUSES.map((st) => {
            const meta = BOOKING_STATUS_META[st];
            const count = orders.filter((o) => o.status === st).length;
            return (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 border transition-all ${
                  statusFilter === st
                    ? "bg-rose-600 text-white border-rose-600"
                    : "bg-white dark:bg-stone-900 text-stone-600 dark:text-stone-300 border-stone-200 dark:border-stone-700 hover:border-rose-300"
                }`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${statusFilter === st ? "bg-white" : meta.dotClass}`} />
                {meta.label} ({count})
              </button>
            );
          })}
        </div>

        {/* Search */}
        <div className="relative max-w-md">
          <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-3" />
          <input
            type="text"
            placeholder="Cari nama pasangan, kode booking, atau venue..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-rose-500/40"
          />
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-stone-50 dark:bg-stone-800/60 border-b border-stone-200 dark:border-stone-800 text-stone-500">
              <tr>
                <th className="p-4 font-semibold">Kode & Klien</th>
                <th className="p-4 font-semibold">Acara & Venue</th>
                <th className="p-4 font-semibold">Paket & PIC</th>
                <th className="p-4 font-semibold">Pipeline Status</th>
                <th className="p-4 font-semibold text-right">Tagihan & Sisa</th>
                <th className="p-4 font-semibold text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 dark:divide-stone-800">
              {filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-stone-400">
                    Tidak ada pesanan yang cocok dengan filter saat ini.
                  </td>
                </tr>
              ) : (
                filteredOrders.map((order) => {
                  const meta = BOOKING_STATUS_META[order.status] || BOOKING_STATUS_META.LEAD;
                  const remaining = Math.max(0, order.totalAmount - order.totalPaid);
                  return (
                    <tr key={order.id} className="hover:bg-stone-50/70 dark:hover:bg-stone-800/40">
                      <td className="p-4">
                        <div className="font-mono font-bold text-rose-600">{order.bookingCode}</div>
                        <div className="font-semibold text-stone-900 dark:text-white mt-0.5">
                          {order.clientName}
                        </div>
                        <div className="text-[11px] text-stone-400">{order.clientPhone}</div>
                      </td>
                      <td className="p-4">
                        <div className="font-semibold text-stone-800 dark:text-stone-200">
                          {formatShortDate(order.eventDate)}
                        </div>
                        <div className="text-[11px] text-stone-500 mt-0.5">
                          {order.venueName || "Venue belum final"} • {order.guestCount} tamu
                        </div>
                      </td>
                      <td className="p-4">
                        <div className="font-medium text-stone-800 dark:text-stone-200">
                          {order.packageName}
                        </div>
                        <div className="text-[11px] text-stone-400 mt-0.5">
                          PIC: {order.picStaffName || "-"}
                          {order.revisions.length > 0 && (
                            <span className="ml-1.5 text-amber-600 font-semibold">
                              • {order.revisions.length} Revisi
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="p-4">
                        <select
                          value={order.status}
                          disabled={submitting}
                          onChange={(e) =>
                            handleStatusChange(order.id, e.target.value as BookingStatus)
                          }
                          className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border cursor-pointer focus:outline-none ${meta.colorClass}`}
                        >
                          {PIPELINE_STATUSES.map((st) => (
                            <option key={st} value={st} className="bg-white text-stone-900">
                              {BOOKING_STATUS_META[st].label}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="p-4 text-right">
                        <div className="font-bold text-stone-900 dark:text-white">
                          {formatIdr(order.totalAmount)}
                        </div>
                        <div className="text-[11px] mt-0.5">
                          {remaining === 0 ? (
                            <span className="text-emerald-600 font-semibold">Lunas</span>
                          ) : (
                            <span className="text-amber-600 font-semibold">
                              Sisa: {formatIdr(remaining)}
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="p-4 text-right space-x-1.5 whitespace-nowrap">
                        <button
                          onClick={() => setSelectedOrderId(order.id)}
                          className="px-3 py-1.5 rounded-xl bg-stone-900 dark:bg-white text-white dark:text-stone-900 text-[11px] font-semibold hover:bg-rose-600 transition-colors"
                        >
                          Detail & Revisi
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detail Order + Revisi Add-on Modal */}
      {selectedOrder && (
        <div
          className="fixed inset-0 z-50 bg-stone-950/70 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedOrderId(null)}
        >
          <div
            className="bg-white dark:bg-stone-900 rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto border border-stone-200 dark:border-stone-800 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="sticky top-0 bg-white/95 dark:bg-stone-900/95 backdrop-blur-md px-6 py-4 border-b border-stone-100 dark:border-stone-800 flex items-center justify-between z-10">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold text-rose-600">
                    #{selectedOrder.bookingCode}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                      (BOOKING_STATUS_META[selectedOrder.status] || BOOKING_STATUS_META.LEAD).colorClass
                    }`}
                  >
                    {(BOOKING_STATUS_META[selectedOrder.status] || BOOKING_STATUS_META.LEAD).label}
                  </span>
                </div>
                <h3 className="font-serif text-xl font-bold text-stone-900 dark:text-white mt-0.5">
                  {selectedOrder.clientName}
                </h3>
              </div>
              <button
                onClick={() => setSelectedOrderId(null)}
                className="p-2 rounded-full hover:bg-stone-100 dark:hover:bg-stone-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Info Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-2xl bg-stone-50 dark:bg-stone-800/50 border border-stone-100 dark:border-stone-800 text-xs">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-stone-600 dark:text-stone-300">
                    <Calendar className="w-4 h-4 text-rose-500" />
                    <span>Tanggal: <strong>{formatShortDate(selectedOrder.eventDate)}</strong></span>
                  </div>
                  <div className="flex items-center gap-2 text-stone-600 dark:text-stone-300">
                    <MapPin className="w-4 h-4 text-rose-500" />
                    <span>Venue: <strong>{selectedOrder.venueName || "-"}</strong></span>
                  </div>
                  <div className="flex items-center gap-2 text-stone-600 dark:text-stone-300">
                    <Users className="w-4 h-4 text-rose-500" />
                    <span>Kapasitas: <strong>{selectedOrder.guestCount} Tamu</strong></span>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-stone-600 dark:text-stone-300">
                    <Phone className="w-4 h-4 text-emerald-500" />
                    <a
                      href={buildWaLink(
                        selectedOrder.clientPhone,
                        `Halo Kak ${selectedOrder.clientName}, update untuk pesanan #${selectedOrder.bookingCode}:`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-emerald-600 font-semibold hover:underline inline-flex items-center gap-1"
                    >
                      {selectedOrder.clientPhone} <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                  <div>
                    <span className="text-stone-400">Total Tagihan Terkini:</span>{" "}
                    <strong className="text-sm text-stone-900 dark:text-white">
                      {formatIdr(selectedOrder.totalAmount)}
                    </strong>
                  </div>
                  <div>
                    <span className="text-stone-400">Terbayar / Sisa:</span>{" "}
                    <strong className="text-emerald-600">{formatIdr(selectedOrder.totalPaid)}</strong>{" "}
                    /{" "}
                    <strong className="text-rose-600">
                      {formatIdr(Math.max(0, selectedOrder.totalAmount - selectedOrder.totalPaid))}
                    </strong>
                  </div>
                </div>
              </div>

              {/* Manajemen Revisi & Add-On Dadakan */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="font-serif text-base font-bold flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-amber-500" />
                    Manajemen Revisi & Add-On Dadakan
                  </h4>
                  <span className="text-[11px] text-stone-500">
                    Otomatis memperbarui sisa tagihan klien
                  </span>
                </div>

                <form
                  onSubmit={handleAddRevision}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-3 p-4 rounded-2xl bg-amber-50/40 dark:bg-amber-950/20 border border-amber-200/70 dark:border-amber-900/40"
                >
                  <div className="sm:col-span-5">
                    <label className="text-[11px] font-semibold text-stone-600 dark:text-stone-300">
                      Nama Item / Revisi
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Misal: Tambah 100 porsi zuppa soup / ganti kain"
                      value={revName}
                      onChange={(e) => setRevName(e.target.value)}
                      className="w-full mt-1 px-3 py-2 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 text-xs"
                    />
                  </div>
                  <div className="sm:col-span-3">
                    <label className="text-[11px] font-semibold text-stone-600 dark:text-stone-300">
                      Kategori
                    </label>
                    <select
                      value={revCat}
                      onChange={(e) => setRevCat(e.target.value)}
                      className="w-full mt-1 px-3 py-2 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 text-xs"
                    >
                      <option value="Katering">Katering / Gubukan</option>
                      <option value="Lighting">Lighting & Efek</option>
                      <option value="Dekorasi">Kain / Dekorasi</option>
                      <option value="Entertainment">Musik / MC</option>
                      <option value="Lainnya">Lainnya</option>
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label className="text-[11px] font-semibold text-stone-600 dark:text-stone-300">
                      Qty
                    </label>
                    <input
                      type="number"
                      min={1}
                      required
                      value={revQty}
                      onChange={(e) => setRevQty(Number(e.target.value))}
                      className="w-full mt-1 px-3 py-2 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 text-xs"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="text-[11px] font-semibold text-stone-600 dark:text-stone-300">
                      Harga Satuan
                    </label>
                    <input
                      type="number"
                      min={0}
                      step={50000}
                      required
                      value={revPrice}
                      onChange={(e) => setRevPrice(Number(e.target.value))}
                      className="w-full mt-1 px-3 py-2 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 text-xs"
                    />
                  </div>
                  <div className="sm:col-span-9">
                    <input
                      type="text"
                      placeholder="Catatan detail perubahan (opsional)"
                      value={revNotes}
                      onChange={(e) => setRevNotes(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 text-xs"
                    />
                  </div>
                  <div className="sm:col-span-3">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold transition-colors"
                    >
                      {submitting ? "Menyimpan..." : "+ Tambah ke Tagihan"}
                    </button>
                  </div>
                </form>

                {/* Riwayat Perubahan */}
                <div className="space-y-2">
                  <div className="text-xs font-bold text-stone-500 flex items-center gap-1.5">
                    <History className="w-3.5 h-3.5" />
                    Riwayat Perubahan & Add-On ({selectedOrder.revisions.length})
                  </div>
                  {selectedOrder.revisions.length === 0 ? (
                    <div className="text-xs text-stone-400 p-4 rounded-xl border border-dashed border-stone-200 dark:border-stone-800 text-center">
                      Belum ada revisi tambahan untuk pesanan ini.
                    </div>
                  ) : (
                    <div className="divide-y divide-stone-100 dark:divide-stone-800 border border-stone-200 dark:border-stone-800 rounded-2xl overflow-hidden">
                      {selectedOrder.revisions.map((rev) => (
                        <div key={rev.id} className="p-3 bg-white dark:bg-stone-900 flex items-center justify-between gap-3 text-xs">
                          <div>
                            <div className="font-semibold text-stone-900 dark:text-white">
                              {rev.itemName} ({rev.quantity}x)
                            </div>
                            <div className="text-[11px] text-stone-500">
                              {rev.category} • {formatDateTimeId(rev.createdAt)}
                              {rev.notes ? ` — ${rev.notes}` : ""}
                            </div>
                          </div>
                          <div className="font-bold text-amber-600 whitespace-nowrap">
                            +{formatIdr(rev.price * rev.quantity)}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Footer Shortcuts */}
              <div className="pt-4 border-t border-stone-100 dark:border-stone-800 flex flex-wrap justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  <Link
                    href={`/admin/proyek?booking=${selectedOrder.id}`}
                    className="px-4 py-2 rounded-xl bg-stone-900 dark:bg-white text-white dark:text-stone-900 text-xs font-semibold"
                  >
                    Buka Workspace Hari-H
                  </Link>
                  <Link
                    href={`/admin/tagihan?booking=${selectedOrder.id}`}
                    className="px-4 py-2 rounded-xl bg-stone-100 dark:bg-stone-800 text-stone-800 dark:text-stone-200 text-xs font-semibold inline-flex items-center gap-1.5"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    Cetak Invoice / MoU
                  </Link>
                </div>
                <button
                  onClick={() => setSelectedOrderId(null)}
                  className="px-4 py-2 rounded-xl border border-stone-200 dark:border-stone-700 text-xs font-semibold"
                >
                  Tutup
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Create New Booking Modal */}
      {showCreateModal && (
        <div
          className="fixed inset-0 z-50 bg-stone-950/70 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setShowCreateModal(false)}
        >
          <div
            className="bg-white dark:bg-stone-900 rounded-3xl max-w-lg w-full p-6 border border-stone-200 dark:border-stone-800 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-lg font-bold">Tambah Pesanan / Lead Baru</h3>
              <button onClick={() => setShowCreateModal(false)} className="p-1.5 rounded-full hover:bg-stone-100">
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleCreateOrder} className="space-y-3 text-xs">
              <div>
                <label className="font-semibold">Nama Pasangan Pengantin</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Bagas & Laras"
                  value={newClientName}
                  onChange={(e) => setNewClientName(e.target.value)}
                  className="w-full mt-1 px-3 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold">No. WhatsApp Klien</label>
                  <input
                    type="text"
                    required
                    placeholder="+62812..."
                    value={newPhone}
                    onChange={(e) => setNewPhone(e.target.value)}
                    className="w-full mt-1 px-3 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700"
                  />
                </div>
                <div>
                  <label className="font-semibold">Rencana Tanggal Acara</label>
                  <input
                    type="date"
                    required
                    value={newDate}
                    onChange={(e) => setNewDate(e.target.value)}
                    className="w-full mt-1 px-3 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold">Paket Pilihan</label>
                  <select
                    value={newPackageId}
                    onChange={(e) => setNewPackageId(e.target.value)}
                    className="w-full mt-1 px-3 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700"
                  >
                    {packages.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name} ({formatIdr(p.price)})
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="font-semibold">Estimasi Tamu</label>
                  <input
                    type="number"
                    min={50}
                    step={50}
                    value={newGuests}
                    onChange={(e) => setNewGuests(Number(e.target.value))}
                    className="w-full mt-1 px-3 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold">Venue / Gedung</label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: Balai Kartini"
                    value={newVenue}
                    onChange={(e) => setNewVenue(e.target.value)}
                    className="w-full mt-1 px-3 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700"
                  />
                </div>
                <div>
                  <label className="font-semibold">PIC Planner</label>
                  <input
                    type="text"
                    value={newPic}
                    onChange={(e) => setNewPic(e.target.value)}
                    className="w-full mt-1 px-3 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700"
                  />
                </div>
              </div>
              <div>
                <label className="font-semibold">Catatan Awal</label>
                <textarea
                  rows={2}
                  value={newNotes}
                  onChange={(e) => setNewNotes(e.target.value)}
                  className="w-full mt-1 px-3 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2 rounded-xl border border-stone-200 font-semibold"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-5 py-2 rounded-xl bg-rose-600 text-white font-semibold"
                >
                  {submitting ? "Menyimpan..." : "Simpan Pesanan"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
