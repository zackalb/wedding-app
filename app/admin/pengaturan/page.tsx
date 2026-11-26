import { connection } from "next/server";
import { prisma } from "@/lib/prisma";
import {
  SettingsView,
  BankAccountItem,
  WaTemplatesData,
} from "@/components/admin/SettingsView";

export default async function AdminPengaturanPage() {
  await connection();

  const [bankSetting, waSetting, dbLogs] = await Promise.all([
    prisma.systemSetting.findUnique({ where: { key: "bank_accounts" } }),
    prisma.systemSetting.findUnique({ where: { key: "wa_templates" } }),
    prisma.auditLog.findMany({ orderBy: { createdAt: "desc" }, take: 30 }),
  ]);

  let initialBanks: BankAccountItem[] = [
    {
      bank: "BCA",
      accountNumber: "5400-8899-123",
      accountName: "PT Mahligai Cinta Atelier",
      isPrimary: true,
    },
  ];
  if (bankSetting?.value) {
    try {
      initialBanks = JSON.parse(bankSetting.value);
    } catch {
      // fallback
    }
  }

  let initialTemplates: WaTemplatesData = {
    paymentReminder:
      "Halo Kak {clientName}, mengingatkan jatuh tempo {termName} sebesar {amount}.",
    surveyReminder:
      "Halo Kak {clientName}, mengingatkan jadwal survei besok bersama {picName}.",
    bookingConfirmation:
      "Terima kasih Kak {clientName}! Pembayaran Anda telah diverifikasi.",
  };
  if (waSetting?.value) {
    try {
      initialTemplates = { ...initialTemplates, ...JSON.parse(waSetting.value) };
    } catch {
      // fallback
    }
  }

  return (
    <SettingsView
      initialBanks={initialBanks}
      initialTemplates={initialTemplates}
      auditLogs={dbLogs.map((l) => ({
        id: l.id,
        userName: l.userName,
        action: l.action,
        details: l.details,
        createdAt: l.createdAt.toISOString(),
      }))}
    />
  );
}
