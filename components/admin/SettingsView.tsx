"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Settings, Landmark, MessageSquare, History, Save, Plus, Trash2, CheckCircle2 } from "lucide-react";
import { formatDateTimeId } from "@/lib/admin-utils";
import { saveSystemSettingAction } from "@/app/admin/actions";

export interface BankAccountItem {
  bank: string;
  accountNumber: string;
  accountName: string;
  isPrimary: boolean;
}

export interface WaTemplatesData {
  paymentReminder: string;
  surveyReminder: string;
  bookingConfirmation: string;
}

export interface AuditLogRow {
  id: string;
  userName: string;
  action: string;
  details: string | null;
  createdAt: string;
}

export function SettingsView({
  initialBanks,
  initialTemplates,
  auditLogs,
}: {
  initialBanks: BankAccountItem[];
  initialTemplates: WaTemplatesData;
  auditLogs: AuditLogRow[];
}) {
  const router = useRouter();
  const [banks, setBanks] = useState<BankAccountItem[]>(initialBanks);
  const [templates, setTemplates] = useState<WaTemplatesData>(initialTemplates);
  const [newBank, setNewBank] = useState("");
  const [newAccNo, setNewAccNo] = useState("");
  const [newAccName, setNewAccName] = useState("PT Mahligai Cinta Atelier");
  const [savedFlag, setSavedFlag] = useState(false);

  const saveBanks = async (updated: BankAccountItem[]) => {
    setBanks(updated);
    await saveSystemSettingAction("bank_accounts", JSON.stringify(updated));
    setSavedFlag(true);
    setTimeout(() => setSavedFlag(false), 2500);
    router.refresh();
  };

  const saveTemplates = async (e: React.FormEvent) => {
    e.preventDefault();
    await saveSystemSettingAction("wa_templates", JSON.stringify(templates));
    setSavedFlag(true);
    setTimeout(() => setSavedFlag(false), 2500);
    router.refresh();
  };

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-5 flex items-center justify-between">
        <div>
          <h2 className="font-serif text-xl font-bold flex items-center gap-2">
            <Settings className="w-5 h-5 text-rose-600" />
            Pengaturan Sistem & Audit Trail
          </h2>
          <p className="text-xs text-stone-500">
            Atur rekening pembayaran resmi, templat pengingat WhatsApp/Email, dan pantau aktivitas admin.
          </p>
        </div>
        {savedFlag && (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold">
            <CheckCircle2 className="w-4 h-4" /> Konfigurasi Tersimpan
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Rekening Pembayaran */}
        <div className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-5 space-y-4">
          <h3 className="font-serif text-base font-bold flex items-center gap-2">
            <Landmark className="w-4 h-4 text-amber-600" />
            Rekening Pembayaran Resmi
          </h3>

          <div className="space-y-2.5">
            {banks.map((b, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-xl bg-stone-50 dark:bg-stone-800/50 border border-stone-200 dark:border-stone-800 flex items-center justify-between text-xs"
              >
                <div>
                  <div className="font-bold text-stone-900 dark:text-white">
                    {b.bank} — <span className="font-mono">{b.accountNumber}</span>
                  </div>
                  <div className="text-stone-500">a.n. {b.accountName}</div>
                </div>
                <button
                  onClick={() => saveBanks(banks.filter((_, i) => i !== idx))}
                  className="p-1.5 text-stone-400 hover:text-rose-600"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>

          <form
            onSubmit={async (e) => {
              e.preventDefault();
              await saveBanks([
                ...banks,
                {
                  bank: newBank,
                  accountNumber: newAccNo,
                  accountName: newAccName,
                  isPrimary: banks.length === 0,
                },
              ]);
              setNewBank("");
              setNewAccNo("");
            }}
            className="grid grid-cols-1 sm:grid-cols-12 gap-2 pt-2 border-t text-xs"
          >
            <input
              type="text"
              required
              placeholder="Bank (BCA)"
              value={newBank}
              onChange={(e) => setNewBank(e.target.value)}
              className="sm:col-span-3 px-3 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border"
            />
            <input
              type="text"
              required
              placeholder="No. Rekening"
              value={newAccNo}
              onChange={(e) => setNewAccNo(e.target.value)}
              className="sm:col-span-4 px-3 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border"
            />
            <input
              type="text"
              required
              placeholder="Atas Nama"
              value={newAccName}
              onChange={(e) => setNewAccName(e.target.value)}
              className="sm:col-span-3 px-3 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border"
            />
            <button type="submit" className="sm:col-span-2 py-2 rounded-xl bg-stone-900 text-white font-semibold inline-flex items-center justify-center gap-1">
              <Plus className="w-3.5 h-3.5" /> Add
            </button>
          </form>
        </div>

        {/* Template Pesan WhatsApp */}
        <form
          onSubmit={saveTemplates}
          className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-5 space-y-3 text-xs"
        >
          <h3 className="font-serif text-base font-bold flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-emerald-600" />
            Template Pesan Pengingat WhatsApp / Email
          </h3>
          <div>
            <label className="font-semibold">Pengingat Jatuh Tempo Termin</label>
            <textarea
              rows={2}
              value={templates.paymentReminder}
              onChange={(e) =>
                setTemplates({ ...templates, paymentReminder: e.target.value })
              }
              className="w-full mt-1 px-3 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border"
            />
          </div>
          <div>
            <label className="font-semibold">Pengingat Jadwal Survei / Fitting</label>
            <textarea
              rows={2}
              value={templates.surveyReminder}
              onChange={(e) =>
                setTemplates({ ...templates, surveyReminder: e.target.value })
              }
              className="w-full mt-1 px-3 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border"
            />
          </div>
          <div>
            <label className="font-semibold">Konfirmasi Verifikasi Pembayaran</label>
            <textarea
              rows={2}
              value={templates.bookingConfirmation}
              onChange={(e) =>
                setTemplates({ ...templates, bookingConfirmation: e.target.value })
              }
              className="w-full mt-1 px-3 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border"
            />
          </div>
          <button type="submit" className="px-5 py-2 rounded-xl bg-rose-600 text-white font-semibold inline-flex items-center gap-1.5">
            <Save className="w-3.5 h-3.5" /> Simpan Template
          </button>
        </form>
      </div>

      {/* Audit Trail Log */}
      <div className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-5 space-y-4">
        <h3 className="font-serif text-base font-bold flex items-center gap-2">
          <History className="w-4 h-4 text-blue-600" />
          Log Aktivitas Admin (Audit Trail)
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-stone-50 dark:bg-stone-800/60 border-b border-stone-200 dark:border-stone-800 text-stone-500">
              <tr>
                <th className="p-3">Waktu</th>
                <th className="p-3">Pelaku (Admin / Staff)</th>
                <th className="p-3">Aksi</th>
                <th className="p-3">Detail Aktivitas</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 dark:divide-stone-800">
              {auditLogs.map((log) => (
                <tr key={log.id}>
                  <td className="p-3 text-stone-400 whitespace-nowrap">
                    {formatDateTimeId(log.createdAt)}
                  </td>
                  <td className="p-3 font-semibold">{log.userName}</td>
                  <td className="p-3">
                    <span className="px-2 py-0.5 rounded bg-stone-100 dark:bg-stone-800 font-mono text-[10px] font-bold">
                      {log.action}
                    </span>
                  </td>
                  <td className="p-3 text-stone-600 dark:text-stone-300">{log.details}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
