import { siteConfig } from "@/config/site";
import { MessageCircle, Calendar, Sparkles, PhoneCall } from "lucide-react";

export function CtaBanner() {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-r from-stone-900 via-rose-950 to-stone-900 text-white relative overflow-hidden">
      {/* Decorative Blur Circles */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-rose-500/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-amber-500/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-rose-500/20 border border-rose-500/30 text-rose-300 text-xs font-semibold tracking-wider uppercase mb-6">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          Konsultasi Gratis 1-on-1
        </div>

        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-tight">
          Siap Merancang Hari Bahagia Anda{" "}
          <span className="italic font-serif bg-gradient-to-r from-amber-300 via-rose-200 to-amber-300 bg-clip-text text-transparent">
            Tanpa Beban & Rasa Khawatir?
          </span>
        </h2>

        <p className="mt-4 text-sm sm:text-base text-stone-300 max-w-2xl mx-auto leading-relaxed">
          Diskusikan konsep impian, venue, hingga perhitungan anggaran terbaik bersama Wedding Planner kami di atelier kami atau via Zoom konsultasi privat.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
          <a
            href={`https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
              "Halo Mahligai Cinta, saya ingin menjadwalkan konsultasi gratis dan survei tanggal pernikahan."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white font-bold text-sm shadow-xl shadow-emerald-500/20 hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Chat Konsultasi via WhatsApp</span>
          </a>

          <a
            href="#cek-tanggal"
            className="w-full sm:w-auto px-7 py-4 rounded-full bg-white/10 hover:bg-white/20 text-white font-semibold text-sm border border-white/20 backdrop-blur-md transition-all flex items-center justify-center gap-2"
          >
            <Calendar className="w-4 h-4 text-rose-300" />
            <span>Cek Ketersediaan Tanggal Dulu</span>
          </a>
        </div>

        {/* Operational info */}
        <div className="mt-8 text-xs text-stone-400 flex items-center justify-center gap-2">
          <PhoneCall className="w-3.5 h-3.5 text-emerald-400" />
          <span>Respon Cepat: {siteConfig.contact.operationalHours}</span>
        </div>
      </div>
    </section>
  );
}
