"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CalendarClock, MapPin, UserCheck, Plus, CheckCircle2, Clock } from "lucide-react";
import { formatDateTimeId } from "@/lib/admin-utils";
import { createScheduleAction, updateScheduleStatusAction } from "@/app/admin/actions";

export interface ScheduleRow {
  id: string;
  bookingId: string;
  bookingCode: string;
  clientName: string;
  type: string;
  scheduledAt: string;
  location: string;
  picName: string;
  status: string;
  notes: string | null;
}

const TYPE_META: Record<string, { label: string; color: string }> = {
  SURVEY: {
    label: "Survei Lokasi",
    color: "bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-950/60 dark:text-purple-300",
  },
  FITTING: {
    label: "Fitting Busana",
    color: "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300",
  },
  TASTING: {
    label: "Food Tasting",
    color: "bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300",
  },
  TECHNICAL_MEETING: {
    label: "Tech Meeting / Loading",
    color: "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/60 dark:text-blue-300",
  },
};

export function SchedulesView({
  schedules,
  bookings,
  staffNames,
}: {
  schedules: ScheduleRow[];
  bookings: { id: string; bookingCode: string; clientName: string }[];
  staffNames: string[];
}) {
  const router = useRouter();
  const [filterType, setFilterType] = useState("ALL");
  const [bookingId, setBookingId] = useState(bookings[0]?.id || "");
  const [type, setType] = useState("SURVEY");
  const [scheduledAt, setScheduledAt] = useState("2026-12-04T10:00");
  const [location, setLocation] = useState("");
  const [picName, setPicName] = useState(staffNames[0] || "Bima Arya");
  const [notes, setNotes] = useState("");
  const [saving, setSaving] = useState(false);

  const filtered =
    filterType === "ALL" ? schedules : schedules.filter((s) => s.type === filterType);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingId || !location) return;
    setSaving(true);
    try {
      await createScheduleAction({
        bookingId,
        type,
        scheduledAt,
        location,
        picName,
        notes,
      });
      setLocation("");
      setNotes("");
      router.refresh();
    } finally {
      setSaving(false);
    }
  };

  const handleStatus = async (id: string, status: string) => {
    await updateScheduleStatusAction(id, status);
    router.refresh();
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Form Tambah Jadwal Pra-Acara (4 cols) */}
        <div className="lg:col-span-4 bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-5 h-fit space-y-4">
          <div>
            <h2 className="font-serif text-lg font-bold flex items-center gap-2">
              <Plus className="w-4 h-4 text-rose-600" />
              Jadwalkan Sesi Baru
            </h2>
            <p className="text-xs text-stone-500">
              Atur slot Survei Gedung, Food Tasting, atau Fitting beserta PIC pendamping.
            </p>
          </div>

          <form onSubmit={handleAdd} className="space-y-3 text-xs">
            <div>
              <label className="font-semibold">Klien / Kode Booking</label>
              <select
                value={bookingId}
                onChange={(e) => setBookingId(e.target.value)}
                className="w-full mt-1 px-3 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700"
              >
                {bookings.map((b) => (
                  <option key={b.id} value={b.id}>
                    #{b.bookingCode} — {b.clientName}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="font-semibold">Jenis Agenda</label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="w-full mt-1 px-3 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700"
              >
                <option value="SURVEY">Survei Lokasi / Venue</option>
                <option value="FITTING">Fitting Busana Pengantin</option>
                <option value="TASTING">Food Tasting Katering</option>
                <option value="TECHNICAL_MEETING">Technical Meeting & Loading</option>
              </select>
            </div>

            <div>
              <label className="font-semibold">Tanggal & Jam</label>
              <input
                type="datetime-local"
                required
                value={scheduledAt}
                onChange={(e) => setScheduledAt(e.target.value)}
                className="w-full mt-1 px-3 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700"
              />
            </div>

            <div>
              <label className="font-semibold">Lokasi Pertemuan</label>
              <input
                type="text"
                required
                placeholder="Misal: Atelier Senopati / Hotel Mulia"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full mt-1 px-3 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700"
              />
            </div>

            <div>
              <label className="font-semibold">Penugasan PIC (Pendamping)</label>
              <select
                value={picName}
                onChange={(e) => setPicName(e.target.value)}
                className="w-full mt-1 px-3 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700"
              >
                {staffNames.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="font-semibold">Catatan Agenda</label>
              <textarea
                rows={2}
                placeholder="Agenda khusus yang perlu disiapkan..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full mt-1 px-3 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700"
              />
            </div>

            <button
              type="submit"
              disabled={saving}
              className="w-full py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-semibold transition-colors"
            >
              {saving ? "Menyimpan..." : "Simpan & Tugaskan PIC"}
            </button>
          </form>
        </div>

        {/* Daftar Jadwal Pra-Acara (8 cols) */}
        <div className="lg:col-span-8 bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-5 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-stone-100 dark:border-stone-800">
            <div>
              <h2 className="font-serif text-lg font-bold flex items-center gap-2">
                <CalendarClock className="w-5 h-5 text-rose-600" />
                Agenda Survei, Food Tasting & Fitting
              </h2>
              <p className="text-xs text-stone-500">
                Total {filtered.length} agenda pra-acara terjadwal
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {["ALL", "SURVEY", "FITTING", "TASTING", "TECHNICAL_MEETING"].map((t) => (
                <button
                  key={t}
                  onClick={() => setFilterType(t)}
                  className={`px-3 py-1 rounded-full text-[11px] font-semibold ${
                    filterType === t
                      ? "bg-stone-900 text-white dark:bg-white dark:text-stone-900"
                      : "bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300"
                  }`}
                >
                  {t === "ALL" ? "Semua" : TYPE_META[t].label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            {filtered.map((item) => {
              const meta = TYPE_META[item.type] || TYPE_META.SURVEY;
              const isDone = item.status === "COMPLETED";
              return (
                <div
                  key={item.id}
                  className="p-4 rounded-2xl border border-stone-200 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-900/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${meta.color}`}>
                        {meta.label}
                      </span>
                      <span className="font-mono text-[11px] font-bold text-stone-500">
                        #{item.bookingCode}
                      </span>
                      <span className="text-xs font-bold text-stone-900 dark:text-white">
                        {item.clientName}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 text-xs text-stone-600 dark:text-stone-300">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-rose-500" />
                        {formatDateTimeId(item.scheduledAt)}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-amber-500" />
                        {item.location}
                      </span>
                      <span className="inline-flex items-center gap-1 font-semibold text-blue-600 dark:text-blue-400">
                        <UserCheck className="w-3.5 h-3.5" />
                        PIC: {item.picName}
                      </span>
                    </div>

                    {item.notes && (
                      <p className="text-[11px] text-stone-500 italic">{item.notes}</p>
                    )}
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {isDone ? (
                      <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-emerald-100 text-emerald-700 text-xs font-bold">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Selesai
                      </span>
                    ) : (
                      <>
                        <button
                          onClick={() => handleStatus(item.id, "COMPLETED")}
                          className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold"
                        >
                          Tandai Selesai
                        </button>
                        <button
                          onClick={() => handleStatus(item.id, "RESCHEDULED")}
                          className="px-3 py-1.5 rounded-xl border border-stone-200 dark:border-stone-700 text-xs font-semibold hover:bg-stone-100"
                        >
                          Reschedule
                        </button>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
