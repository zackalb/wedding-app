import { siteConfig } from "@/config/site";
import { CheckCircle2, CalendarCheck, Lock, Smartphone, Sparkles, ArrowRight } from "lucide-react";

export function ProcessTimeline() {
  const icons = [
    <CalendarCheck key="1" className="w-6 h-6 text-rose-600 dark:text-rose-400" />,
    <Lock key="2" className="w-6 h-6 text-amber-600 dark:text-amber-400" />,
    <Smartphone key="3" className="w-6 h-6 text-blue-600 dark:text-blue-400" />,
    <Sparkles key="4" className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />,
  ];

  return (
    <section id="alur-pesan" className="py-20 md:py-28 bg-stone-50/80 dark:bg-stone-900/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-900/50 text-rose-700 dark:text-rose-300 text-xs font-semibold tracking-wider uppercase mb-3">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Langkah Mudah & Transparan
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-stone-900 dark:text-white tracking-tight">
            Alur Pemesanan & Pembayaran Termin
          </h2>
          <p className="mt-3 text-base text-stone-600 dark:text-stone-300">
            Dari penentuan tanggal hingga pesta resepsi, proses kerja kami terstruktur dan terlindungi kontrak resmi.
          </p>
        </div>

        {/* 4-Step Stepper Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {siteConfig.processSteps.map((step, idx) => (
            <div
              key={step.step}
              className="bg-white dark:bg-stone-900 rounded-3xl p-6 sm:p-7 border border-stone-200 dark:border-stone-800 shadow-sm relative flex flex-col justify-between hover:border-rose-300 dark:hover:border-rose-900 transition-all duration-300"
            >
              <div>
                {/* Step Badge & Icon */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-stone-100 dark:bg-stone-800 flex items-center justify-center">
                    {icons[idx]}
                  </div>
                  <span className="font-serif text-3xl font-extrabold text-stone-200 dark:text-stone-800">
                    0{step.step}
                  </span>
                </div>

                <div className="text-[11px] font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400 mb-1">
                  {step.subtitle}
                </div>
                <h3 className="font-serif text-lg font-bold text-stone-900 dark:text-white leading-snug">
                  {step.title}
                </h3>
                <p className="mt-3 text-xs sm:text-sm text-stone-500 dark:text-stone-400 leading-relaxed">
                  {step.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-stone-100 dark:border-stone-800 flex items-center justify-between text-xs text-stone-400 font-semibold">
                <span>{step.tag}</span>
                {idx < 3 && (
                  <ArrowRight className="w-4 h-4 text-stone-300 dark:text-stone-700 hidden lg:block" />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
