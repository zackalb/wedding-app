"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Briefcase, Plus, Phone, UserPlus, CheckCircle2 } from "lucide-react";
import { formatIdr, formatShortDate, buildWaLink } from "@/lib/admin-utils";
import { createVendorAction, assignVendorAction } from "@/app/admin/actions";

export interface VendorRow {
  id: string;
  name: string;
  role: string;
  phone: string;
  baseRate: number;
  status: string;
  assignments: {
    id: string;
    bookingCode: string;
    clientName: string;
    eventDate: string;
    agreedFee: number;
    commission: number;
    paymentStatus: string;
  }[];
}

export function VendorsView({
  vendors,
  bookings,
}: {
  vendors: VendorRow[];
  bookings: { id: string; bookingCode: string; clientName: string; eventDate: string }[];
}) {
  const router = useRouter();
  const [roleFilter, setRoleFilter] = useState("ALL");

  // Add vendor
  const [name, setName] = useState("");
  const [role, setRole] = useState("MUA");
  const [phone, setPhone] = useState("");
  const [baseRate, setBaseRate] = useState(5000000);

  // Assign vendor
  const [assignVendorId, setAssignVendorId] = useState(vendors[0]?.id || "");
  const [assignBookingId, setAssignBookingId] = useState(bookings[0]?.id || "");
  const [agreedFee, setAgreedFee] = useState(5000000);
  const [commission, setCommission] = useState(500000);

  const roles = ["ALL", "MUA", "Katering", "Fotografer", "MC", "Musik", "Kru Lapangan"];
  const filtered =
    roleFilter === "ALL" ? vendors : vendors.filter((v) => v.role === roleFilter);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-xl font-bold flex items-center gap-2">
            <Briefcase className="w-5 h-5 text-rose-600" />
            Manajemen Kru & Mitra Vendor Eksternal
          </h2>
          <p className="text-xs text-stone-500">
            Kelola tim lapangan, MUA, katering, fotografer, MC, jadwal penugasan, dan kesepakatan tarif/komisi.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {roles.map((r) => (
            <button
              key={r}
              onClick={() => setRoleFilter(r)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold ${
                roleFilter === r
                  ? "bg-rose-600 text-white"
                  : "bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300"
              }`}
            >
              {r === "ALL" ? "Semua" : r}
            </button>
          ))}
        </div>
      </div>

      {/* Forms: Add Vendor & Assign to Event */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            await createVendorAction({ name, role, phone, baseRate });
            setName("");
            setPhone("");
            router.refresh();
          }}
          className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-5 space-y-3 text-xs"
        >
          <h3 className="font-serif text-base font-bold flex items-center gap-2">
            <Plus className="w-4 h-4 text-rose-600" />
            Tambah Kru / Mitra Vendor Baru
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              type="text"
              required
              placeholder="Nama Vendor / Tim"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="px-3 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700"
            />
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="px-3 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700"
            >
              {roles.filter((r) => r !== "ALL").map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
            <input
              type="text"
              required
              placeholder="No. WhatsApp"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="px-3 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700"
            />
            <input
              type="number"
              required
              step={500000}
              placeholder="Tarif Dasar"
              value={baseRate}
              onChange={(e) => setBaseRate(Number(e.target.value))}
              className="px-3 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700"
            />
          </div>
          <button type="submit" className="px-5 py-2 rounded-xl bg-stone-900 dark:bg-white text-white dark:text-stone-900 font-semibold">
            Simpan Vendor
          </button>
        </form>

        <form
          onSubmit={async (e) => {
            e.preventDefault();
            await assignVendorAction({
              vendorId: assignVendorId,
              bookingId: assignBookingId,
              agreedFee,
              commission,
            });
            router.refresh();
          }}
          className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-5 space-y-3 text-xs"
        >
          <h3 className="font-serif text-base font-bold flex items-center gap-2">
            <UserPlus className="w-4 h-4 text-emerald-600" />
            Tugaskan Vendor / Kru ke Acara
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <select
              value={assignVendorId}
              onChange={(e) => setAssignVendorId(e.target.value)}
              className="px-3 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700"
            >
              {vendors.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.name} ({v.role})
                </option>
              ))}
            </select>
            <select
              value={assignBookingId}
              onChange={(e) => setAssignBookingId(e.target.value)}
              className="px-3 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700"
            >
              {bookings.map((b) => (
                <option key={b.id} value={b.id}>
                  #{b.bookingCode} — {b.clientName}
                </option>
              ))}
            </select>
            <div>
              <label className="text-[10px] text-stone-400">Tarif Deal (Rp)</label>
              <input
                type="number"
                required
                step={250000}
                value={agreedFee}
                onChange={(e) => setAgreedFee(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700"
              />
            </div>
            <div>
              <label className="text-[10px] text-stone-400">Komisi WO (Rp)</label>
              <input
                type="number"
                required
                step={100000}
                value={commission}
                onChange={(e) => setCommission(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700"
              />
            </div>
          </div>
          <button type="submit" className="px-5 py-2 rounded-xl bg-rose-600 text-white font-semibold">
            Kunci Penugasan Acara
          </button>
        </form>
      </div>

      {/* Vendors Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((v) => (
          <div
            key={v.id}
            className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-5 space-y-3 shadow-xs"
          >
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-0.5 rounded-full bg-rose-50 text-rose-700 text-[10px] font-bold">
                {v.role}
              </span>
              <span className="text-xs font-bold text-stone-700 dark:text-stone-300">
                Rate: {formatIdr(v.baseRate)}
              </span>
            </div>

            <div>
              <h4 className="font-serif text-base font-bold">{v.name}</h4>
              <a
                href={buildWaLink(v.phone, `Halo tim ${v.name}, koordinasi dari Mahligai Cinta WO:`)}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-emerald-600 hover:underline inline-flex items-center gap-1 mt-0.5"
              >
                <Phone className="w-3 h-3" /> {v.phone}
              </a>
            </div>

            <div className="pt-3 border-t border-stone-100 dark:border-stone-800 space-y-1.5">
              <div className="text-[11px] font-bold text-stone-400">
                Jadwal Penugasan ({v.assignments.length})
              </div>
              {v.assignments.length === 0 ? (
                <div className="text-xs text-stone-400">Belum ada penugasan aktif.</div>
              ) : (
                v.assignments.map((a) => (
                  <div
                    key={a.id}
                    className="p-2 rounded-xl bg-stone-50 dark:bg-stone-800/50 text-[11px] flex items-center justify-between"
                  >
                    <div>
                      <div className="font-semibold">#{a.bookingCode} — {a.clientName.split("&")[0]}</div>
                      <div className="text-stone-400">{formatShortDate(a.eventDate)}</div>
                    </div>
                    <span
                      className={`px-1.5 py-0.5 rounded font-bold inline-flex items-center gap-0.5 ${
                        a.paymentStatus === "PAID"
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-amber-100 text-amber-800"
                      }`}
                    >
                      {a.paymentStatus === "PAID" && <CheckCircle2 className="w-2.5 h-2.5" />}
                      {a.paymentStatus === "PAID" ? "Paid" : "Unpaid"}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
