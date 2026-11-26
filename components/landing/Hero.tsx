import Image from "next/image";
import { siteConfig } from "@/config/site";
import { Calendar, ArrowRight, Star, Heart, Award, ShieldCheck } from "lucide-react";

interface HeroProps {
  stats?: {
    eventsCount: string;
    satisfactionRate: string;
    experienceYears: string;
    partnerVendors: string;
  };
  cmsHero?: {
    badge?: string;
    headline?: string;
    subheadline?: string;
    promoBanner?: string;
    promoActive?: boolean;
    heroImage?: string;
  };
}

export function Hero({ stats = siteConfig.stats, cmsHero }: HeroProps) {
  return (
    <section className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden bg-gradient-to-b from-rose-50/70 via-stone-50 to-white dark:from-stone-950 dark:via-stone-900 dark:to-stone-950">
      {/* Decorative Warm Ambient Glow */}
      <div className="absolute top-12 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-gradient-to-tr from-rose-200/40 to-amber-200/30 dark:from-rose-900/20 dark:to-amber-900/10 blur-3xl pointer-events-none -z-10 rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Copywriting & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {cmsHero?.promoActive && cmsHero.promoBanner && (
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100/90 dark:bg-amber-950/60 border border-amber-300/60 text-amber-900 dark:text-amber-300 text-xs font-bold mb-1">
                <span>✨ {cmsHero.promoBanner}</span>
              </div>
            )}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-100/80 dark:bg-rose-950/60 border border-rose-200/60 dark:border-rose-900/40 text-rose-800 dark:text-rose-300 text-xs font-semibold tracking-wide">
              <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500 animate-pulse" />
              <span>{cmsHero?.badge || "Wedding Organizer & Planner Eksklusif"}</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-stone-900 dark:text-white leading-[1.15]">
              {cmsHero?.headline ? (
                cmsHero.headline
              ) : (
                <>
                  Wujudkan Ikrar Cinta Abadi{" "}
                  <span className="italic font-serif bg-gradient-to-r from-amber-700 via-rose-600 to-amber-600 bg-clip-text text-transparent">
                    Penuh Keagungan & Ketenangan
                  </span>
                </>
              )}
            </h1>

            <p className="text-base sm:text-lg text-stone-600 dark:text-stone-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              {cmsHero?.subheadline ||
                "Mulai dari prosesi adat megah hingga intimate garden modern. Seluruh tahapan persiapan, checklist, dan jadwal termin dapat Anda pantau transparan dari smartphone."}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
              <a
                href="#paket"
                className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-gradient-to-r from-stone-900 to-stone-800 dark:from-white dark:to-stone-100 text-white dark:text-stone-900 font-semibold text-sm shadow-lg shadow-stone-900/15 hover:shadow-xl hover:scale-[1.02] active:scale-[0.99] transition-all flex items-center justify-center gap-2 group"
              >
                <span>Lihat Katalog Paket</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="#cek-tanggal"
                className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-white dark:bg-stone-900 text-rose-700 dark:text-rose-300 font-semibold text-sm border-2 border-rose-200 dark:border-rose-900 hover:bg-rose-50 dark:hover:bg-stone-800/80 transition-all flex items-center justify-center gap-2"
              >
                <Calendar className="w-4 h-4 text-rose-600" />
                <span>Cek Ketersediaan Tanggal</span>
              </a>
            </div>

            {/* Trust Indicator Grid */}
            <div className="pt-6 border-t border-rose-100/80 dark:border-stone-800/80">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center lg:text-left">
                <div className="p-2">
                  <div className="text-2xl sm:text-3xl font-extrabold font-serif text-stone-900 dark:text-white">
                    {stats.eventsCount}
                  </div>
                  <div className="text-xs text-stone-500 dark:text-stone-400 font-medium mt-0.5 flex items-center justify-center lg:justify-start gap-1">
                    <Award className="w-3.5 h-3.5 text-amber-500" />
                    Acara Sukses
                  </div>
                </div>

                <div className="p-2">
                  <div className="text-2xl sm:text-3xl font-extrabold font-serif text-stone-900 dark:text-white">
                    {stats.satisfactionRate}
                  </div>
                  <div className="text-xs text-stone-500 dark:text-stone-400 font-medium mt-0.5 flex items-center justify-center lg:justify-start gap-1">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    Kepuasan Klien
                  </div>
                </div>

                <div className="p-2">
                  <div className="text-2xl sm:text-3xl font-extrabold font-serif text-stone-900 dark:text-white">
                    {stats.experienceYears}
                  </div>
                  <div className="text-xs text-stone-500 dark:text-stone-400 font-medium mt-0.5 flex items-center justify-center lg:justify-start gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                    Pengalaman
                  </div>
                </div>

                <div className="p-2">
                  <div className="text-2xl sm:text-3xl font-extrabold font-serif text-stone-900 dark:text-white">
                    {stats.partnerVendors}
                  </div>
                  <div className="text-xs text-stone-500 dark:text-stone-400 font-medium mt-0.5">
                    Mitra Terkurasi
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Hero Imagery (Optimized LCP with next/image) */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Outer decorative border with golden accents */}
              <div className="relative rounded-[2.5rem] p-2.5 bg-gradient-to-tr from-amber-200 via-rose-200 to-amber-100 dark:from-stone-800 dark:via-rose-950 dark:to-stone-800 shadow-2xl">
                <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden bg-stone-100">
                  <Image
                    src={
                      cmsHero?.heroImage ||
                      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85"
                    }
                    alt="Dekorasi pelaminan megah Mahligai Cinta Wedding Atelier"
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 40vw"
                    className="object-cover object-center transform hover:scale-105 transition-transform duration-700"
                  />
                  {/* Subtle inner gradient shadow */}
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950/60 via-transparent to-transparent pointer-events-none" />

                  {/* Floating badge inside image */}
                  <div className="absolute bottom-5 left-5 right-5 p-4 rounded-2xl bg-white/90 dark:bg-stone-900/90 backdrop-blur-md shadow-lg border border-white/50 dark:border-stone-700/50 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-rose-500 text-white flex items-center justify-center font-bold text-lg font-serif">
                      M
                    </div>
                    <div>
                      <div className="text-xs font-bold text-stone-900 dark:text-white">
                        Koleksi Eksklusif 2026/2027
                      </div>
                      <div className="text-[11px] text-stone-500 dark:text-stone-400">
                        Dekorasi Pelaminan & Wedding Planning Lengkap
                      </div>
                    </div>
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
