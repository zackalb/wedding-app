"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { GalleryItemType } from "@/types/landing";
import { Camera, ChevronLeft, ChevronRight, X, Sparkles, MapPin } from "lucide-react";

interface GalleryPortfolioProps {
  galleryItems: GalleryItemType[];
}

export function GalleryPortfolio({ galleryItems }: GalleryPortfolioProps) {
  const [selectedTheme, setSelectedTheme] = useState<string>("Semua");
  const [selectedLocation, setSelectedLocation] = useState<string>("Semua");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Filter items
  const filteredGallery = galleryItems.filter((item) => {
    const matchTheme = selectedTheme === "Semua" || item.theme === selectedTheme;
    const matchLocation =
      selectedLocation === "Semua" || item.location === selectedLocation;
    return matchTheme && matchLocation;
  });

  // Lightbox keyboard navigation (Esc, Left, Right)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev !== null ? (prev - 1 + filteredGallery.length) % filteredGallery.length : null
        );
      }
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev !== null ? (prev + 1) % filteredGallery.length : null
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, filteredGallery.length]);

  return (
    <section id="galeri" className="py-20 md:py-28 bg-white dark:bg-stone-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-900/50 text-rose-700 dark:text-rose-300 text-xs font-semibold tracking-wider uppercase mb-3">
            <Camera className="w-3.5 h-3.5" />
            Portofolio Mahakarya
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-stone-900 dark:text-white tracking-tight">
            Galeri Momen & Dekorasi
          </h2>
          <p className="mt-3 text-base text-stone-600 dark:text-stone-300">
            Setiap jepretan adalah bukti dedikasi kami merajut keindahan estetika dan kesakralan ikrar pernikahan.
          </p>

          {/* Dual Filters: Theme & Location */}
          <div className="flex flex-wrap items-center justify-center gap-3 mt-8">
            {/* Theme Filter */}
            <div className="flex items-center gap-1.5 bg-stone-100 dark:bg-stone-900 p-1 rounded-full">
              {["Semua", "Adat", "Modern", "Rustic", "Outdoor"].map((theme) => (
                <button
                  key={theme}
                  onClick={() => setSelectedTheme(theme)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                    selectedTheme === theme
                      ? "bg-white dark:bg-stone-800 text-rose-600 dark:text-rose-400 shadow-sm"
                      : "text-stone-600 dark:text-stone-400 hover:text-stone-900"
                  }`}
                >
                  {theme}
                </button>
              ))}
            </div>

            {/* Location Filter */}
            <div className="flex items-center gap-1.5 bg-stone-100 dark:bg-stone-900 p-1 rounded-full">
              {["Semua", "Indoor", "Outdoor"].map((loc) => (
                <button
                  key={loc}
                  onClick={() => setSelectedLocation(loc)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                    selectedLocation === loc
                      ? "bg-rose-600 text-white shadow-sm"
                      : "text-stone-600 dark:text-stone-400 hover:text-stone-900"
                  }`}
                >
                  {loc === "Semua" ? "Semua Lokasi" : loc}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Gallery Grid (Responsive Masonry Effect) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGallery.map((item, index) => (
            <div
              key={item.id}
              onClick={() => setLightboxIndex(index)}
              className="group relative aspect-[4/3] rounded-3xl overflow-hidden bg-stone-100 dark:bg-stone-900 cursor-pointer shadow-sm hover:shadow-2xl transition-all duration-500"
            >
              <Image
                src={item.imageUrl}
                alt={item.title}
                fill
                loading="lazy"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-stone-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Hover Details */}
              <div className="absolute inset-0 p-6 flex flex-col justify-end text-white translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                <div className="flex items-center gap-2 mb-1">
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-rose-600 text-white">
                    {item.theme}
                  </span>
                  <span className="flex items-center gap-1 text-[11px] text-stone-300">
                    <MapPin className="w-3 h-3 text-amber-400" />
                    {item.location}
                  </span>
                </div>
                <h3 className="font-serif text-lg font-bold">{item.title}</h3>
                {item.caption && (
                  <p className="text-xs text-stone-300 line-clamp-1 mt-0.5">
                    {item.caption}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal with Next/Prev and Keyboard Control */}
      {lightboxIndex !== null && filteredGallery[lightboxIndex] && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/95 backdrop-blur-md p-4 animate-in fade-in-50 duration-200">
          <button
            onClick={() => setLightboxIndex(null)}
            className="absolute top-6 right-6 p-2.5 rounded-full bg-stone-800/80 text-white hover:bg-stone-700 transition-colors z-50"
            aria-label="Tutup Lightbox"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Navigation Prev */}
          <button
            onClick={() =>
              setLightboxIndex(
                (lightboxIndex - 1 + filteredGallery.length) % filteredGallery.length
              )
            }
            className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-stone-800/60 text-white hover:bg-stone-700 transition-colors z-50"
            aria-label="Sebelumnya"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Navigation Next */}
          <button
            onClick={() =>
              setLightboxIndex((lightboxIndex + 1) % filteredGallery.length)
            }
            className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-stone-800/60 text-white hover:bg-stone-700 transition-colors z-50"
            aria-label="Berikutnya"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Main Image Frame */}
          <div className="max-w-4xl w-full flex flex-col items-center">
            <div className="relative w-full aspect-[16/10] max-h-[75vh] rounded-2xl overflow-hidden bg-stone-900 shadow-2xl">
              <Image
                src={filteredGallery[lightboxIndex].imageUrl}
                alt={filteredGallery[lightboxIndex].title}
                fill
                className="object-contain"
              />
            </div>
            <div className="text-center mt-4 text-white">
              <h4 className="font-serif text-xl font-bold">
                {filteredGallery[lightboxIndex].title}
              </h4>
              <p className="text-xs text-stone-400 mt-1 max-w-lg mx-auto">
                {filteredGallery[lightboxIndex].caption}
              </p>
              <div className="text-[11px] text-stone-500 mt-2">
                Foto {lightboxIndex + 1} dari {filteredGallery.length}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
