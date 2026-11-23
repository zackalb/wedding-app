"use client";

import { useState, useMemo } from "react";
import { PackageItem, AddOnItem } from "@/types/landing";
import {
  calculateWeddingBudget,
  formatRupiah,
  buildWhatsAppEstimateUrl,
} from "@/lib/calculator";
import { siteConfig } from "@/config/site";
import { Calculator, Users, Plus, Check, MessageCircle, Info, Sparkles, Layers } from "lucide-react";

interface BudgetCalculatorProps {
  packages: PackageItem[];
  addOns: AddOnItem[];
}

export function BudgetCalculator({ packages, addOns }: BudgetCalculatorProps) {
  const [selectedPackageId, setSelectedPackageId] = useState<string>(
    packages[0]?.id || ""
  );
  const [guestCount, setGuestCount] = useState<number>(
    packages[0]?.guestCapacity || 500
  );
  const [selectedAddOnIds, setSelectedAddOnIds] = useState<string[]>([
    addOns[0]?.id || "",
    addOns[1]?.id || "",
  ]);

  const selectedPackage = useMemo(
    () => packages.find((p) => p.id === selectedPackageId) || packages[0] || null,
    [packages, selectedPackageId]
  );

  // Kalkulasi instan dengan fungsi murni
  const calculation = useMemo(
    () =>
      calculateWeddingBudget({
        selectedPackage,
        guestCount,
        selectedAddOnIds,
        availableAddOns: addOns,
      }),
    [selectedPackage, guestCount, selectedAddOnIds, addOns]
  );

  const toggleAddOn = (id: string) => {
    setSelectedAddOnIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const waUrl = useMemo(() => {
    if (!selectedPackage) return "#";
    return buildWhatsAppEstimateUrl({
      whatsappNumber: siteConfig.contact.whatsappNumber,
      selectedPackage,
      guestCount,
      selectedAddOnIds,
      availableAddOns: addOns,
      calculation,
    });
  }, [selectedPackage, guestCount, selectedAddOnIds, addOns, calculation]);

  return (
    <section id="kalkulator" className="py-20 md:py-28 bg-stone-50/70 dark:bg-stone-900/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-900/50 text-amber-700 dark:text-amber-300 text-xs font-semibold tracking-wider uppercase mb-3">
            <Calculator className="w-3.5 h-3.5" />
            Transparansi Biaya
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-stone-900 dark:text-white tracking-tight">
            Mini Kalkulator Estimasi Budget
          </h2>
          <p className="mt-3 text-base text-stone-600 dark:text-stone-300">
            Simulasikan biaya paket dasar, penyesuaian porsi katering, dan pilihan add-on populer secara real-time.
          </p>
        </div>

        {/* 2-Column Interactive Calculator Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Form Controls (7 cols) */}
          <div className="lg:col-span-7 space-y-8 bg-white dark:bg-stone-900 p-6 sm:p-8 rounded-3xl border border-stone-200 dark:border-stone-800 shadow-sm">
            {/* Step 1: Pilih Paket Dasar */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="w-6 h-6 rounded-full bg-rose-600 text-white text-xs font-bold flex items-center justify-center">
                  1
                </span>
                <label className="text-sm font-bold text-stone-900 dark:text-white">
                  Pilih Paket Dasar
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {packages.map((pkg) => {
                  const isSelected = selectedPackageId === pkg.id;
                  return (
                    <button
                      key={pkg.id}
                      type="button"
                      onClick={() => {
                        setSelectedPackageId(pkg.id);
                        if (guestCount < pkg.guestCapacity) {
                          setGuestCount(pkg.guestCapacity);
                        }
                      }}
                      className={`text-left p-4 rounded-2xl border transition-all ${
                        isSelected
                          ? "border-rose-600 bg-rose-50/50 dark:bg-rose-950/40 shadow-sm ring-1 ring-rose-600"
                          : "border-stone-200 dark:border-stone-800 hover:border-stone-300 bg-stone-50/50 dark:bg-stone-800/40"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400">
                          {pkg.theme}
                        </span>
                        {isSelected && (
                          <span className="w-4 h-4 rounded-full bg-rose-600 text-white flex items-center justify-center">
                            <Check className="w-2.5 h-2.5" />
                          </span>
                        )}
                      </div>
                      <div className="font-serif text-sm font-bold text-stone-900 dark:text-white line-clamp-1">
                        {pkg.name}
                      </div>
                      <div className="text-xs text-stone-500 mt-1 flex items-center justify-between">
                        <span>Basis {pkg.guestCapacity} Tamu</span>
                        <span className="font-semibold text-stone-700 dark:text-stone-300">
                          {formatRupiah(pkg.price)}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Slider Jumlah Tamu Undangan */}
            <div className="pt-4 border-t border-stone-100 dark:border-stone-800">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-rose-600 text-white text-xs font-bold flex items-center justify-center">
                    2
                  </span>
                  <label className="text-sm font-bold text-stone-900 dark:text-white">
                    Jumlah Tamu Undangan
                  </label>
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-900/50 text-rose-700 dark:text-rose-300 text-sm font-bold">
                  <Users className="w-4 h-4" />
                  <span>{guestCount} Orang</span>
                </div>
              </div>

              <div className="space-y-2">
                <input
                  type="range"
                  min="200"
                  max="1500"
                  step="50"
                  value={guestCount}
                  onChange={(e) => setGuestCount(Number(e.target.value))}
                  className="w-full accent-rose-600 cursor-pointer h-2 bg-stone-200 dark:bg-stone-700 rounded-lg"
                  aria-label="Slider jumlah tamu"
                />
                <div className="flex justify-between text-[11px] text-stone-400 font-medium">
                  <span>200 Tamu</span>
                  <span>500 (Standar)</span>
                  <span>1000 Tamu</span>
                  <span>1500 Tamu</span>
                </div>
              </div>

              {selectedPackage && guestCount > selectedPackage.guestCapacity && (
                <div className="mt-2 text-xs text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/40 p-2.5 rounded-xl border border-amber-200 dark:border-amber-900/40 flex items-center gap-2">
                  <Info className="w-4 h-4 flex-shrink-0" />
                  <span>
                    Kapasitas melebihi paket dasar (+{guestCount - selectedPackage.guestCapacity} tamu). Penyesuaian katering otomatis diperhitungkan.
                  </span>
                </div>
              )}
            </div>

            {/* Step 3: Centang Add-On Populer */}
            <div className="pt-4 border-t border-stone-100 dark:border-stone-800">
              <div className="flex items-center gap-2 mb-3">
                <span className="w-6 h-6 rounded-full bg-rose-600 text-white text-xs font-bold flex items-center justify-center">
                  3
                </span>
                <label className="text-sm font-bold text-stone-900 dark:text-white">
                  Add-On & Vendor Tambahan Populer
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {addOns.map((addon) => {
                  const isChecked = selectedAddOnIds.includes(addon.id);
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      onClick={() => toggleAddOn(addon.id)}
                      className={`text-left p-3.5 rounded-2xl border transition-all flex items-start gap-3 ${
                        isChecked
                          ? "border-rose-500 bg-rose-50/40 dark:bg-rose-950/30"
                          : "border-stone-200 dark:border-stone-800 hover:border-stone-300 bg-stone-50/50 dark:bg-stone-800/40"
                      }`}
                    >
                      <div
                        className={`w-5 h-5 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5 transition-colors ${
                          isChecked
                            ? "bg-rose-600 text-white"
                            : "border border-stone-300 dark:border-stone-600"
                        }`}
                      >
                        {isChecked ? (
                          <Check className="w-3.5 h-3.5" />
                        ) : (
                          <Plus className="w-3 h-3 text-stone-400" />
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="text-xs font-bold text-stone-900 dark:text-white leading-tight">
                          {addon.name}
                        </div>
                        <div className="text-[11px] text-stone-500 mt-0.5 flex items-center justify-between">
                          <span className="text-[10px] uppercase font-semibold text-stone-400">
                            {addon.category}
                          </span>
                          <span className="font-semibold text-rose-600 dark:text-rose-400">
                            {formatRupiah(addon.price)}
                          </span>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Real-Time Summary & DP Card (5 cols) */}
          <div className="lg:col-span-5 sticky top-28 space-y-4">
            <div className="bg-stone-900 dark:bg-stone-950 text-white p-6 sm:p-8 rounded-3xl shadow-2xl border border-stone-800">
              <div className="flex items-center justify-between pb-4 border-b border-stone-800">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <h3 className="font-serif text-lg font-bold">Ringkasan Estimasi</h3>
                </div>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                  Real-time
                </span>
              </div>

              {/* Rincian Komponen Biaya */}
              <div className="py-4 space-y-3 border-b border-stone-800/80">
                {calculation.breakdown.map((item, index) => (
                  <div key={index} className="flex items-start justify-between text-xs gap-3">
                    <div>
                      <div className="font-medium text-stone-200">{item.label}</div>
                      {item.detail && (
                        <div className="text-[10px] text-stone-400">{item.detail}</div>
                      )}
                    </div>
                    <div className="font-semibold text-stone-100 whitespace-nowrap">
                      {formatRupiah(item.amount)}
                    </div>
                  </div>
                ))}
              </div>

              {/* Total & DP Calculation */}
              <div className="pt-4 space-y-3">
                <div className="flex items-baseline justify-between">
                  <span className="text-xs uppercase tracking-wider text-stone-400 font-semibold">
                    Estimasi Total Investasi
                  </span>
                  <span className="font-serif text-2xl sm:text-3xl font-extrabold text-amber-400">
                    {formatRupiah(calculation.totalEstimate)}
                  </span>
                </div>

                <div className="p-3.5 rounded-2xl bg-stone-800/80 border border-stone-700/60 flex items-center justify-between">
                  <div>
                    <div className="text-xs font-semibold text-stone-200">
                      Estimasi Kunci Tanggal (DP 30%)
                    </div>
                    <div className="text-[10px] text-stone-400">
                      Sisa pembayaran termin bertahap
                    </div>
                  </div>
                  <div className="font-serif text-lg font-bold text-emerald-400">
                    {formatRupiah(calculation.downPaymentEstimate)}
                  </div>
                </div>

                {/* Disclaimer Note */}
                <p className="text-[11px] text-stone-400 leading-relaxed pt-2">
                  * Angka di atas merupakan simulasi perkiraan biaya. Penawaran final resmi akan diterbitkan setelah survei venue dan temu teknis dengan Wedding Planner.
                </p>

                {/* Send Estimate to WhatsApp CTA */}
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-semibold text-xs sm:text-sm shadow-lg shadow-emerald-600/20 transition-all flex items-center justify-center gap-2 mt-4"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Kirim Estimasi ke WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
