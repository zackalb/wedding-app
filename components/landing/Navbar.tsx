"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Sparkles, Menu, X, Calendar, MessageCircle, Lock } from "lucide-react";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Paket", href: "#paket" },
    { label: "Kalkulator", href: "#kalkulator" },
    { label: "Galeri", href: "#galeri" },
    { label: "Alur Pesan", href: "#alur-pesan" },
    { label: "Aplikasi", href: "#aplikasi" },
    { label: "Testimoni", href: "#testimoni" },
    { label: "FAQ", href: "#faq" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/85 dark:bg-stone-950/85 backdrop-blur-md shadow-sm border-b border-rose-100/60 dark:border-stone-800/80 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo Brand */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-amber-600 via-rose-500 to-amber-400 p-[2px] shadow-sm">
              <div className="w-full h-full bg-white dark:bg-stone-900 rounded-full flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-rose-600 dark:text-rose-400 group-hover:rotate-12 transition-transform duration-300" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-lg sm:text-xl font-bold tracking-tight text-stone-900 dark:text-white leading-none">
                Mahligai Cinta
              </span>
              <span className="text-[10px] tracking-widest uppercase font-semibold text-rose-600 dark:text-rose-400">
                Wedding Atelier
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-stone-700 dark:text-stone-300 hover:text-rose-600 dark:hover:text-rose-400 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop Right CTAs */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href="#cek-tanggal"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-full bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 hover:bg-rose-100 dark:hover:bg-rose-900/50 transition-colors border border-rose-200/60 dark:border-rose-900/40"
            >
              <Calendar className="w-3.5 h-3.5" />
              Cek Tanggal
            </a>

            <a
              href={`https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
                "Halo Mahligai Cinta, saya ingin berkonsultasi mengenai paket pernikahan."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-full bg-stone-900 dark:bg-white text-white dark:text-stone-900 hover:bg-rose-600 dark:hover:bg-rose-200 transition-colors shadow-sm"
            >
              <MessageCircle className="w-3.5 h-3.5 text-emerald-400 dark:text-emerald-600" />
              Konsultasi
            </a>

            <Link
              href={siteConfig.links.adminPortal}
              className="inline-flex items-center gap-1 px-2.5 py-2 text-xs font-medium text-stone-500 hover:text-stone-900 dark:text-stone-400 dark:hover:text-white transition-colors"
              title="Portal Admin"
            >
              <Lock className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Admin</span>
            </Link>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex sm:hidden items-center gap-2">
            <a
              href="#cek-tanggal"
              className="px-2.5 py-1.5 text-xs font-medium rounded-full bg-rose-50 text-rose-700 border border-rose-200"
            >
              Cek Tanggal
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="sm:hidden mt-3 pt-3 pb-4 border-t border-rose-100 dark:border-stone-800 bg-white/95 dark:bg-stone-900/95 backdrop-blur-lg rounded-2xl p-4 shadow-xl animate-in slide-in-from-top-4 duration-200">
            <div className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2 rounded-lg text-sm font-medium text-stone-800 dark:text-stone-200 hover:bg-rose-50 dark:hover:bg-stone-800 hover:text-rose-600"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-3 border-t border-stone-100 dark:border-stone-800 flex flex-col gap-2">
                <a
                  href={`https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
                    "Halo Mahligai Cinta, saya ingin berkonsultasi mengenai paket pernikahan."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full text-center py-2.5 text-sm font-semibold rounded-xl bg-stone-900 text-white flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-400" />
                  Konsultasi via WhatsApp
                </a>
                <Link
                  href={siteConfig.links.adminPortal}
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-center py-2 text-xs font-medium text-stone-500 hover:text-stone-800"
                >
                  Login ke Web Admin
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
