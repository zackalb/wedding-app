import { PackageItem, AddOnItem, BudgetCalculationResult } from "@/types/landing";

/**
 * Format angka ke format mata uang Rupiah IDR
 */
export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Format tanggal ISO YYYY-MM-DD ke format Indonesia (e.g. "Sabtu, 14 Agustus 2027")
 */
export function formatTanggalIndonesia(dateString: string): string {
  try {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return dateString;
    return new Intl.DateTimeFormat("id-ID", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(date);
  } catch {
    return dateString;
  }
}

export interface CalculateBudgetParams {
  selectedPackage: PackageItem | null;
  guestCount: number;
  selectedAddOnIds: string[];
  availableAddOns: AddOnItem[];
  extraGuestRatePerPerson?: number; // default Rp 150.000 / tamu tambahan katering
}

/**
 * Fungsi kalkulasi anggaran pernikahan murni (pure function)
 * Menghitung harga paket dasar, selisih kapasitas tamu, dan add-on terpilih
 */
export function calculateWeddingBudget({
  selectedPackage,
  guestCount,
  selectedAddOnIds,
  availableAddOns,
  extraGuestRatePerPerson = 150000,
}: CalculateBudgetParams): BudgetCalculationResult {
  if (!selectedPackage) {
    return {
      basePrice: 0,
      extraGuestCost: 0,
      addOnsTotal: 0,
      totalEstimate: 0,
      downPaymentEstimate: 0,
      breakdown: [],
    };
  }

  const basePrice = Number(selectedPackage.price);
  const baselineGuests = selectedPackage.guestCapacity;

  // Hitung kelebihan tamu jika ada
  let extraGuestCost = 0;
  if (guestCount > baselineGuests) {
    const extraGuests = guestCount - baselineGuests;
    extraGuestCost = extraGuests * extraGuestRatePerPerson;
  }

  // Hitung add-on terpilih
  const selectedAddOns = availableAddOns.filter((addon) =>
    selectedAddOnIds.includes(addon.id)
  );
  const addOnsTotal = selectedAddOns.reduce(
    (sum, addon) => sum + Number(addon.price),
    0
  );

  const totalEstimate = basePrice + extraGuestCost + addOnsTotal;
  const downPaymentEstimate = Math.round(totalEstimate * 0.3); // 30% DP

  const breakdown: BudgetCalculationResult["breakdown"] = [
    {
      label: `Paket Utama: ${selectedPackage.name}`,
      amount: basePrice,
      detail: `Termasuk kapasitas hingga ${baselineGuests} tamu undangan`,
    },
  ];

  if (extraGuestCost > 0) {
    const extraGuests = guestCount - baselineGuests;
    breakdown.push({
      label: `Penyesuaian Katering (+${extraGuests} tamu)`,
      amount: extraGuestCost,
      detail: `@ ${formatRupiah(extraGuestRatePerPerson)} / tamu`,
    });
  }

  selectedAddOns.forEach((addon) => {
    breakdown.push({
      label: `Add-On: ${addon.name}`,
      amount: Number(addon.price),
      detail: `Kategori: ${addon.category} (${addon.unit})`,
    });
  });

  return {
    basePrice,
    extraGuestCost,
    addOnsTotal,
    totalEstimate,
    downPaymentEstimate,
    breakdown,
  };
}

/**
 * Membuat tautan WhatsApp dengan pesan terformat berisi rincian estimasi
 */
export function buildWhatsAppEstimateUrl({
  whatsappNumber,
  selectedPackage,
  guestCount,
  selectedAddOnIds,
  availableAddOns,
  calculation,
}: {
  whatsappNumber: string;
  selectedPackage: PackageItem;
  guestCount: number;
  selectedAddOnIds: string[];
  availableAddOns: AddOnItem[];
  calculation: BudgetCalculationResult;
}): string {
  const selectedAddOns = availableAddOns.filter((a) =>
    selectedAddOnIds.includes(a.id)
  );

  let message = `Halo Mahligai Cinta Wedding Atelier! 👋\n\n`;
  message += `Saya tertarik untuk konsultasi estimasi paket pernikahan:\n`;
  message += `━━━━━━━━━━━━━━━━━━━━━\n`;
  message += `💍 *Paket Pilihan*: ${selectedPackage.name} (${selectedPackage.theme})\n`;
  message += `👥 *Estimasi Tamu*: ${guestCount} orang (Paket dasar: ${selectedPackage.guestCapacity})\n`;

  if (selectedAddOns.length > 0) {
    message += `✨ *Add-On Tambahan*:\n`;
    selectedAddOns.forEach((a) => {
      message += `  • ${a.name} (${formatRupiah(Number(a.price))})\n`;
    });
  }

  message += `━━━━━━━━━━━━━━━━━━━━━\n`;
  message += `💰 *Estimasi Total*: ${formatRupiah(calculation.totalEstimate)}\n`;
  message += `💳 *Estimasi DP (30%)*: ${formatRupiah(calculation.downPaymentEstimate)}\n\n`;
  message += `Mohon info jadwal konsultasi dan ketersediaan tanggal terdekat. Terima kasih! 🙏`;

  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}
