import type { BookingStatus } from "@/lib/generated/prisma/enums";

export const BOOKING_STATUS_META: Record<
  string,
  { label: string; colorClass: string; dotClass: string; order: number }
> = {
  LEAD: {
    label: "Inquiry / Lead",
    colorClass: "bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700",
    dotClass: "bg-slate-500",
    order: 1,
  },
  SURVEY: {
    label: "Survei",
    colorClass: "bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-950/60 dark:text-purple-300 dark:border-purple-800",
    dotClass: "bg-purple-500",
    order: 2,
  },
  DP_LOCKED: {
    label: "DP / Lock Tanggal",
    colorClass: "bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800",
    dotClass: "bg-amber-500",
    order: 3,
  },
  IN_PROGRESS: {
    label: "Persiapan",
    colorClass: "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/60 dark:text-blue-300 dark:border-blue-800",
    dotClass: "bg-blue-500",
    order: 4,
  },
  WEDDING_DAY: {
    label: "Hari-H",
    colorClass: "bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800",
    dotClass: "bg-rose-500",
    order: 5,
  },
  COMPLETED: {
    label: "Selesai",
    colorClass: "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800",
    dotClass: "bg-emerald-500",
    order: 6,
  },
  CANCELLED: {
    label: "Batal",
    colorClass: "bg-red-50 text-red-700 border-red-200 dark:bg-red-950/60 dark:text-red-300 dark:border-red-800",
    dotClass: "bg-red-500",
    order: 7,
  },
  CONFIRMED: {
    label: "Terkonfirmasi",
    colorClass: "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800",
    dotClass: "bg-emerald-500",
    order: 3,
  },
  PENDING: {
    label: "Menunggu Verifikasi",
    colorClass: "bg-orange-50 text-orange-700 border-orange-200 dark:bg-orange-950/60 dark:text-orange-300 dark:border-orange-800",
    dotClass: "bg-orange-500",
    order: 1,
  },
};

export const PIPELINE_STATUSES: BookingStatus[] = [
  "LEAD",
  "SURVEY",
  "DP_LOCKED",
  "IN_PROGRESS",
  "WEDDING_DAY",
  "COMPLETED",
  "CANCELLED",
];

export function formatIdr(value: number | string | null | undefined): string {
  const num = Number(value ?? 0);
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(isNaN(num) ? 0 : num);
}

export function formatShortDate(dateInput: Date | string | null | undefined): string {
  if (!dateInput) return "-";
  const d = typeof dateInput === "string" ? new Date(dateInput) : dateInput;
  if (isNaN(d.getTime())) return "-";
  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(d);
}

export function formatDateInput(dateInput: Date | string | null | undefined): string {
  if (!dateInput) return "";
  const d = typeof dateInput === "string" ? new Date(dateInput) : dateInput;
  if (isNaN(d.getTime())) return "";
  return d.toISOString().split("T")[0];
}

export function formatDateTimeId(dateInput: Date | string | null | undefined): string {
  if (!dateInput) return "-";
  const d = typeof dateInput === "string" ? new Date(dateInput) : dateInput;
  if (isNaN(d.getTime())) return "-";
  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(d);
}

export function buildWaLink(phone: string, text: string): string {
  const cleaned = phone.replace(/[^\d]/g, "");
  const normalized = cleaned.startsWith("0")
    ? `62${cleaned.slice(1)}`
    : cleaned.startsWith("62")
    ? cleaned
    : `62${cleaned}`;
  return `https://wa.me/${normalized}?text=${encodeURIComponent(text)}`;
}
