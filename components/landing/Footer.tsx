"use client";

import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Sparkles, MapPin, Clock, Phone, Mail, Lock } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-stone-950 text-stone-300 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand & Address Column (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-amber-500 via-rose-500 to-amber-400 p-[2px]">
                <div className="w-full h-full bg-stone-950 rounded-full flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-rose-400" />
                </div>
              </div>
              <div>
                <span className="font-serif text-lg font-bold text-white leading-none block">
                  {siteConfig.name}
                </span>
                <span className="text-[10px] tracking-widest uppercase font-semibold text-rose-400">
                  Wedding Atelier & Organizer
                </span>
              </div>
            </div>

            <p className="text-xs text-stone-400 leading-relaxed max-w-sm">
              {siteConfig.description}
            </p>

            <div className="space-y-2 text-xs pt-2">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-rose-400 flex-shrink-0 mt-0.5" />
                <span>
                  {siteConfig.contact.address}{" "}
                  <a
                    href={siteConfig.contact.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-amber-400 underline hover:text-amber-300 ml-1"
                  >
                    (Buka Peta Google)
                  </a>
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-rose-400 flex-shrink-0" />
                <span>{siteConfig.contact.operationalHours}</span>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-rose-400 flex-shrink-0" />
                <span>{siteConfig.contact.phone}</span>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-rose-400 flex-shrink-0" />
                <span>{siteConfig.contact.email}</span>
              </div>
            </div>
          </div>

          {/* Quick Links Column (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-serif text-sm font-bold text-white uppercase tracking-wider">
              Navigasi Halaman
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#paket" className="hover:text-rose-400 transition-colors">
                  Katalog Paket Wedding
                </a>
              </li>
              <li>
                <a href="#kalkulator" className="hover:text-rose-400 transition-colors">
                  Mini Kalkulator Budget
                </a>
              </li>
              <li>
                <a href="#galeri" className="hover:text-rose-400 transition-colors">
                  Galeri Portofolio Dekorasi
                </a>
              </li>
              <li>
                <a href="#alur-pesan" className="hover:text-rose-400 transition-colors">
                  Alur Pemesanan & Termin
                </a>
              </li>
              <li>
                <a href="#aplikasi" className="hover:text-rose-400 transition-colors">
                  Aplikasi Mobile Klien
                </a>
              </li>
              <li>
                <a href="#testimoni" className="hover:text-rose-400 transition-colors">
                  Testimoni Pasangan
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-rose-400 transition-colors">
                  FAQ & Kebijakan Reschedule
                </a>
              </li>
            </ul>
          </div>

          {/* System & Portal Access (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="font-serif text-sm font-bold text-white uppercase tracking-wider">
              Ekosistem Mahligai Cinta
            </h4>
            <p className="text-xs text-stone-400 leading-relaxed">
              Didukung oleh sistem digital terintegrasi antara Web Admin untuk Wedding Planner dan Aplikasi Mobile Flutter untuk pengantin.
            </p>

            <div className="pt-2 flex flex-col gap-2">
              <Link
                href={siteConfig.links.adminPortal}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-stone-900 hover:bg-stone-800 text-stone-200 border border-stone-800 text-xs font-semibold transition-colors"
              >
                <Lock className="w-3.5 h-3.5 text-rose-400" />
                <span>Masuk ke Portal Admin Web</span>
              </Link>

              <div className="flex items-center gap-3 pt-2">
                <a
                  href={siteConfig.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-stone-900 border border-stone-800 flex items-center justify-center text-stone-400 hover:text-rose-400 transition-colors"
                  aria-label="Instagram"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-stone-800/80 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-500 gap-3">
          <div>
            &copy; 2026 {siteConfig.name}. Seluruh Hak Cipta Dilindungi.
          </div>
          <div className="flex items-center gap-4">
            <span>Privasi & Kebijakan</span>
            <span>Syarat & Ketentuan SPK</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
