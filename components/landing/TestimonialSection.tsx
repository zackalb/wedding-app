import Image from "next/image";
import { TestimonialItem } from "@/types/landing";
import { Star, Quote, Heart } from "lucide-react";

interface TestimonialSectionProps {
  testimonials: TestimonialItem[];
}

export function TestimonialSection({ testimonials }: TestimonialSectionProps) {
  return (
    <section id="testimoni" className="py-20 md:py-28 bg-stone-50/70 dark:bg-stone-900/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-900/50 text-rose-700 dark:text-rose-300 text-xs font-semibold tracking-wider uppercase mb-3">
            <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500" />
            Kisah Bahagia
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-stone-900 dark:text-white tracking-tight">
            Apa Kata Para Pasangan Pengantin
          </h2>
          <p className="mt-3 text-base text-stone-600 dark:text-stone-300">
            Kebahagiaan dan ketenangan Anda adalah tolok ukur kesuksesan tertinggi bagi seluruh tim kami.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testi) => (
            <div
              key={testi.id}
              className="bg-white dark:bg-stone-900 rounded-3xl p-6 sm:p-8 border border-stone-200 dark:border-stone-800 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between relative group"
            >
              {/* Event Photo Preview on Top */}
              <div>
                <div className="relative aspect-[16/9] rounded-2xl overflow-hidden mb-5 bg-stone-100">
                  <Image
                    src={testi.photoUrl}
                    alt={`Pernikahan ${testi.coupleName}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950/60 to-transparent pointer-events-none" />
                  <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded-lg bg-black/50 backdrop-blur-md text-[10px] text-white font-medium">
                    {testi.eventDate}
                  </div>
                </div>

                {/* Stars Rating */}
                <div className="flex items-center gap-1 mb-3">
                  {Array.from({ length: testi.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>

                <Quote className="w-6 h-6 text-rose-200 dark:text-rose-950 mb-2" />

                <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 italic leading-relaxed">
                  &ldquo;{testi.comment}&rdquo;
                </p>
              </div>

              {/* Couple Info Footer */}
              <div className="pt-6 border-t border-stone-100 dark:border-stone-800 flex items-center gap-3 mt-6">
                <div className="relative w-10 h-10 rounded-full overflow-hidden bg-stone-200">
                  <Image
                    src={testi.avatarUrl}
                    alt={testi.coupleName}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h4 className="font-serif text-sm font-bold text-stone-900 dark:text-white">
                    {testi.coupleName}
                  </h4>
                  <p className="text-[11px] text-rose-600 dark:text-rose-400 font-medium">
                    {testi.packageName}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
