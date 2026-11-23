"use client";

import { useState, useEffect } from "react";
import { siteConfig } from "@/config/site";
import { Calendar, CheckCircle2, XCircle, Loader2, ArrowRight, MessageCircle, AlertCircle } from "lucide-react";
import { AvailabilityResult } from "@/types/landing";

export function DateCheckerWidget() {
  const [selectedDate, setSelectedDate] = useState("");
  const [todayStr, setTodayStr] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<AvailabilityResult | null>(null);

  useEffect(() => {
    setTodayStr(new Date().toISOString().split("T")[0]);
  }, []);

  const handleCheck = async (dateToCheck?: string) => {
    const targetDate = dateToCheck || selectedDate;
    if (!targetDate) {
      setError("Silakan pilih tanggal acara terlebih dahulu.");
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch(`/api/check-availability?date=${targetDate}`);
      if (!res.ok) {
        throw new Error("Gagal memeriksa ketersediaan tanggal.");
      }
      const data: AvailabilityResult = await res.json();
      setResult(data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Terjadi kendala jaringan saat pengecekan."
      );
    } finally {
      setLoading(false);
    }
  };

  const selectAlternativeDate = (altDate: string) => {
    setSelectedDate(altDate);
    handleCheck(altDate);
  };

  return (
    <div id="cek-tanggal" className="max-w-4xl mx-auto px-4 -mt-8 sm:-mt-12 relative z-20">
      <div className="bg-white dark:bg-stone-900 rounded-3xl shadow-xl shadow-stone-900/10 border border-rose-100 dark:border-stone-800 p-6 sm:p-8 backdrop-blur-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-stone-100 dark:border-stone-800">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400">
              <Calendar className="w-3.5 h-3.5" />
              Live Availability
            </div>
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-stone-900 dark:text-white mt-0.5">
              Cek Ketersediaan Tanggal Pernikahan Anda
            </h2>
            <p className="text-xs sm:text-sm text-stone-500 dark:text-stone-400 mt-1">
              Pilih rencana tanggal resepsi untuk mengetahui ketersediaan slot tim planner kami.
            </p>
          </div>
        </div>

        {/* Form Input & Action */}
        <div className="pt-6">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleCheck();
            }}
            className="flex flex-col sm:flex-row gap-3 items-stretch"
          >
            <div className="relative flex-1">
              <input
                type="date"
                min={todayStr}
                value={selectedDate}
                onChange={(e) => {
                  setSelectedDate(e.target.value);
                  setError(null);
                }}
                className="w-full px-4 py-3.5 rounded-2xl bg-stone-50 dark:bg-stone-800/60 border border-stone-200 dark:border-stone-700 text-stone-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-rose-500/50 transition-all font-medium"
                aria-label="Pilih tanggal pernikahan"
              />
            </div>

            <button
              type="submit"
              disabled={loading || !selectedDate}
              className="px-8 py-3.5 rounded-2xl bg-gradient-to-r from-rose-600 to-amber-600 text-white font-semibold text-sm hover:from-rose-700 hover:to-amber-700 disabled:opacity-50 disabled:cursor-not-allowed shadow-md shadow-rose-600/20 transition-all flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Memeriksa Kalender...</span>
                </>
              ) : (
                <>
                  <span>Periksa Jadwal</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Error Message */}
          {error && (
            <div className="mt-4 p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/50 flex items-center gap-3 text-rose-700 dark:text-rose-300 text-sm">
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Availability Result Display */}
          {result && (
            <div className="mt-6 pt-5 border-t border-dashed border-stone-200 dark:border-stone-800 animate-in fade-in-50 duration-300">
              {result.isAvailable ? (
                /* STATUS: TERSEDIA (HIJAU) */
                <div className="p-5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-6 h-6 text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
                      <div>
                        <div className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 dark:bg-emerald-900/60 text-emerald-800 dark:text-emerald-300 mb-1">
                          STATUS: TERSEDIA
                        </div>
                        <h4 className="text-sm sm:text-base font-bold text-stone-900 dark:text-white">
                          {result.message}
                        </h4>
                        <p className="text-xs text-stone-600 dark:text-stone-300 mt-0.5">
                          Segera kunci slot tanggal ini sebelum di-booking oleh pasangan lain.
                        </p>
                      </div>
                    </div>

                    <a
                      href={`https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
                        `Halo Mahligai Cinta, saya sudah cek tanggal ${result.date} di website dan statusnya TERSEDIA. Saya ingin booking konsultasi untuk tanggal ini.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-semibold shadow-sm transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Lanjut Konsultasi / Booking
                    </a>
                  </div>
                </div>
              ) : (
                /* STATUS: PENUH (MERAH) + ALTERNATIF TANGGAL */
                <div className="p-5 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/60">
                  <div className="flex items-start gap-3">
                    <XCircle className="w-6 h-6 text-rose-600 dark:text-rose-400 flex-shrink-0 mt-0.5" />
                    <div className="w-full">
                      <div className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-rose-100 dark:bg-rose-900/60 text-rose-800 dark:text-rose-300 mb-1">
                        STATUS: PENUH
                      </div>
                      <h4 className="text-sm sm:text-base font-bold text-stone-900 dark:text-white">
                        {result.message}
                      </h4>

                      {/* Tampilkan 3 Tanggal Alternatif Terdekat */}
                      {result.alternatives && result.alternatives.length > 0 && (
                        <div className="mt-4 pt-3 border-t border-rose-200/60 dark:border-rose-900/40">
                          <p className="text-xs font-semibold text-stone-700 dark:text-stone-300 mb-2">
                            Pilihan 3 tanggal alternatif terdekat yang masih tersedia:
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {result.alternatives.map((alt) => (
                              <button
                                key={alt.date}
                                onClick={() => selectAlternativeDate(alt.date)}
                                className="px-3.5 py-1.5 rounded-xl bg-white dark:bg-stone-900 border border-rose-200 dark:border-rose-800 text-stone-800 dark:text-stone-200 text-xs font-medium hover:bg-rose-500 hover:text-white dark:hover:bg-rose-600 transition-all flex items-center gap-1.5 shadow-sm"
                              >
                                <Calendar className="w-3.5 h-3.5 text-rose-500" />
                                <span>{alt.formatted}</span>
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
