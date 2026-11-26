"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  CalendarDays,
  ClipboardList,
  CalendarClock,
  Sparkles,
  Package,
  Image as ImageIcon,
  Boxes,
  BadgeCheck,
  Receipt,
  BarChart3,
  Users,
  Briefcase,
  Globe,
  ShieldCheck,
  Settings,
  Menu,
  X,
  ExternalLink,
  Bell,
  LogOut,
  ChevronRight,
} from "lucide-react";

interface NavItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: number;
}

interface NavGroup {
  title: string;
  items: NavItem[];
}

interface AdminShellProps {
  children: React.ReactNode;
  pendingPaymentsCount?: number;
  upcomingAlertsCount?: number;
}

export function AdminShell({
  children,
  pendingPaymentsCount = 0,
  upcomingAlertsCount = 0,
}: AdminShellProps) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navGroups: NavGroup[] = [
    {
      title: "Utama",
      items: [
        { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
        { label: "Kalender Jadwal", href: "/admin/kalender", icon: CalendarDays },
      ],
    },
    {
      title: "Transaksi & Event",
      items: [
        { label: "Daftar Pesanan", href: "/admin/pesanan", icon: ClipboardList },
        { label: "Jadwal Survei & Fitting", href: "/admin/jadwal", icon: CalendarClock },
        { label: "Proyek Hari-H", href: "/admin/proyek", icon: Sparkles },
      ],
    },
    {
      title: "Katalog & Aset",
      items: [
        { label: "Paket & Layanan", href: "/admin/paket", icon: Package },
        { label: "Galeri Tema", href: "/admin/galeri", icon: ImageIcon },
        { label: "Inventaris Properti", href: "/admin/inventaris", icon: Boxes },
      ],
    },
    {
      title: "Keuangan",
      items: [
        {
          label: "Verifikasi Bayar",
          href: "/admin/verifikasi-bayar",
          icon: BadgeCheck,
          badge: pendingPaymentsCount > 0 ? pendingPaymentsCount : undefined,
        },
        { label: "Tagihan & Termin", href: "/admin/tagihan", icon: Receipt },
        { label: "Laporan & Bagi Hasil", href: "/admin/laporan", icon: BarChart3 },
      ],
    },
    {
      title: "SDM & Klien",
      items: [
        { label: "Data Klien", href: "/admin/klien", icon: Users },
        { label: "Kru & Vendor", href: "/admin/vendor", icon: Briefcase },
      ],
    },
    {
      title: "Pengaturan",
      items: [
        { label: "CMS Landing Page", href: "/admin/cms", icon: Globe },
        { label: "Role & Akses", href: "/admin/users", icon: ShieldCheck },
        { label: "Pengaturan Sistem", href: "/admin/pengaturan", icon: Settings },
      ],
    },
  ];

  const isActive = (href: string) => {
    if (href === "/admin") return pathname === "/admin";
    return pathname.startsWith(href);
  };

  const currentTitle =
    navGroups.flatMap((g) => g.items).find((item) => isActive(item.href))?.label ||
    "Command Center";

  return (
    <div className="min-h-screen bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100 flex print:bg-white">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-stone-950/60 backdrop-blur-xs lg:hidden print:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-72 bg-white dark:bg-stone-900 border-r border-stone-200 dark:border-stone-800 flex flex-col transition-transform duration-200 ease-in-out lg:static lg:translate-x-0 print:hidden ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Brand Header */}
        <div className="h-16 px-5 border-b border-stone-200 dark:border-stone-800 flex items-center justify-between shrink-0">
          <Link href="/admin" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-rose-600 to-amber-500 text-white flex items-center justify-center shadow-sm">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="font-serif font-bold text-base leading-none text-stone-900 dark:text-white">
                Mahligai Cinta
              </div>
              <div className="text-[10px] font-semibold uppercase tracking-wider text-rose-600 dark:text-rose-400 mt-0.5">
                WO Admin Portal
              </div>
            </div>
          </Link>
          <button
            onClick={() => setSidebarOpen(false)}
            className="p-1.5 rounded-lg text-stone-500 hover:bg-stone-100 dark:hover:bg-stone-800 lg:hidden"
            aria-label="Tutup sidebar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Groups */}
        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
          {navGroups.map((group) => (
            <div key={group.title}>
              <div className="px-3 mb-1.5 text-[10px] font-bold uppercase tracking-widest text-stone-400 dark:text-stone-500">
                {group.title}
              </div>
              <div className="space-y-0.5">
                {group.items.map((item) => {
                  const active = isActive(item.href);
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setSidebarOpen(false)}
                      className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs sm:text-[13px] font-medium transition-all ${
                        active
                          ? "bg-rose-600 text-white shadow-sm shadow-rose-600/20"
                          : "text-stone-600 dark:text-stone-300 hover:bg-rose-50/70 dark:hover:bg-stone-800/80 hover:text-rose-700 dark:hover:text-rose-300"
                      }`}
                    >
                      <span className="flex items-center gap-2.5 truncate">
                        <Icon
                          className={`w-4 h-4 shrink-0 ${
                            active ? "text-white" : "text-stone-400 dark:text-stone-500"
                          }`}
                        />
                        <span className="truncate">{item.label}</span>
                      </span>
                      {item.badge !== undefined && (
                        <span
                          className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                            active
                              ? "bg-white text-rose-600"
                              : "bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300"
                          }`}
                        >
                          {item.badge}
                        </span>
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Bottom User & Landing Link */}
        <div className="p-3 border-t border-stone-200 dark:border-stone-800 space-y-2 shrink-0 bg-stone-50/60 dark:bg-stone-900/60">
          <Link
            href="/"
            target="_blank"
            className="flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium text-stone-600 dark:text-stone-300 hover:bg-white dark:hover:bg-stone-800 border border-stone-200/70 dark:border-stone-800 transition-colors"
          >
            <span>Lihat Website Publik</span>
            <ExternalLink className="w-3.5 h-3.5 text-stone-400" />
          </Link>
          <div className="flex items-center justify-between px-2 pt-1">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-full bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300 font-bold text-xs flex items-center justify-center shrink-0">
                SR
              </div>
              <div className="min-w-0">
                <div className="text-xs font-semibold truncate">Siti Rahmawati</div>
                <div className="text-[10px] text-stone-400 truncate">Super Admin WO</div>
              </div>
            </div>
            <Link
              href="/login"
              className="p-1.5 rounded-lg text-stone-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-stone-800 transition-colors"
              title="Keluar / Ganti Akun"
            >
              <LogOut className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Topbar */}
        <header className="h-16 bg-white/85 dark:bg-stone-900/85 backdrop-blur-md border-b border-stone-200 dark:border-stone-800 px-4 sm:px-6 flex items-center justify-between sticky top-0 z-30 print:hidden">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => setSidebarOpen(true)}
              className="p-2 rounded-xl border border-stone-200 dark:border-stone-800 text-stone-600 dark:text-stone-300 lg:hidden"
              aria-label="Buka menu navigasi"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-1.5 text-xs text-stone-400 min-w-0">
              <Link href="/admin" className="hover:text-stone-700 dark:hover:text-stone-200 hidden sm:inline">
                Admin
              </Link>
              <ChevronRight className="w-3.5 h-3.5 hidden sm:inline" />
              <h1 className="font-serif text-base sm:text-lg font-bold text-stone-900 dark:text-white truncate">
                {currentTitle}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/admin/verifikasi-bayar"
              className="relative p-2 rounded-xl border border-stone-200 dark:border-stone-800 hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-600 dark:text-stone-300 transition-colors"
              title="Notifikasi & Antrean Verifikasi"
            >
              <Bell className="w-4 h-4" />
              {(pendingPaymentsCount > 0 || upcomingAlertsCount > 0) && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-600 text-white text-[10px] font-bold flex items-center justify-center">
                  {pendingPaymentsCount + upcomingAlertsCount}
                </span>
              )}
            </Link>
            <Link
              href="/admin/pesanan"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-stone-900 dark:bg-white text-white dark:text-stone-900 text-xs font-semibold hover:bg-rose-600 dark:hover:bg-rose-200 transition-colors"
            >
              <span>+ Pesanan Baru</span>
            </Link>
          </div>
        </header>

        {/* Page Body */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1600px] w-full mx-auto print:p-0">
          {children}
        </main>
      </div>
    </div>
  );
}
