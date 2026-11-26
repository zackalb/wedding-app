"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ShieldCheck, Plus, Trash2, Mail, Phone } from "lucide-react";
import { saveUserAction, deleteUserAction } from "@/app/admin/actions";

export interface UserRow {
  id: string;
  name: string;
  email: string;
  role: string;
  phone: string | null;
}

const ROLE_META: Record<string, { label: string; badge: string; desc: string }> = {
  ADMIN: {
    label: "Admin (Full Access)",
    badge: "bg-rose-100 text-rose-700 border-rose-200",
    desc: "Akses penuh keuangan, MoU, RBAC, dan CMS.",
  },
  STAFF: {
    label: "Staff WO / Planner",
    badge: "bg-blue-100 text-blue-700 border-blue-200",
    desc: "Mengelola pesanan, jadwal survei, rundown, & checklist.",
  },
  VENDOR: {
    label: "Vendor / Kru Lapangan",
    badge: "bg-amber-100 text-amber-800 border-amber-200",
    desc: "Melihat rundown & unggah foto progres loading.",
  },
  CLIENT: {
    label: "Klien (Flutter App)",
    badge: "bg-emerald-100 text-emerald-700 border-emerald-200",
    desc: "Akses aplikasi mobile klien untuk termin & RSVP.",
  },
};

export function UsersView({ users }: { users: UserRow[] }) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("STAFF");
  const [phone, setPhone] = useState("");

  return (
    <div className="space-y-6">
      {/* RBAC Matrix Explanation */}
      <div className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-5 space-y-4">
        <div>
          <h2 className="font-serif text-xl font-bold flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-rose-600" />
            Manajemen User & Hak Akses (RBAC)
          </h2>
          <p className="text-xs text-stone-500">
            Kelola akun Admin, Staff WO, Vendor/Kru Lapangan, dan akun Klien Aplikasi Mobile.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {Object.entries(ROLE_META).map(([key, meta]) => (
            <div
              key={key}
              className="p-3.5 rounded-xl bg-stone-50 dark:bg-stone-800/50 border border-stone-200 dark:border-stone-800 text-xs space-y-1"
            >
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${meta.badge}`}>
                {meta.label}
              </span>
              <p className="text-[11px] text-stone-500 pt-1">{meta.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Form Tambah User */}
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            await saveUserAction({ name, email, role, phone });
            setName("");
            setEmail("");
            setPhone("");
            router.refresh();
          }}
          className="lg:col-span-4 bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-5 h-fit space-y-3 text-xs"
        >
          <h3 className="font-serif text-base font-bold flex items-center gap-2">
            <Plus className="w-4 h-4 text-rose-600" /> Tambah / Perbarui Akun
          </h3>
          <div>
            <label className="font-semibold">Nama Lengkap</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full mt-1 px-3 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700"
            />
          </div>
          <div>
            <label className="font-semibold">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full mt-1 px-3 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700"
            />
          </div>
          <div>
            <label className="font-semibold">Role Akses</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full mt-1 px-3 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700"
            >
              <option value="ADMIN">ADMIN</option>
              <option value="STAFF">STAFF (Planner WO)</option>
              <option value="VENDOR">VENDOR / KRU</option>
              <option value="CLIENT">CLIENT (App Klien)</option>
            </select>
          </div>
          <div>
            <label className="font-semibold">No. WhatsApp</label>
            <input
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full mt-1 px-3 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700"
            />
          </div>
          <button type="submit" className="w-full py-2.5 rounded-xl bg-rose-600 text-white font-semibold">
            Simpan Akun
          </button>
        </form>

        {/* Tabel Daftar Pengguna */}
        <div className="lg:col-span-8 bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 overflow-hidden">
          <table className="w-full text-left text-xs">
            <thead className="bg-stone-50 dark:bg-stone-800/60 border-b border-stone-200 dark:border-stone-800 text-stone-500">
              <tr>
                <th className="p-4">Nama & Kontak</th>
                <th className="p-4">Role RBAC</th>
                <th className="p-4 text-right">Ubah Role / Hapus</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 dark:divide-stone-800">
              {users.map((u) => {
                const meta = ROLE_META[u.role] || ROLE_META.STAFF;
                return (
                  <tr key={u.id}>
                    <td className="p-4">
                      <div className="font-bold text-stone-900 dark:text-white">{u.name}</div>
                      <div className="text-[11px] text-stone-500 flex flex-wrap gap-3 mt-0.5">
                        <span className="inline-flex items-center gap-1">
                          <Mail className="w-3 h-3" /> {u.email}
                        </span>
                        {u.phone && (
                          <span className="inline-flex items-center gap-1">
                            <Phone className="w-3 h-3" /> {u.phone}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="p-4">
                      <select
                        value={u.role}
                        onChange={async (e) => {
                          await saveUserAction({
                            name: u.name,
                            email: u.email,
                            role: e.target.value,
                            phone: u.phone || undefined,
                          });
                          router.refresh();
                        }}
                        className={`px-2.5 py-1 rounded-full text-[11px] font-bold border ${meta.badge}`}
                      >
                        <option value="ADMIN">ADMIN</option>
                        <option value="STAFF">STAFF</option>
                        <option value="VENDOR">VENDOR</option>
                        <option value="CLIENT">CLIENT</option>
                      </select>
                    </td>
                    <td className="p-4 text-right">
                      <button
                        onClick={async () => {
                          await deleteUserAction(u.id);
                          router.refresh();
                        }}
                        className="p-1.5 rounded-lg text-stone-400 hover:text-rose-600"
                        title="Hapus akun"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
