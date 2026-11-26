"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import {
  CheckSquare,
  Clock,
  QrCode,
  Camera,
  Plus,
  Trash2,
  CheckCircle2,
  Sparkles,
  Users,
  ShieldCheck,
} from "lucide-react";
import { formatShortDate, formatDateTimeId } from "@/lib/admin-utils";
import {
  toggleChecklistAction,
  addChecklistAction,
  addRundownAction,
  deleteRundownAction,
  addGuestAction,
  toggleGuestCheckinAction,
  addFieldProgressAction,
  verifyFieldProgressAction,
} from "@/app/admin/actions";

export interface WorkspaceProjectData {
  id: string;
  bookingCode: string;
  clientName: string;
  eventDate: string;
  venueName: string;
  guestCount: number;
  picStaffName: string;
  checklists: {
    id: string;
    title: string;
    category: string;
    isCompleted: boolean;
  }[];
  rundown: {
    id: string;
    time: string;
    activity: string;
    pic: string;
    notes: string | null;
  }[];
  guests: {
    id: string;
    guestName: string;
    pax: number;
    isAttending: boolean;
    isCheckedIn: boolean;
    checkedInAt: string | null;
    qrCode: string | null;
  }[];
  fieldProgress: {
    id: string;
    stage: string;
    photoUrl: string;
    notes: string | null;
    uploadedBy: string;
    status: string;
    createdAt: string;
  }[];
}

export function ProjectWorkspaceView({
  projects,
  initialProjectId,
}: {
  projects: WorkspaceProjectData[];
  initialProjectId?: string;
}) {
  const router = useRouter();
  const [selectedId, setSelectedId] = useState<string>(
    initialProjectId && projects.some((p) => p.id === initialProjectId)
      ? initialProjectId
      : projects[0]?.id || ""
  );
  const [activeTab, setActiveTab] = useState<"checklist" | "rundown" | "guests" | "field">(
    "checklist"
  );

  // Forms
  const [newTask, setNewTask] = useState("");
  const [newTaskCat, setNewTaskCat] = useState("INTERNAL_WO");
  const [rdTime, setRdTime] = useState("14:30 - 15:30");
  const [rdActivity, setRdActivity] = useState("");
  const [rdPic, setRdPic] = useState("Tim WO & MC");
  const [rdNotes, setRdNotes] = useState("");
  const [guestName, setGuestName] = useState("");
  const [guestPax, setGuestPax] = useState(2);
  const [fpStage, setFpStage] = useState("LOADING_DEKOR");
  const [fpPhoto, setFpPhoto] = useState(
    "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=600&q=80"
  );
  const [fpNotes, setFpNotes] = useState("");
  const [fpUploader, setFpUploader] = useState("Tim Loading Lapangan");

  const project = projects.find((p) => p.id === selectedId) || projects[0];

  if (!project) {
    return (
      <div className="bg-white dark:bg-stone-900 rounded-2xl p-10 text-center text-stone-500 border">
        Belum ada acara aktif untuk workspace Hari-H.
      </div>
    );
  }

  const completedChecklist = project.checklists.filter((c) => c.isCompleted).length;
  const checklistPct = project.checklists.length
    ? Math.round((completedChecklist / project.checklists.length) * 100)
    : 0;

  const totalRsvpPax = project.guests.reduce((s, g) => s + g.pax, 0);
  const checkedInPax = project.guests
    .filter((g) => g.isCheckedIn)
    .reduce((s, g) => s + g.pax, 0);

  return (
    <div className="space-y-6">
      {/* Project Selector Header */}
      <div className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-rose-600">
            <Sparkles className="w-3.5 h-3.5" />
            Workspace Proyek Hari-H (Live Sync Flutter App)
          </div>
          <h2 className="font-serif text-xl font-bold text-stone-900 dark:text-white mt-0.5">
            {project.clientName}
          </h2>
          <p className="text-xs text-stone-500">
            #{project.bookingCode} • {formatShortDate(project.eventDate)} • {project.venueName} • PIC: {project.picStaffName}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <label className="text-xs font-semibold text-stone-500 whitespace-nowrap">
            Pilih Acara:
          </label>
          <select
            value={project.id}
            onChange={(e) => setSelectedId(e.target.value)}
            className="px-3.5 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-xs font-semibold"
          >
            {projects.map((p) => (
              <option key={p.id} value={p.id}>
                #{p.bookingCode} — {p.clientName} ({formatShortDate(p.eventDate)})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* 4 Workspace Sub-Tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          {
            key: "checklist" as const,
            label: `Kontrol Checklist (${completedChecklist}/${project.checklists.length})`,
            icon: CheckSquare,
          },
          {
            key: "rundown" as const,
            label: `Editor Rundown (${project.rundown.length})`,
            icon: Clock,
          },
          {
            key: "guests" as const,
            label: `Monitor Tamu & QR (${checkedInPax}/${totalRsvpPax} Pax)`,
            icon: QrCode,
          },
          {
            key: "field" as const,
            label: `Progres Lapangan (${project.fieldProgress.length})`,
            icon: Camera,
          },
        ].map((t) => {
          const Icon = t.icon;
          const active = activeTab === t.key;
          return (
            <button
              key={t.key}
              onClick={() => setActiveTab(t.key)}
              className={`px-4 py-2.5 rounded-xl text-xs font-semibold inline-flex items-center gap-2 border transition-all ${
                active
                  ? "bg-rose-600 text-white border-rose-600 shadow-sm"
                  : "bg-white dark:bg-stone-900 text-stone-700 dark:text-stone-300 border-stone-200 dark:border-stone-800 hover:border-rose-300"
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: KONTROL CHECKLIST */}
      {activeTab === "checklist" && (
        <div className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-serif text-lg font-bold">Checklist Persiapan Klien & Internal WO</h3>
              <p className="text-xs text-stone-500">
                Status kesiapan acara saat ini: <strong>{checklistPct}%</strong>
              </p>
            </div>
            <div className="w-full sm:w-56 h-2.5 rounded-full bg-stone-100 dark:bg-stone-800 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-rose-500 to-emerald-500 transition-all duration-300"
                style={{ width: `${checklistPct}%` }}
              />
            </div>
          </div>

          <form
            onSubmit={async (e) => {
              e.preventDefault();
              if (!newTask.trim()) return;
              await addChecklistAction({
                bookingId: project.id,
                title: newTask,
                category: newTaskCat,
              });
              setNewTask("");
              router.refresh();
            }}
            className="flex flex-col sm:flex-row gap-2.5"
          >
            <input
              type="text"
              placeholder="Tambah tugas checklist baru..."
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
              className="flex-1 px-3.5 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-xs"
            />
            <select
              value={newTaskCat}
              onChange={(e) => setNewTaskCat(e.target.value)}
              className="px-3 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-xs"
            >
              <option value="INTERNAL_WO">Tugas Internal WO</option>
              <option value="CLIENT">Tugas Pasangan Klien</option>
            </select>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-stone-900 dark:bg-white text-white dark:text-stone-900 text-xs font-semibold inline-flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" /> Tambah
            </button>
          </form>

          <div className="space-y-2.5">
            {project.checklists.map((item) => (
              <label
                key={item.id}
                className={`flex items-center justify-between gap-3 p-3.5 rounded-xl border cursor-pointer transition-colors ${
                  item.isCompleted
                    ? "bg-emerald-50/40 dark:bg-emerald-950/20 border-emerald-200/70 dark:border-emerald-900/40"
                    : "bg-stone-50/50 dark:bg-stone-800/40 border-stone-200 dark:border-stone-800"
                }`}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={item.isCompleted}
                    onChange={async (e) => {
                      await toggleChecklistAction(item.id, e.target.checked);
                      router.refresh();
                    }}
                    className="w-4 h-4 accent-emerald-600 rounded"
                  />
                  <span
                    className={`text-xs font-medium ${
                      item.isCompleted ? "line-through text-stone-400" : "text-stone-900 dark:text-white"
                    }`}
                  >
                    {item.title}
                  </span>
                </div>
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                    item.category === "CLIENT"
                      ? "bg-purple-100 text-purple-700"
                      : "bg-blue-100 text-blue-700"
                  }`}
                >
                  {item.category === "CLIENT" ? "Klien" : "Internal WO"}
                </span>
              </label>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: EDITOR RUNDOWN HARI-H */}
      {activeTab === "rundown" && (
        <div className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-6 space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-serif text-lg font-bold">Editor Rundown Hari-H</h3>
              <p className="text-xs text-stone-500">
                Perubahan jadwal otomatis tersinkron ke akun Flutter Klien, MC, & Tim Lapangan.
              </p>
            </div>
            <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-700">
              Auto-Sync Aktif
            </span>
          </div>

          <form
            onSubmit={async (e) => {
              e.preventDefault();
              if (!rdActivity.trim()) return;
              await addRundownAction({
                bookingId: project.id,
                time: rdTime,
                activity: rdActivity,
                pic: rdPic,
                notes: rdNotes,
              });
              setRdActivity("");
              setRdNotes("");
              router.refresh();
            }}
            className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 p-4 rounded-2xl bg-stone-50 dark:bg-stone-800/50 border border-stone-200 dark:border-stone-800 text-xs"
          >
            <input
              type="text"
              required
              placeholder="Jam (08:00 - 09:00)"
              value={rdTime}
              onChange={(e) => setRdTime(e.target.value)}
              className="sm:col-span-2 px-3 py-2 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700"
            />
            <input
              type="text"
              required
              placeholder="Agenda / Prosesi"
              value={rdActivity}
              onChange={(e) => setRdActivity(e.target.value)}
              className="sm:col-span-4 px-3 py-2 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700"
            />
            <input
              type="text"
              required
              placeholder="PIC (MC / Kru)"
              value={rdPic}
              onChange={(e) => setRdPic(e.target.value)}
              className="sm:col-span-2 px-3 py-2 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700"
            />
            <input
              type="text"
              placeholder="Catatan teknis"
              value={rdNotes}
              onChange={(e) => setRdNotes(e.target.value)}
              className="sm:col-span-2 px-3 py-2 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700"
            />
            <button
              type="submit"
              className="sm:col-span-2 py-2 rounded-xl bg-rose-600 text-white font-semibold"
            >
              + Tambah
            </button>
          </form>

          <div className="divide-y divide-stone-100 dark:divide-stone-800 border border-stone-200 dark:border-stone-800 rounded-2xl overflow-hidden">
            {project.rundown.length === 0 ? (
              <div className="p-6 text-center text-xs text-stone-400">
                Belum ada rundown tersusun untuk acara ini.
              </div>
            ) : (
              project.rundown.map((rd) => (
                <div key={rd.id} className="p-4 flex items-center justify-between gap-4 text-xs">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                    <span className="px-2.5 py-1 rounded-lg bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 font-mono font-bold whitespace-nowrap">
                      {rd.time}
                    </span>
                    <div>
                      <div className="font-bold text-stone-900 dark:text-white">{rd.activity}</div>
                      <div className="text-[11px] text-stone-500">
                        PIC: <strong>{rd.pic}</strong> {rd.notes ? `• ${rd.notes}` : ""}
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={async () => {
                      await deleteRundownAction(rd.id);
                      router.refresh();
                    }}
                    className="p-1.5 rounded-lg text-stone-400 hover:text-rose-600 hover:bg-rose-50"
                    title="Hapus rundown"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* TAB 3: MONITOR TAMU & QR CHECK-IN */}
      {activeTab === "guests" && (
        <div className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-6 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-2xl bg-stone-50 dark:bg-stone-800/50 border border-stone-200 dark:border-stone-800">
              <div className="text-xs text-stone-500 flex items-center gap-1.5">
                <Users className="w-4 h-4 text-blue-500" /> Total RSVP Masuk
              </div>
              <div className="font-serif text-2xl font-bold mt-1">
                {project.guests.length} Undangan ({totalRsvpPax} Pax)
              </div>
            </div>
            <div className="p-4 rounded-2xl bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/50">
              <div className="text-xs text-emerald-700 flex items-center gap-1.5">
                <QrCode className="w-4 h-4" /> Hadir (QR Check-in)
              </div>
              <div className="font-serif text-2xl font-bold text-emerald-700 mt-1">
                {checkedInPax} Pax Hadir
              </div>
            </div>
            <div className="p-4 rounded-2xl bg-amber-50/50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/50">
              <div className="text-xs text-amber-700">Target Kapasitas Gedung</div>
              <div className="font-serif text-2xl font-bold text-amber-700 mt-1">
                {project.guestCount} Tamu
              </div>
            </div>
          </div>

          <form
            onSubmit={async (e) => {
              e.preventDefault();
              if (!guestName.trim()) return;
              await addGuestAction({
                bookingId: project.id,
                guestName,
                pax: guestPax,
              });
              setGuestName("");
              router.refresh();
            }}
            className="flex flex-col sm:flex-row gap-2.5 text-xs"
          >
            <input
              type="text"
              required
              placeholder="Tambah tamu undangan / VIP..."
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
              className="flex-1 px-3.5 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700"
            />
            <input
              type="number"
              min={1}
              max={10}
              value={guestPax}
              onChange={(e) => setGuestPax(Number(e.target.value))}
              className="w-24 px-3 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700"
            />
            <button type="submit" className="px-4 py-2 rounded-xl bg-stone-900 text-white font-semibold">
              + Tambah Tamu & Buat QR
            </button>
          </form>

          <div className="overflow-x-auto border border-stone-200 dark:border-stone-800 rounded-2xl">
            <table className="w-full text-left text-xs">
              <thead className="bg-stone-50 dark:bg-stone-800/60 border-b border-stone-200 dark:border-stone-800 text-stone-500">
                <tr>
                  <th className="p-3.5">Kode QR</th>
                  <th className="p-3.5">Nama Tamu</th>
                  <th className="p-3.5">Jumlah Pax</th>
                  <th className="p-3.5">Status Kehadiran</th>
                  <th className="p-3.5 text-right">Aksi Meja Resepsi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 dark:divide-stone-800">
                {project.guests.map((g) => (
                  <tr key={g.id}>
                    <td className="p-3.5 font-mono font-bold text-stone-500">{g.qrCode}</td>
                    <td className="p-3.5 font-semibold">{g.guestName}</td>
                    <td className="p-3.5">{g.pax} Orang</td>
                    <td className="p-3.5">
                      {g.isCheckedIn ? (
                        <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[11px] font-bold">
                          Hadir ({formatDateTimeId(g.checkedInAt)})
                        </span>
                      ) : (
                        <span className="px-2.5 py-0.5 rounded-full bg-stone-100 text-stone-600 text-[11px] font-semibold">
                          Belum Check-in
                        </span>
                      )}
                    </td>
                    <td className="p-3.5 text-right">
                      <button
                        onClick={async () => {
                          await toggleGuestCheckinAction(g.id, !g.isCheckedIn);
                          router.refresh();
                        }}
                        className={`px-3 py-1 rounded-xl text-[11px] font-semibold ${
                          g.isCheckedIn
                            ? "border border-stone-200 text-stone-500"
                            : "bg-emerald-600 text-white"
                        }`}
                      >
                        {g.isCheckedIn ? "Batalkan" : "Simulasi Scan QR"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 4: VERIFIKASI PROGRES LAPANGAN */}
      {activeTab === "field" && (
        <div className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-6 space-y-6">
          <div>
            <h3 className="font-serif text-lg font-bold">
              Verifikasi Progres Lapangan (Loading & Pembongkaran)
            </h3>
            <p className="text-xs text-stone-500">
              Laporan foto langsung dari kru dekorasi dan tim teknis lapangan.
            </p>
          </div>

          <form
            onSubmit={async (e) => {
              e.preventDefault();
              await addFieldProgressAction({
                bookingId: project.id,
                stage: fpStage,
                photoUrl: fpPhoto,
                notes: fpNotes,
                uploadedBy: fpUploader,
              });
              setFpNotes("");
              router.refresh();
            }}
            className="grid grid-cols-1 sm:grid-cols-12 gap-3 p-4 rounded-2xl bg-stone-50 dark:bg-stone-800/40 border border-stone-200 dark:border-stone-800 text-xs"
          >
            <select
              value={fpStage}
              onChange={(e) => setFpStage(e.target.value)}
              className="sm:col-span-3 px-3 py-2 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700"
            >
              <option value="LOADING_DEKOR">Loading Dekorasi</option>
              <option value="CHECK_SOUND">Check Sound & Lighting</option>
              <option value="PEMBONGKARAN">Pembongkaran Gedung</option>
            </select>
            <input
              type="text"
              required
              placeholder="Nama Pelapor / Kru"
              value={fpUploader}
              onChange={(e) => setFpUploader(e.target.value)}
              className="sm:col-span-3 px-3 py-2 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700"
            />
            <input
              type="url"
              required
              placeholder="URL Foto Bukti"
              value={fpPhoto}
              onChange={(e) => setFpPhoto(e.target.value)}
              className="sm:col-span-3 px-3 py-2 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700"
            />
            <input
              type="text"
              required
              placeholder="Catatan kondisi lapangan..."
              value={fpNotes}
              onChange={(e) => setFpNotes(e.target.value)}
              className="sm:col-span-9 px-3 py-2 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700"
            />
            <button
              type="submit"
              className="sm:col-span-3 py-2 rounded-xl bg-stone-900 text-white font-semibold"
            >
              + Unggah Laporan Kru
            </button>
          </form>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {project.fieldProgress.map((fp) => (
              <div
                key={fp.id}
                className="rounded-2xl border border-stone-200 dark:border-stone-800 overflow-hidden bg-stone-50/40 dark:bg-stone-900"
              >
                <div className="relative h-44 bg-stone-200">
                  <Image
                    src={fp.photoUrl}
                    alt={fp.stage}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-bold bg-stone-900/80 text-white">
                    {fp.stage.replace("_", " ")}
                  </div>
                  <div
                    className={`absolute top-3 right-3 px-2.5 py-1 rounded-full text-[10px] font-bold ${
                      fp.status === "VERIFIED"
                        ? "bg-emerald-600 text-white"
                        : "bg-amber-500 text-white"
                    }`}
                  >
                    {fp.status === "VERIFIED" ? "Terverifikasi Admin" : "Perlu Verifikasi"}
                  </div>
                </div>
                <div className="p-4 flex items-center justify-between gap-3">
                  <div className="text-xs">
                    <div className="font-bold text-stone-900 dark:text-white">{fp.uploadedBy}</div>
                    <div className="text-stone-500 mt-0.5">{fp.notes}</div>
                  </div>
                  {fp.status !== "VERIFIED" ? (
                    <button
                      onClick={async () => {
                        await verifyFieldProgressAction(fp.id);
                        router.refresh();
                      }}
                      className="shrink-0 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold inline-flex items-center gap-1"
                    >
                      <ShieldCheck className="w-3.5 h-3.5" /> Verifikasi
                    </button>
                  ) : (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
