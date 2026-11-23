"use client";

import { useState } from "react";
import { siteConfig } from "@/config/site";
import {
  Smartphone,
  CheckCircle2,
  Calendar,
  CreditCard,
  QrCode,
  Share2,
  Sparkles,
  Download,
} from "lucide-react";

export function MobileAppShowcase() {
  const [activeTab, setActiveTab] = useState<string>("checklist");

  const appFeatures = siteConfig.mobileApp.features;

  return (
    <section id="aplikasi" className="py-20 md:py-28 bg-white dark:bg-stone-950 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Copywriting & Feature Switcher (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-900/50 text-blue-700 dark:text-blue-300 text-xs font-semibold tracking-wider uppercase">
              <Smartphone className="w-3.5 h-3.5" />
              Flutter Mobile Companion
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-stone-900 dark:text-white tracking-tight">
              {siteConfig.mobileApp.title}
            </h2>

            <p className="text-base text-stone-600 dark:text-stone-300 max-w-xl leading-relaxed">
              {siteConfig.mobileApp.description}
            </p>

            {/* Feature Tabs Buttons */}
            <div className="space-y-3 pt-2">
              {appFeatures.map((feat) => {
                const isActive = activeTab === feat.id;
                return (
                  <button
                    key={feat.id}
                    onClick={() => setActiveTab(feat.id)}
                    className={`w-full text-left p-4 rounded-2xl border transition-all flex items-start justify-between gap-4 ${
                      isActive
                        ? "border-blue-500 bg-blue-50/40 dark:bg-blue-950/30 shadow-sm"
                        : "border-stone-200 dark:border-stone-800 hover:border-stone-300 bg-stone-50/50 dark:bg-stone-900/40"
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-serif text-sm font-bold text-stone-900 dark:text-white">
                          {feat.title}
                        </span>
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-100 dark:bg-blue-900/60 text-blue-700 dark:text-blue-300">
                          {feat.badge}
                        </span>
                      </div>
                      <p className="text-xs text-stone-500 dark:text-stone-400 mt-1">
                        {feat.description}
                      </p>
                    </div>
                    {isActive && (
                      <span className="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center flex-shrink-0 mt-0.5">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Download Buttons / Coming Soon Badge */}
            <div className="pt-4 flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-stone-900 dark:bg-white text-white dark:text-stone-900 text-xs font-semibold shadow-md">
                <Download className="w-4 h-4" />
                <span>Google Play Store</span>
                <span className="px-2 py-0.5 rounded-full text-[10px] bg-rose-500 text-white font-bold ml-1">
                  Segera Hadir
                </span>
              </div>

              <div className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 text-xs font-semibold border border-stone-200 dark:border-stone-700">
                <Download className="w-4 h-4" />
                <span>Apple App Store</span>
                <span className="px-2 py-0.5 rounded-full text-[10px] bg-rose-500 text-white font-bold ml-1">
                  Segera Hadir
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: High-Fidelity Phone Frame Simulation (5 cols) */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-[280px] sm:w-[320px] aspect-[9/19] rounded-[3rem] bg-stone-900 p-3.5 shadow-2xl border-4 border-stone-800 ring-1 ring-stone-700">
              {/* Phone Notch / Dynamic Island */}
              <div className="absolute top-6 left-1/2 -translate-x-1/2 w-28 h-4 bg-stone-950 rounded-full z-20 flex items-center justify-end px-2">
                <div className="w-2 h-2 rounded-full bg-stone-800" />
              </div>

              {/* Phone Screen Simulated UI */}
              <div className="w-full h-full bg-stone-50 dark:bg-stone-900 rounded-[2.2rem] overflow-hidden flex flex-col p-4 pt-10 text-stone-900 dark:text-white relative select-none">
                {/* App Bar */}
                <div className="flex items-center justify-between pb-3 border-b border-stone-200 dark:border-stone-800">
                  <div className="text-[11px] font-bold font-serif text-rose-600">
                    Mahligai Cinta App
                  </div>
                  <div className="text-[10px] font-medium text-stone-400">H-45 Hari</div>
                </div>

                {/* Simulated Screen Content based on activeTab */}
                <div className="py-4 flex-1 overflow-hidden flex flex-col justify-between">
                  {activeTab === "checklist" && (
                    <div className="space-y-2.5 animate-in fade-in-50 duration-200">
                      <div className="p-3 rounded-xl bg-white dark:bg-stone-800 shadow-sm border border-stone-200/60 dark:border-stone-700/60">
                        <div className="text-[10px] font-bold text-blue-600 uppercase">
                          Milestone Minggu Ini
                        </div>
                        <div className="text-xs font-bold mt-0.5">
                          Fitting Busana Akad & Resepsi
                        </div>
                        <div className="text-[10px] text-emerald-600 flex items-center gap-1 mt-1 font-medium">
                          <CheckCircle2 className="w-3 h-3" /> Terkonfirmasi Designer
                        </div>
                      </div>

                      <div className="p-3 rounded-xl bg-white dark:bg-stone-800 shadow-sm border border-stone-200/60 dark:border-stone-700/60">
                        <div className="text-[10px] font-bold text-amber-600 uppercase">
                          Jadwal Selanjutnya
                        </div>
                        <div className="text-xs font-bold mt-0.5">
                          Food Tasting Katering (5 Menu)
                        </div>
                        <div className="text-[10px] text-stone-400 mt-1">
                          Sabtu, 14:00 WIB @ Atelier
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === "termin" && (
                    <div className="space-y-2.5 animate-in fade-in-50 duration-200">
                      <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800">
                        <div className="text-[10px] font-bold text-emerald-700">
                          Termin 1 (DP 30%) - LUNAS
                        </div>
                        <div className="text-xs font-bold text-stone-900 dark:text-white mt-0.5">
                          Rp 25.500.000
                        </div>
                        <div className="text-[10px] text-stone-500 mt-0.5">
                          Kwitansi #MC-2026-089
                        </div>
                      </div>

                      <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800">
                        <div className="text-[10px] font-bold text-amber-700">
                          Termin 2 (40%) - Jatuh Tempo H-60
                        </div>
                        <div className="text-xs font-bold text-stone-900 dark:text-white mt-0.5">
                          Rp 34.000.000
                        </div>
                        <div className="text-[10px] text-amber-800 dark:text-amber-300 mt-0.5">
                          Menunggu Technical Meeting
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === "undangan" && (
                    <div className="space-y-2.5 animate-in fade-in-50 duration-200">
                      <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-center">
                        <div className="text-[11px] font-serif font-bold text-rose-700 dark:text-rose-300">
                          The Wedding of Rian & Natasha
                        </div>
                        <div className="text-[10px] text-stone-500 mt-0.5">
                          mahligaicinta.id/u/rian-natasha
                        </div>
                        <div className="mt-2 py-1 px-3 rounded-lg bg-rose-600 text-white text-[10px] font-bold inline-flex items-center gap-1">
                          <Share2 className="w-3 h-3" /> Bagikan Link Undangan
                        </div>
                      </div>

                      <div className="p-2.5 rounded-xl bg-white dark:bg-stone-800 border text-center">
                        <div className="text-[10px] text-stone-500">Total RSVP Hadir</div>
                        <div className="text-sm font-bold text-stone-900 dark:text-white">
                          482 Konfirmasi Tamu
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === "buku-tamu" && (
                    <div className="space-y-2.5 animate-in fade-in-50 duration-200 text-center">
                      <div className="p-4 rounded-xl bg-white dark:bg-stone-800 border flex flex-col items-center">
                        <QrCode className="w-16 h-16 text-stone-800 dark:text-white mb-2" />
                        <div className="text-xs font-bold">QR Check-in Meja Resepsi</div>
                        <div className="text-[10px] text-stone-400 mt-0.5">
                          Scan barcode tamu saat hadir
                        </div>
                      </div>
                      <div className="p-2 rounded-lg bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 text-[10px] font-semibold">
                        Kecepatan Check-in: 3 detik / tamu
                      </div>
                    </div>
                  )}

                  {/* Bottom Navigation Mock */}
                  <div className="pt-2 border-t border-stone-200 dark:border-stone-800 flex justify-around text-stone-400 text-[10px]">
                    <span className="text-rose-600 font-bold">Home</span>
                    <span>Timeline</span>
                    <span>Keuangan</span>
                    <span>Profil</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
