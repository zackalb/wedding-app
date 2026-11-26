import { connection } from "next/server";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Users, MessageCircle, Calendar, MapPin } from "lucide-react";
import { formatIdr, formatShortDate, buildWaLink, BOOKING_STATUS_META } from "@/lib/admin-utils";

export default async function AdminKlienPage() {
  await connection();

  const bookings = await prisma.booking.findMany({
    include: { package: true },
    orderBy: { eventDate: "asc" },
  });

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-xl font-bold flex items-center gap-2">
            <Users className="w-5 h-5 text-rose-600" />
            Database Pasangan Klien
          </h2>
          <p className="text-xs text-stone-500">
            Seluruh data kontak pasangan pengantin, venue, paket yang diambil, dan progres pembayaran.
          </p>
        </div>
        <Link
          href="/admin/pesanan"
          className="px-4 py-2 rounded-xl bg-stone-900 dark:bg-white text-white dark:text-stone-900 text-xs font-semibold"
        >
          Kelola di Daftar Pesanan
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {bookings.map((b) => {
          const meta = BOOKING_STATUS_META[b.status] || BOOKING_STATUS_META.LEAD;
          const remaining = Math.max(0, Number(b.totalAmount) - Number(b.totalPaid));
          return (
            <div
              key={b.id}
              className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-5 flex flex-col justify-between space-y-4 shadow-xs"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-rose-600">#{b.bookingCode}</span>
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${meta.colorClass}`}>
                    {meta.label}
                  </span>
                </div>
                <h3 className="font-serif text-lg font-bold text-stone-900 dark:text-white">
                  {b.clientName}
                </h3>
                <div className="space-y-1 text-xs text-stone-500">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-rose-500" />
                    <span>{formatShortDate(b.eventDate)}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-amber-500" />
                    <span>{b.venueName || "Venue Belum Final"}</span>
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-stone-50 dark:bg-stone-800/50 text-xs space-y-1">
                  <div className="flex justify-between">
                    <span className="text-stone-400">Paket:</span>
                    <span className="font-semibold text-right">{b.package?.name || "Custom"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-400">Sisa Tagihan:</span>
                    <span className={`font-bold ${remaining === 0 ? "text-emerald-600" : "text-rose-600"}`}>
                      {remaining === 0 ? "LUNAS" : formatIdr(remaining)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 pt-2 border-t border-stone-100 dark:border-stone-800">
                <a
                  href={buildWaLink(
                    b.clientPhone,
                    `Halo Kak ${b.clientName}, salam hangat dari tim Mahligai Cinta!`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5"
                >
                  <MessageCircle className="w-3.5 h-3.5" /> Hubungi WA
                </a>
                <Link
                  href={`/admin/proyek?booking=${b.id}`}
                  className="px-3.5 py-2 rounded-xl border border-stone-200 dark:border-stone-700 text-xs font-semibold"
                >
                  Workspace
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
