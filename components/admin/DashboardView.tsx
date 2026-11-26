"use client";

import { useState } from "react";
import Link from "next/link";
import {
  TrendingUp,
  Wallet,
  CalendarHeart,
  ClockAlert,
  AlertTriangle,
  MessageCircle,
  ArrowUpRight,
  CheckSquare,
  Calendar as CalendarIcon,
  BarChart3,
  PieChart,
} from "lucide-react";
import { formatIdr, formatShortDate, buildWaLink, BOOKING_STATUS_META } from "@/lib/admin-utils";

export interface DashboardCalendarEvent {
  id: string;
  date: string; // YYYY-MM-DD
  title: string;
  subtitle: string;
  category: "WEDDING_DAY" | "LOADING" | "SURVEY" | "FITTING";
  bookingId?: string;
}

export interface OverdueAlertItem {
  paymentId: string;
  bookingCode: string;
  clientName: string;
  clientPhone: string;
  termName: string;
  amount: number;
  dueDate: string;
  daysOverdue: number;
}

export interface UpcomingIncompleteAlert {
  bookingId: string;
  bookingCode: string;
  clientName: string;
  eventDate: string;
  venueName: string;
  completedCount: number;
  totalCount: number;
  daysLeft: number;
}

export interface DashboardProps {
  kpis: {
    monthlyRevenue: number;
    totalReceivables: number;
    activeEventsThisMonth: number;
    pendingVerificationCount: number;
  };
  calendarEvents: DashboardCalendarEvent[];
  overdueAlerts: OverdueAlertItem[];
  upcomingIncompleteAlerts: UpcomingIncompleteAlert[];
  analytics: {
    monthlyTrend: { month: string; revenue: number }[];
    surveyToDealRatio: number;
    totalLeads: number;
    dealCount: number;
    themePopularity: { theme: string; count: number; percentage: number }[];
  };
  recentOrders: {
    id: string;
    bookingCode: string;
    clientName: string;
    eventDate: string;
    status: string;
    totalAmount: number;
    totalPaid: number;
    packageName: string;
  }[];
}

const EVENT_COLORS: Record<
  DashboardCalendarEvent["category"],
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
    label: "Fitting & Tasting",
    badge: "bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-950/70 dark:text-emerald-300 dark:border-emerald-800",
    dot: "bg-emerald-500",
  },
};

export function DashboardView({
  kpis,
  calendarEvents,
  overdueAlerts,
  upcomingIncompleteAlerts,
  analytics,
  recentOrders,
}: DashboardProps) {
  const [calView, setCalView] = useState<"month" | "week">("month");
  const [remindedIds, setRemindedIds] = useState<string[]>([]);

  const maxTrendRevenue = Math.max(
    ...analytics.monthlyTrend.map((m) => m.revenue),
    1
  );

  // Build calendar grid for November/December 2026 around active events
  const baseDate = new Date("2026-11-26T00:00:00");
  const currentYear = baseDate.getFullYear();
  const currentMonth = baseDate.getMonth(); // 10 (Nov)
  const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

  const monthCells: (number | null)[] = [
    ...Array.from({ length: firstDayOfMonth }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  // Next 7 days for weekly view
  const weekDays = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(baseDate);
    d.setDate(baseDate.getDate() + i);
    return {
      iso: d.toISOString().split("T")[0],
      dayName: new Intl.DateTimeFormat("id-ID", { weekday: "short" }).format(d),
      dateLabel: new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "short" }).format(d),
    };
  });

  const handleReminderClick = (item: OverdueAlertItem) => {
    setRemindedIds((prev) => [...prev, item.paymentId]);
    const text = `Halo Kak ${item.clientName}, kami dari tim Mahligai Cinta mengingatkan jatuh tempo pembayaran ${item.termName} sebesar ${formatIdr(item.amount)} (Kode Booking: #${item.bookingCode}). Mohon konfirmasi jika sudah melakukan transfer ya Kak. Terima kasih!`;
    window.open(buildWaLink(item.clientPhone, text), "_blank", "noopener,noreferrer");
  };

  return (
    <div className="space-y-6">
      {/* 1. KPI Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-stone-900 rounded-2xl p-5 border border-stone-200 dark:border-stone-800 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-stone-500">Omzet Bulan Berjalan</span>
            <div className="w-9 h-9 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 flex items-center justify-center">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 font-serif text-2xl font-bold text-stone-900 dark:text-white">
            {formatIdr(kpis.monthlyRevenue)}
          </div>
          <div className="mt-1.5 text-[11px] text-emerald-600 font-medium">
            Pembayaran terverifikasi bulan ini
          </div>
        </div>

        <div className="bg-white dark:bg-stone-900 rounded-2xl p-5 border border-stone-200 dark:border-stone-800 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-stone-500">Piutang / Termin Tertunda</span>
            <div className="w-9 h-9 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 flex items-center justify-center">
              <Wallet className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 font-serif text-2xl font-bold text-stone-900 dark:text-white">
            {formatIdr(kpis.totalReceivables)}
          </div>
          <div className="mt-1.5 text-[11px] text-amber-600 font-medium">
            Sisa tagihan seluruh proyek aktif
          </div>
        </div>

        <div className="bg-white dark:bg-stone-900 rounded-2xl p-5 border border-stone-200 dark:border-stone-800 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-stone-500">Acara Aktif Bulan Ini</span>
            <div className="w-9 h-9 rounded-xl bg-rose-50 dark:bg-rose-950/60 text-rose-600 flex items-center justify-center">
              <CalendarHeart className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 font-serif text-2xl font-bold text-stone-900 dark:text-white">
            {kpis.activeEventsThisMonth} Acara
          </div>
          <div className="mt-1.5 text-[11px] text-stone-500 font-medium">
            Persiapan, Hari-H & Selesai periode ini
          </div>
        </div>

        <div className="bg-white dark:bg-stone-900 rounded-2xl p-5 border border-stone-200 dark:border-stone-800 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-stone-500">Menunggu Verifikasi</span>
            <div className="w-9 h-9 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 flex items-center justify-center">
              <ClockAlert className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 font-serif text-2xl font-bold text-stone-900 dark:text-white">
            {kpis.pendingVerificationCount} Antrean
          </div>
          <Link
            href="/admin/verifikasi-bayar"
            className="mt-1.5 text-[11px] text-blue-600 hover:underline font-medium inline-flex items-center gap-1"
          >
            Buka Antrean Pembayaran & Pesanan <ArrowUpRight className="w-3 h-3" />
          </Link>
        </div>
      </div>

      {/* 2. Alert Jatuh Tempo & Event Terdekat + Kalender Operasional Terpadu */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        {/* Kalender Operasional (7 cols) */}
        <div className="xl:col-span-7 bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-5 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-stone-100 dark:border-stone-800">
            <div>
              <h2 className="font-serif text-lg font-bold flex items-center gap-2">
                <CalendarIcon className="w-4 h-4 text-rose-600" />
                Kalender Operasional Terpadu
              </h2>
              <p className="text-xs text-stone-500">
                November 2026 — Kode warna aktivitas tim WO & venue
              </p>
            </div>

            <div className="flex items-center gap-2">
              <div className="inline-flex rounded-xl bg-stone-100 dark:bg-stone-800 p-1 text-xs">
                <button
                  onClick={() => setCalView("month")}
                  className={`px-3 py-1 rounded-lg font-semibold transition-colors ${
                    calView === "month"
                      ? "bg-white dark:bg-stone-900 text-stone-900 dark:text-white shadow-xs"
                      : "text-stone-500"
                  }`}
                >
                  Bulanan
                </button>
                <button
                  onClick={() => setCalView("week")}
                  className={`px-3 py-1 rounded-lg font-semibold transition-colors ${
                    calView === "week"
                      ? "bg-white dark:bg-stone-900 text-stone-900 dark:text-white shadow-xs"
                      : "text-stone-500"
                  }`}
                >
                  Mingguan
                </button>
              </div>
              <Link
                href="/admin/kalender"
                className="text-xs font-semibold text-rose-600 hover:underline px-2"
              >
                Layar Penuh →
              </Link>
            </div>
          </div>

          {/* Color Legend */}
          <div className="flex flex-wrap gap-3 py-3 border-b border-stone-100 dark:border-stone-800 text-[11px]">
            {(Object.keys(EVENT_COLORS) as DashboardCalendarEvent["category"][]).map((cat) => (
              <span key={cat} className="inline-flex items-center gap-1.5 font-medium text-stone-600 dark:text-stone-300">
                <span className={`w-2.5 h-2.5 rounded-full ${EVENT_COLORS[cat].dot}`} />
                {EVENT_COLORS[cat].label}
              </span>
            ))}
          </div>

          {calView === "month" ? (
            <div className="mt-4">
              <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-bold text-stone-400 pb-2">
                {["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"].map((d) => (
                  <div key={d}>{d}</div>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-1.5">
                {monthCells.map((day, idx) => {
                  if (!day) {
                    return <div key={`empty-${idx}`} className="h-20 rounded-xl bg-stone-50/40 dark:bg-stone-950/30" />;
                  }
                  const iso = `2026-11-${String(day).padStart(2, "0")}`;
                  const dayEvents = calendarEvents.filter((e) => e.date === iso);
                  const isToday = day === 26;

                  return (
                    <div
                      key={iso}
                      className={`min-h-[82px] p-1.5 rounded-xl border text-left transition-colors ${
                        isToday
                          ? "border-rose-400 bg-rose-50/40 dark:bg-rose-950/20"
                          : "border-stone-100 dark:border-stone-800 bg-stone-50/50 dark:bg-stone-900/60"
                      }`}
                    >
                      <div
                        className={`text-[11px] font-bold mb-1 ${
                          isToday ? "text-rose-600" : "text-stone-500"
                        }`}
                      >
                        {day}
                      </div>
                      <div className="space-y-1">
                        {dayEvents.slice(0, 2).map((ev) => (
                          <div
                            key={ev.id}
                            className={`px-1.5 py-0.5 rounded text-[9px] font-semibold border truncate ${EVENT_COLORS[ev.category].badge}`}
                            title={`${ev.title} (${ev.subtitle})`}
                          >
                            {ev.title}
                          </div>
                        ))}
                        {dayEvents.length > 2 && (
                          <div className="text-[9px] text-stone-400 font-medium pl-1">
                            +{dayEvents.length - 2} lainnya
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="mt-4 space-y-2.5">
              {weekDays.map((w) => {
                const dayEvents = calendarEvents.filter((e) => e.date === w.iso);
                return (
                  <div
                    key={w.iso}
                    className="flex flex-col sm:flex-row sm:items-center gap-3 p-3 rounded-xl border border-stone-100 dark:border-stone-800 bg-stone-50/60 dark:bg-stone-900/50"
                  >
                    <div className="w-28 shrink-0">
                      <div className="text-xs font-bold text-stone-900 dark:text-white">
                        {w.dayName}, {w.dateLabel}
                      </div>
                    </div>
                    <div className="flex-1 flex flex-wrap gap-2">
                      {dayEvents.length === 0 ? (
                        <span className="text-xs text-stone-400">Tidak ada jadwal terikat</span>
                      ) : (
                        dayEvents.map((ev) => (
                          <span
                            key={ev.id}
                            className={`px-2.5 py-1 rounded-lg text-xs font-semibold border ${EVENT_COLORS[ev.category].badge}`}
                          >
                            {ev.title} — {ev.subtitle}
                          </span>
                        ))
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Alert Jatuh Tempo & Event Terdekat (5 cols) */}
        <div className="xl:col-span-5 space-y-5">
          {/* Alert Termin Jatuh Tempo */}
          <div className="bg-white dark:bg-stone-900 rounded-2xl border border-rose-200/70 dark:border-rose-900/50 p-5 shadow-xs">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-rose-100 dark:bg-rose-950 text-rose-600 flex items-center justify-center">
                  <AlertTriangle className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-serif text-base font-bold text-stone-900 dark:text-white">
                    Alert Jatuh Tempo Termin
                  </h3>
                  <p className="text-[11px] text-stone-500">
                    Klien melewati batas bayar H-30 / H-7
                  </p>
                </div>
              </div>
              <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-rose-100 text-rose-700">
                {overdueAlerts.length} Klien
              </span>
            </div>

            <div className="space-y-3">
              {overdueAlerts.length === 0 ? (
                <div className="text-xs text-stone-400 py-4 text-center">
                  Semua pembayaran termin klien tepat waktu.
                </div>
              ) : (
                overdueAlerts.map((alert) => {
                  const reminded = remindedIds.includes(alert.paymentId);
                  return (
                    <div
                      key={alert.paymentId}
                      className="p-3.5 rounded-xl bg-rose-50/50 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-stone-900 dark:text-white truncate">
                            {alert.clientName}
                          </span>
                          <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-rose-600 text-white">
                            Lewat {alert.daysOverdue}h
                          </span>
                        </div>
                        <div className="text-[11px] text-stone-600 dark:text-stone-400 mt-0.5">
                          {alert.termName} • {formatIdr(alert.amount)} (Jatuh tempo {formatShortDate(alert.dueDate)})
                        </div>
                      </div>
                      <button
                        onClick={() => handleReminderClick(alert)}
                        className={`shrink-0 px-3 py-1.5 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 transition-colors ${
                          reminded
                            ? "bg-emerald-100 text-emerald-700 border border-emerald-200"
                            : "bg-emerald-600 hover:bg-emerald-700 text-white"
                        }`}
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>{reminded ? "Terkirim" : "Kirim Pengingat"}</span>
                      </button>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Alert Acara H-7 Checklist Belum 100% */}
          <div className="bg-white dark:bg-stone-900 rounded-2xl border border-amber-200/70 dark:border-amber-900/50 p-5 shadow-xs">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-amber-100 dark:bg-amber-950 text-amber-600 flex items-center justify-center">
                  <CheckSquare className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-serif text-base font-bold text-stone-900 dark:text-white">
                    Event 7 Hari ke Depan (Belum 100%)
                  </h3>
                  <p className="text-[11px] text-stone-500">
                    Checklist persiapan perlu segera diselesaikan
                  </p>
                </div>
              </div>
              <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-amber-100 text-amber-800">
                {upcomingIncompleteAlerts.length} Acara
              </span>
            </div>

            <div className="space-y-3">
              {upcomingIncompleteAlerts.length === 0 ? (
                <div className="text-xs text-stone-400 py-4 text-center">
                  Seluruh checklist acara dalam 7 hari ke depan sudah 100% siap.
                </div>
              ) : (
                upcomingIncompleteAlerts.map((ev) => {
                  const pct = ev.totalCount
                    ? Math.round((ev.completedCount / ev.totalCount) * 100)
                    : 0;
                  return (
                    <div
                      key={ev.bookingId}
                      className="p-3.5 rounded-xl bg-amber-50/50 dark:bg-amber-950/20 border border-amber-100 dark:border-amber-900/40 space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-stone-900 dark:text-white truncate">
                            {ev.clientName}
                          </div>
                          <div className="text-[11px] text-stone-500 truncate">
                            {ev.venueName} • H-{ev.daysLeft} ({formatShortDate(ev.eventDate)})
                          </div>
                        </div>
                        <Link
                          href={`/admin/proyek?booking=${ev.bookingId}`}
                          className="shrink-0 px-2.5 py-1 rounded-lg bg-stone-900 dark:bg-white text-white dark:text-stone-900 text-[11px] font-semibold hover:bg-rose-600"
                        >
                          Buka Workspace
                        </Link>
                      </div>
                      <div className="space-y-1">
                        <div className="flex justify-between text-[10px] font-semibold text-amber-800 dark:text-amber-300">
                          <span>Progres Checklist</span>
                          <span>
                            {ev.completedCount}/{ev.totalCount} ({pct}%)
                          </span>
                        </div>
                        <div className="w-full h-1.5 rounded-full bg-amber-200/70 overflow-hidden">
                          <div
                            className="h-full bg-amber-600 rounded-full"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 3. Grafik Analitik (Pendapatan, Rasio Konversi, Paket/Tema Diminati) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Tren Pendapatan Bulanan (6 cols) */}
        <div className="lg:col-span-6 bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-5 shadow-xs">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-serif text-base font-bold flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-rose-600" />
                Tren Pendapatan Bulanan
              </h3>
              <p className="text-xs text-stone-500">Akumulasi omzet terkonfirmasi 6 bulan terakhir</p>
            </div>
          </div>

          <div className="h-52 flex items-end justify-between gap-3 pt-4">
            {analytics.monthlyTrend.map((m) => {
              const heightPct = Math.max(12, Math.round((m.revenue / maxTrendRevenue) * 100));
              return (
                <div key={m.month} className="flex-1 flex flex-col items-center gap-2 group">
                  <div className="text-[10px] font-semibold text-stone-500 opacity-0 group-hover:opacity-100 transition-opacity">
                    {Math.round(m.revenue / 1000000)} Jt
                  </div>
                  <div className="w-full bg-stone-100 dark:bg-stone-800 rounded-t-xl h-36 flex items-end overflow-hidden">
                    <div
                      className="w-full bg-gradient-to-t from-rose-600 to-amber-500 rounded-t-xl transition-all duration-500 group-hover:from-rose-500 group-hover:to-amber-400"
                      style={{ height: `${heightPct}%` }}
                    />
                  </div>
                  <div className="text-xs font-semibold text-stone-600 dark:text-stone-400">
                    {m.month}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Rasio Konversi Survei -> Deal (3 cols) */}
        <div className="lg:col-span-3 bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-5 shadow-xs flex flex-col justify-between">
          <div>
            <h3 className="font-serif text-base font-bold">Konversi Survei → Deal</h3>
            <p className="text-xs text-stone-500">Efektivitas closing tim planner</p>
          </div>

          <div className="my-6 flex flex-col items-center justify-center">
            <div
              className="w-32 h-32 rounded-full flex items-center justify-center relative"
              style={{
                background: `conic-gradient(#e11d48 ${analytics.surveyToDealRatio * 3.6}deg, #f5f5f4 0deg)`,
              }}
            >
              <div className="w-24 h-24 rounded-full bg-white dark:bg-stone-900 flex flex-col items-center justify-center">
                <span className="font-serif text-2xl font-extrabold text-stone-900 dark:text-white">
                  {analytics.surveyToDealRatio}%
                </span>
                <span className="text-[10px] text-stone-400">Closing Rate</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-3 border-t border-stone-100 dark:border-stone-800 text-center">
            <div>
              <div className="text-xs font-bold text-stone-900 dark:text-white">
                {analytics.totalLeads}
              </div>
              <div className="text-[10px] text-stone-400">Total Prospek</div>
            </div>
            <div>
              <div className="text-xs font-bold text-emerald-600">
                {analytics.dealCount}
              </div>
              <div className="text-[10px] text-stone-400">Deal / DP</div>
            </div>
          </div>
        </div>

        {/* Tema Dekorasi Paling Diminati (3 cols) */}
        <div className="lg:col-span-3 bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-5 shadow-xs flex flex-col justify-between">
          <div>
            <h3 className="font-serif text-base font-bold flex items-center gap-2">
              <PieChart className="w-4 h-4 text-amber-500" />
              Tema Paling Diminati
            </h3>
            <p className="text-xs text-stone-500">Distribusi pilihan paket klien</p>
          </div>

          <div className="space-y-3.5 my-4">
            {analytics.themePopularity.map((item) => (
              <div key={item.theme} className="space-y-1">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-stone-700 dark:text-stone-300">Tema {item.theme}</span>
                  <span className="text-stone-500">
                    {item.count} ({item.percentage}%)
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-stone-100 dark:bg-stone-800 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-amber-500 to-rose-500 rounded-full"
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <Link
            href="/admin/paket"
            className="text-xs font-semibold text-rose-600 hover:underline inline-flex items-center gap-1"
          >
            Kelola Paket & Tema <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* 4. Ringkasan Pesanan Terbaru */}
      <div className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-5 shadow-xs">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-serif text-base font-bold">Pesanan & Proyek Aktif Terbaru</h3>
            <p className="text-xs text-stone-500">Ringkasan siklus booking terakhir</p>
          </div>
          <Link
            href="/admin/pesanan"
            className="px-3.5 py-1.5 rounded-xl bg-stone-100 dark:bg-stone-800 text-xs font-semibold hover:bg-rose-50 hover:text-rose-600 transition-colors"
          >
            Lihat Semua Pesanan
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-stone-100 dark:border-stone-800 text-stone-400 font-semibold">
                <th className="py-2.5 pr-4">Kode</th>
                <th className="py-2.5 pr-4">Pasangan Klien</th>
                <th className="py-2.5 pr-4">Paket</th>
                <th className="py-2.5 pr-4">Tanggal Acara</th>
                <th className="py-2.5 pr-4">Status</th>
                <th className="py-2.5 pr-4 text-right">Terbayar / Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 dark:divide-stone-800/80">
              {recentOrders.map((order) => {
                const meta = BOOKING_STATUS_META[order.status] || BOOKING_STATUS_META.LEAD;
                return (
                  <tr key={order.id} className="hover:bg-stone-50/70 dark:hover:bg-stone-800/40">
                    <td className="py-3 pr-4 font-mono font-bold text-stone-700 dark:text-stone-300">
                      {order.bookingCode}
                    </td>
                    <td className="py-3 pr-4 font-semibold text-stone-900 dark:text-white">
                      {order.clientName}
                    </td>
                    <td className="py-3 pr-4 text-stone-500">{order.packageName}</td>
                    <td className="py-3 pr-4 text-stone-600 dark:text-stone-300">
                      {formatShortDate(order.eventDate)}
                    </td>
                    <td className="py-3 pr-4">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${meta.colorClass}`}
                      >
                        <span className={`w-1.5 h-1.5 rounded-full ${meta.dotClass}`} />
                        {meta.label}
                      </span>
                    </td>
                    <td className="py-3 pr-4 text-right font-semibold">
                      <span className="text-emerald-600">{formatIdr(order.totalPaid)}</span>
                      <span className="text-stone-400"> / {formatIdr(order.totalAmount)}</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
