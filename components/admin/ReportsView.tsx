"use client";

import { useRouter } from "next/navigation";
import { BarChart3, Download, Printer, TrendingUp, DollarSign, CheckCircle2 } from "lucide-react";
import { formatIdr, formatShortDate } from "@/lib/admin-utils";
import { toggleVendorPaymentStatusAction } from "@/app/admin/actions";

export interface EventProfitRow {
  id: string;
  bookingCode: string;
  clientName: string;
  eventDate: string;
  revenue: number;
  vendorCost: number;
  commissionTotal: number;
  netProfit: number;
  marginPct: number;
}

export interface VendorCommissionRow {
  id: string;
  vendorName: string;
  role: string;
  bookingCode: string;
  clientName: string;
  agreedFee: number;
  commission: number;
  paymentStatus: string;
}

export function ReportsView({
  eventProfits,
  commissions,
}: {
  eventProfits: EventProfitRow[];
  commissions: VendorCommissionRow[];
}) {
  const router = useRouter();

  const totalRevenue = eventProfits.reduce((s, e) => s + e.revenue, 0);
  const totalVendorCost = eventProfits.reduce((s, e) => s + e.vendorCost, 0);
  const totalNetProfit = eventProfits.reduce((s, e) => s + e.netProfit, 0);
  const totalCommission = commissions.reduce((s, c) => s + c.commission, 0);

  const exportCsv = () => {
    const headers = [
      "Kode Booking",
      "Klien",
      "Tanggal Acara",
      "Pemasukan",
      "Biaya Vendor",
      "Margin Profit",
      "Persentase (%)",
    ];
    const rows = eventProfits.map((e) => [
      e.bookingCode,
      `"${e.clientName}"`,
      e.eventDate.split("T")[0],
      e.revenue,
      e.vendorCost,
      e.netProfit,
      e.marginPct,
    ]);
    const csv = "\uFEFF" + [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `laporan-keuangan-wo-${new Date().toISOString().split("T")[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Header & Exports */}
      <div className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 print:hidden">
        <div>
          <h2 className="font-serif text-xl font-bold flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-rose-600" />
            Laporan Keuangan & Bagi Hasil Vendor
          </h2>
          <p className="text-xs text-stone-500">
            Analisis pemasukan vs biaya operasional per acara serta rekapitulasi komisi mitra vendor.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={exportCsv}
            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold inline-flex items-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5" /> Export Excel (CSV)
          </button>
          <button
            onClick={() => window.print()}
            className="px-4 py-2 rounded-xl bg-stone-900 dark:bg-white text-white dark:text-stone-900 text-xs font-semibold inline-flex items-center gap-1.5"
          >
            <Printer className="w-3.5 h-3.5" /> Cetak / PDF
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-stone-900 p-5 rounded-2xl border border-stone-200 dark:border-stone-800">
          <div className="text-xs text-stone-500">Total Nilai Proyek</div>
          <div className="font-serif text-2xl font-bold mt-1">{formatIdr(totalRevenue)}</div>
        </div>
        <div className="bg-white dark:bg-stone-900 p-5 rounded-2xl border border-stone-200 dark:border-stone-800">
          <div className="text-xs text-stone-500">Total Beban Vendor & Kru</div>
          <div className="font-serif text-2xl font-bold text-amber-600 mt-1">
            {formatIdr(totalVendorCost)}
          </div>
        </div>
        <div className="bg-white dark:bg-stone-900 p-5 rounded-2xl border border-stone-200 dark:border-stone-800">
          <div className="text-xs text-stone-500 flex items-center gap-1">
            <TrendingUp className="w-3.5 h-3.5 text-emerald-500" /> Estimasi Profit Bersih
          </div>
          <div className="font-serif text-2xl font-bold text-emerald-600 mt-1">
            {formatIdr(totalNetProfit)}
          </div>
        </div>
        <div className="bg-white dark:bg-stone-900 p-5 rounded-2xl border border-stone-200 dark:border-stone-800">
          <div className="text-xs text-stone-500 flex items-center gap-1">
            <DollarSign className="w-3.5 h-3.5 text-rose-500" /> Total Komisi Vendor
          </div>
          <div className="font-serif text-2xl font-bold text-rose-600 mt-1">
            {formatIdr(totalCommission)}
          </div>
        </div>
      </div>

      {/* Pemasukan vs Biaya Operasional per Acara */}
      <div className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-5 space-y-4">
        <h3 className="font-serif text-base font-bold">Margin Profit Per Event</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-stone-50 dark:bg-stone-800/60 border-b border-stone-200 dark:border-stone-800 text-stone-500">
              <tr>
                <th className="p-3.5">Acara / Klien</th>
                <th className="p-3.5">Tanggal</th>
                <th className="p-3.5 text-right">Pemasukan</th>
                <th className="p-3.5 text-right">Biaya Vendor</th>
                <th className="p-3.5 text-right">Profit Bersih</th>
                <th className="p-3.5 text-right">Margin</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 dark:divide-stone-800">
              {eventProfits.map((row) => (
                <tr key={row.id}>
                  <td className="p-3.5">
                    <span className="font-mono font-bold text-rose-600 mr-2">#{row.bookingCode}</span>
                    <span className="font-semibold">{row.clientName}</span>
                  </td>
                  <td className="p-3.5 text-stone-500">{formatShortDate(row.eventDate)}</td>
                  <td className="p-3.5 text-right font-semibold">{formatIdr(row.revenue)}</td>
                  <td className="p-3.5 text-right text-amber-600">{formatIdr(row.vendorCost)}</td>
                  <td className="p-3.5 text-right font-bold text-emerald-600">
                    {formatIdr(row.netProfit)}
                  </td>
                  <td className="p-3.5 text-right">
                    <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 font-bold text-[11px]">
                      {row.marginPct}%
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Rekap Komisi Vendor */}
      <div className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-5 space-y-4">
        <h3 className="font-serif text-base font-bold">Rekap Bagi Hasil & Komisi Vendor</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-stone-50 dark:bg-stone-800/60 border-b border-stone-200 dark:border-stone-800 text-stone-500">
              <tr>
                <th className="p-3.5">Nama Vendor / Kru</th>
                <th className="p-3.5">Peran</th>
                <th className="p-3.5">Acara Terkait</th>
                <th className="p-3.5 text-right">Tarif Kontrak</th>
                <th className="p-3.5 text-right">Komisi WO</th>
                <th className="p-3.5 text-right">Status Bayar</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 dark:divide-stone-800">
              {commissions.map((c) => (
                <tr key={c.id}>
                  <td className="p-3.5 font-bold">{c.vendorName}</td>
                  <td className="p-3.5">{c.role}</td>
                  <td className="p-3.5 text-stone-500">
                    #{c.bookingCode} ({c.clientName})
                  </td>
                  <td className="p-3.5 text-right font-semibold">{formatIdr(c.agreedFee)}</td>
                  <td className="p-3.5 text-right font-semibold text-rose-600">
                    {formatIdr(c.commission)}
                  </td>
                  <td className="p-3.5 text-right">
                    <button
                      onClick={async () => {
                        await toggleVendorPaymentStatusAction(
                          c.id,
                          c.paymentStatus === "PAID" ? "UNPAID" : "PAID"
                        );
                        router.refresh();
                      }}
                      className={`px-3 py-1 rounded-full text-[11px] font-bold inline-flex items-center gap-1 ${
                        c.paymentStatus === "PAID"
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-amber-100 text-amber-800"
                      }`}
                    >
                      {c.paymentStatus === "PAID" && <CheckCircle2 className="w-3 h-3" />}
                      {c.paymentStatus === "PAID" ? "Lunas" : "Belum Cair"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
