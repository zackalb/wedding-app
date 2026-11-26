"use client";

import { useState } from "react";
import Link from "next/link";
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, Filter, Lock, Plus } from "lucide-react";

export interface CalendarEventItem {
  id: string;
  date: string;
  title: string;
  location: string;
  pic: string;
  category: "WEDDING_DAY" | "LOADING" | "SURVEY" | "FITTING" | "BLOCKED";
  bookingId?: string;
}

const CAT_STYLES: Record<
  CalendarEventItem["category"],
  { label: string; badge: string; dot: string }
> = {
  WEDDING_DAY: {
    label: "Hari-H Acara",
    badge: "bg-rose-100 text-rose-800 border-rose-200 dark:bg-rose-950/70 dark:text-rose-300 dark:border-rose-800",
    dot: "bg-rose-500",
  },
  LOADING: {
    label: "Loading Dekorasi",
    badge: "bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-950/70 dark:text-blue-300 dark:border-blue-800",
    dot: "bg-blue-500",
  },
  SURVEY: {
    label: "Survei Lokasi",
    badge: "bg-purple-100 text-purple-800 border-purple-200 dark:bg-purple-950/70 dark:text-purple-300 dark:border-purple-800",
    dot: "bg-purple-500",
  },
  FITTING: {
    label: "Fitting & Food Tasting",
    badge: "bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-950/70 dark:text-emerald-300 dark:border-emerald-800",
    dot: "bg-emerald-500",
  },
  BLOCKED: {
    label: "Tanggal Terkunci / Libur",
    badge: "bg-stone-200 text-stone-700 border-stone-300 dark:bg-stone-800 dark:text-stone-300",
    dot: "bg-stone-500",
  },
};

export function CalendarView({ events }: { events: CalendarEventItem[] }) {
  const [year, setYear] = useState(2026);
  const [month, setMonth] = useState(10); // 0-indexed: 10 = November
  const [filterCat, setFilterCat] = useState<string>("ALL");
  const [selectedEvent, setSelectedEvent] = useState<CalendarEventItem | null>(null);

  const monthNames = [
    "Januari", "Februari", "Maret", "April", "Mei", "Juni",
    "Juli", "Agustus", "September", "Oktober", "November", "Desember",
  ];

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells = [
    ...Array.from({ length: firstDay }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  const filteredEvents =
    filterCat === "ALL" ? events : events.filter((e) => e.category === filterCat);

  const prevMonth = () => {
    if (month === 0) {
      setMonth(11);
      setYear((y) => y - 1);
    } else {
      setMonth((m) => m - 1);
    }
  };

  const nextMonth = () => {
    if (month === 11) {
      setMonth(0);
      setYear((y) => y + 1);
    } else {
      setMonth((m) => m + 1);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white dark:bg-stone-900 p-5 rounded-2xl border border-stone-200 dark:border-stone-800">
        <div>
          <h2 className="font-serif text-xl font-bold flex items-center gap-2">
            <CalendarIcon className="w-5 h-5 text-rose-600" />
            Kalender Operasional & Cek Bentrok Tanggal
          </h2>
          <p className="text-xs text-stone-500 mt-0.5">
            Pantau Hari-H, loading dekorasi, survei venue, dan fitting dalam satu kalender.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/admin/jadwal"
            className="px-3.5 py-2 rounded-xl bg-stone-900 dark:bg-white text-white dark:text-stone-900 text-xs font-semibold inline-flex items-center gap-1.5"
          >
            <Plus className="w-3.5 h-3.5" />
            Tambah Jadwal Pra-Acara
          </Link>
        </div>
      </div>

      {/* Filter & Navigation Bar */}
      <div className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={prevMonth}
              className="p-2 rounded-xl border border-stone-200 dark:border-stone-700 hover:bg-stone-100 dark:hover:bg-stone-800"
              aria-label="Bulan sebelumnya"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <h3 className="font-serif text-lg font-bold min-w-[160px] text-center">
              {monthNames[month]} {year}
            </h3>
            <button
              onClick={nextMonth}
              className="p-2 rounded-xl border border-stone-200 dark:border-stone-700 hover:bg-stone-100 dark:hover:bg-stone-800"
              aria-label="Bulan berikutnya"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <Filter className="w-3.5 h-3.5 text-stone-400 mr-1" />
            <button
              onClick={() => setFilterCat("ALL")}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold ${
                filterCat === "ALL"
                  ? "bg-stone-900 text-white dark:bg-white dark:text-stone-900"
                  : "bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300"
              }`}
            >
              Semua
            </button>
            {(Object.keys(CAT_STYLES) as CalendarEventItem["category"][]).map((cat) => (
              <button
                key={cat}
                onClick={() => setFilterCat(cat)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 ${
                  filterCat === cat
                    ? "bg-rose-600 text-white"
                    : "bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300"
                }`}
              >
                <span className={`w-2 h-2 rounded-full ${CAT_STYLES[cat].dot}`} />
                {CAT_STYLES[cat].label}
              </button>
            ))}
          </div>
        </div>

        {/* Monthly Grid */}
        <div className="grid grid-cols-7 gap-2 text-center text-xs font-bold text-stone-400 pt-2">
          {["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"].map((d) => (
            <div key={d}>{d}</div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-2">
          {cells.map((day, idx) => {
            if (!day) {
              return <div key={`empty-${idx}`} className="min-h-[110px] rounded-2xl bg-stone-50/40 dark:bg-stone-950/30" />;
            }
            const iso = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
            const dayEvents = filteredEvents.filter((e) => e.date === iso);

            return (
              <div
                key={iso}
                className="min-h-[110px] p-2 rounded-2xl border border-stone-100 dark:border-stone-800 bg-stone-50/40 dark:bg-stone-900/50 text-left flex flex-col gap-1"
              >
                <div className="text-xs font-bold text-stone-600 dark:text-stone-300">{day}</div>
                <div className="space-y-1 overflow-y-auto">
                  {dayEvents.map((ev) => (
                    <button
                      key={ev.id}
                      onClick={() => setSelectedEvent(ev)}
                      className={`w-full text-left px-2 py-1 rounded-lg text-[10px] font-semibold border truncate block transition-transform hover:scale-[1.02] ${CAT_STYLES[ev.category].badge}`}
                    >
                      {ev.category === "BLOCKED" && <Lock className="w-2.5 h-2.5 inline mr-1" />}
                      {ev.title}
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Selected Event Inspector Modal */}
      {selectedEvent && (
        <div
          className="fixed inset-0 z-50 bg-stone-950/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedEvent(null)}
        >
          <div
            className="bg-white dark:bg-stone-900 rounded-2xl p-6 max-w-md w-full border border-stone-200 dark:border-stone-800 space-y-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <span
                className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${CAT_STYLES[selectedEvent.category].badge}`}
              >
                {CAT_STYLES[selectedEvent.category].label}
              </span>
              <span className="text-xs font-mono text-stone-400">{selectedEvent.date}</span>
            </div>
            <h4 className="font-serif text-lg font-bold text-stone-900 dark:text-white">
              {selectedEvent.title}
            </h4>
            <div className="text-xs space-y-1.5 text-stone-600 dark:text-stone-300">
              <div>
                <span className="font-semibold">Lokasi / Venue:</span> {selectedEvent.location}
              </div>
              <div>
                <span className="font-semibold">PIC / Keterangan:</span> {selectedEvent.pic}
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-3 border-t border-stone-100 dark:border-stone-800">
              {selectedEvent.bookingId && (
                <Link
                  href={`/admin/proyek?booking=${selectedEvent.bookingId}`}
                  className="px-4 py-2 rounded-xl bg-rose-600 text-white text-xs font-semibold"
                >
                  Buka Workspace Acara
                </Link>
              )}
              <button
                onClick={() => setSelectedEvent(null)}
                className="px-4 py-2 rounded-xl bg-stone-100 dark:bg-stone-800 text-xs font-semibold"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
