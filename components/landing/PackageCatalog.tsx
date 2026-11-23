"use client";

import { useState } from "react";
import Image from "next/image";
import { PackageItem, PackageTheme } from "@/types/landing";
import { formatRupiah } from "@/lib/calculator";
import { siteConfig } from "@/config/site";
import { Users, CheckCircle2, Sparkles, MessageCircle, ArrowRight, X } from "lucide-react";

interface PackageCatalogProps {
  packages: PackageItem[];
}

export function PackageCatalog({ packages }: PackageCatalogProps) {
  const [activeTheme, setActiveTheme] = useState<PackageTheme>("Semua");
  const [selectedModalPackage, setSelectedModalPackage] = useState<PackageItem | null>(null);

  const themes: PackageTheme[] = ["Semua", "Adat", "Modern", "Rustic", "Outdoor"];

  const filteredPackages =
    activeTheme === "Semua"
      ? packages
      : packages.filter((pkg) => pkg.theme === activeTheme);

  return (
    <section id="paket" className="py-20 md:py-28 bg-white dark:bg-stone-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-900/50 text-rose-700 dark:text-rose-300 text-xs font-semibold tracking-wider uppercase mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            Katalog Layanan
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-stone-900 dark:text-white tracking-tight">
            Paket Unggulan Pernikahan
          </h2>
          <p className="mt-3 text-base text-stone-600 dark:text-stone-300">
            Didesain khusus dengan standar vendor hotel bintang 5. Setiap paket fleksibel dan dapat dikustomisasi sesuai preferensi venue Anda.
          </p>

          {/* Theme Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
            {themes.map((theme) => (
              <button
                key={theme}
                onClick={() => setActiveTheme(theme)}
                className={`px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 ${
                  activeTheme === theme
                    ? "bg-rose-600 text-white shadow-md shadow-rose-600/25 scale-105"
                    : "bg-stone-100 dark:bg-stone-900 text-stone-700 dark:text-stone-300 hover:bg-rose-50 dark:hover:bg-stone-800"
                }`}
              >
                {theme === "Semua" ? "Semua Tema" : `Tema ${theme}`}
              </button>
            ))}
          </div>
        </div>

        {/* Package Card Grid (3-6 Cards) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPackages.map((pkg) => (
            <div
              key={pkg.id}
              className="group bg-white dark:bg-stone-900 rounded-3xl overflow-hidden border border-stone-200/80 dark:border-stone-800 shadow-sm hover:shadow-xl hover:border-rose-200 dark:hover:border-rose-900/60 transition-all duration-300 flex flex-col"
            >
              {/* Cover Photo */}
              <div className="relative aspect-[16/10] overflow-hidden bg-stone-100">
                <Image
                  src={pkg.coverImage}
                  alt={pkg.name}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-transparent to-transparent pointer-events-none" />

                {/* Theme Badge */}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-full text-[11px] font-bold tracking-wide uppercase bg-white/90 dark:bg-stone-900/90 text-rose-700 dark:text-rose-300 backdrop-blur-md shadow-sm">
                    {pkg.theme}
                  </span>
                </div>

                {/* Guest Capacity Badge */}
                <div className="absolute bottom-4 left-4 flex items-center gap-1.5 px-3 py-1 rounded-full bg-stone-900/80 backdrop-blur-md text-white text-xs font-medium">
                  <Users className="w-3.5 h-3.5 text-amber-400" />
                  <span>Kapasitas {pkg.guestCapacity} Tamu</span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-serif text-xl font-bold text-stone-900 dark:text-white group-hover:text-rose-600 transition-colors">
                    {pkg.name}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-stone-500 dark:text-stone-400 line-clamp-2 leading-relaxed">
                    {pkg.description}
                  </p>

                  {/* 3-4 Core Facilities */}
                  <div className="mt-4 space-y-2 border-t border-stone-100 dark:border-stone-800 pt-4">
                    {pkg.facilities.slice(0, 4).map((facility, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-2 text-xs text-stone-700 dark:text-stone-300"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0 mt-0.5" />
                        <span className="line-clamp-1">{facility}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Price & Action */}
                <div className="mt-6 pt-4 border-t border-stone-100 dark:border-stone-800 flex items-center justify-between">
                  <div>
                    <div className="text-[11px] uppercase font-bold tracking-wider text-stone-400">
                      Mulai dari
                    </div>
                    <div className="font-serif text-lg sm:text-xl font-extrabold text-stone-900 dark:text-white">
                      {formatRupiah(pkg.price)}
                    </div>
                  </div>

                  <button
                    onClick={() => setSelectedModalPackage(pkg)}
                    className="px-4 py-2 rounded-xl bg-stone-900 dark:bg-white text-white dark:text-stone-900 text-xs font-semibold hover:bg-rose-600 dark:hover:bg-rose-200 transition-colors flex items-center gap-1.5"
                  >
                    <span>Detail Paket</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal Detail Paket */}
      {selectedModalPackage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/70 backdrop-blur-sm animate-in fade-in-50 duration-200">
          <div className="relative w-full max-w-2xl bg-white dark:bg-stone-900 rounded-3xl overflow-hidden shadow-2xl border border-stone-200 dark:border-stone-800 max-h-[90vh] flex flex-col">
            {/* Modal Header Cover */}
            <div className="relative h-48 sm:h-56 bg-stone-100">
              <Image
                src={selectedModalPackage.coverImage}
                alt={selectedModalPackage.name}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-stone-950/30 to-transparent" />

              <button
                onClick={() => setSelectedModalPackage(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-stone-900/60 hover:bg-stone-900 text-white backdrop-blur-md transition-colors"
                aria-label="Tutup modal"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="absolute bottom-4 left-6 right-6">
                <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide bg-rose-600 text-white">
                  Tema {selectedModalPackage.theme}
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white mt-2">
                  {selectedModalPackage.name}
                </h3>
              </div>
            </div>

            {/* Modal Scrollable Content */}
            <div className="p-6 overflow-y-auto space-y-6">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-stone-400">
                  Deskripsi Lengkap
                </h4>
                <p className="mt-1 text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
                  {selectedModalPackage.description}
                </p>
              </div>

              <div>
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-stone-400">
                    Fasilitas & Layanan Termasuk ({selectedModalPackage.facilities.length} Item)
                  </h4>
                  <span className="text-xs font-medium text-amber-600 dark:text-amber-400">
                    Kapasitas {selectedModalPackage.guestCapacity} Tamu
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {selectedModalPackage.facilities.map((facility, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-2xl bg-stone-50 dark:bg-stone-800/60 border border-stone-100 dark:border-stone-800 flex items-start gap-2.5"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                      <span className="text-xs font-medium text-stone-800 dark:text-stone-200">
                        {facility}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Footer CTA */}
            <div className="p-6 border-t border-stone-100 dark:border-stone-800 bg-stone-50 dark:bg-stone-900/80 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <div className="text-xs text-stone-400">Harga Paket Dasar</div>
                <div className="font-serif text-2xl font-bold text-stone-900 dark:text-white">
                  {formatRupiah(selectedModalPackage.price)}
                </div>
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto">
                <a
                  href={`https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
                    `Halo Mahligai Cinta, saya ingin konsultasi lebih lanjut mengenai paket ${selectedModalPackage.name}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 sm:flex-initial px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Konsultasi Paket Ini
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
