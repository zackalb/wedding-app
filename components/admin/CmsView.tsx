"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Globe, Save, Plus, Trash2, Star, CheckCircle2 } from "lucide-react";
import {
  saveSystemSettingAction,
  createFaqAction,
  deleteFaqAction,
  createTestimonialAction,
  deleteTestimonialAction,
} from "@/app/admin/actions";

export interface CmsHeroData {
  badge: string;
  headline: string;
  subheadline: string;
  promoBanner: string;
  promoActive: boolean;
  heroImage: string;
}

export interface CmsFaqRow {
  id: string;
  question: string;
  answer: string;
}

export interface CmsTestimonialRow {
  id: string;
  coupleName: string;
  packageName: string;
  eventDate: string;
  rating: number;
  comment: string;
}

export function CmsView({
  initialHero,
  faqs,
  testimonials,
}: {
  initialHero: CmsHeroData;
  faqs: CmsFaqRow[];
  testimonials: CmsTestimonialRow[];
}) {
  const router = useRouter();
  const [hero, setHero] = useState<CmsHeroData>(initialHero);
  const [savedNotice, setSavedNotice] = useState(false);

  // FAQ form
  const [faqQ, setFaqQ] = useState("");
  const [faqA, setFaqA] = useState("");

  // Testimonial form
  const [tCouple, setTCouple] = useState("");
  const [tPackage, setTPackage] = useState("Modern Elegance Grand Ballroom");
  const [tDate, setTDate] = useState("20 November 2026");
  const [tComment, setTComment] = useState("");

  const handleSaveHero = async (e: React.FormEvent) => {
    e.preventDefault();
    await saveSystemSettingAction("cms_hero", JSON.stringify(hero));
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 3000);
    router.refresh();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-xl font-bold flex items-center gap-2">
            <Globe className="w-5 h-5 text-rose-600" />
            CMS Landing Page (Konten Website Publik)
          </h2>
          <p className="text-xs text-stone-500">
            Kelola banner Hero, teks promo, testimoni Real Weddings, dan FAQ tanpa menyentuh kode.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/admin/galeri"
            className="px-3.5 py-2 rounded-xl border border-stone-200 dark:border-stone-700 text-xs font-semibold"
          >
            Kelola Galeri Moodboard →
          </Link>
        </div>
      </div>

      {/* 1. Hero & Banner Promo Editor */}
      <form
        onSubmit={handleSaveHero}
        className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-6 space-y-4 text-xs"
      >
        <div className="flex items-center justify-between">
          <h3 className="font-serif text-base font-bold">Banner Hero & Promo Utama</h3>
          {savedNotice && (
            <span className="inline-flex items-center gap-1 text-emerald-600 font-bold">
              <CheckCircle2 className="w-4 h-4" /> Perubahan Tersimpan ke Database!
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="font-semibold">Teks Badge Atas</label>
            <input
              type="text"
              value={hero.badge}
              onChange={(e) => setHero({ ...hero, badge: e.target.value })}
              className="w-full mt-1 px-3 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700"
            />
          </div>
          <div>
            <label className="font-semibold">URL Gambar Hero</label>
            <input
              type="url"
              value={hero.heroImage}
              onChange={(e) => setHero({ ...hero, heroImage: e.target.value })}
              className="w-full mt-1 px-3 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700"
            />
          </div>
          <div className="md:col-span-2">
            <label className="font-semibold">Headline Utama</label>
            <input
              type="text"
              value={hero.headline}
              onChange={(e) => setHero({ ...hero, headline: e.target.value })}
              className="w-full mt-1 px-3 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 font-semibold"
            />
          </div>
          <div className="md:col-span-2">
            <label className="font-semibold">Subheadline</label>
            <textarea
              rows={2}
              value={hero.subheadline}
              onChange={(e) => setHero({ ...hero, subheadline: e.target.value })}
              className="w-full mt-1 px-3 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700"
            />
          </div>
          <div className="md:col-span-2 p-4 rounded-xl bg-amber-50/50 dark:bg-amber-950/20 border border-amber-200/70 space-y-2">
            <div className="flex items-center justify-between">
              <label className="font-bold text-amber-800 dark:text-amber-300">
                Banner Promo Khusus
              </label>
              <label className="inline-flex items-center gap-2 cursor-pointer font-semibold">
                <input
                  type="checkbox"
                  checked={hero.promoActive}
                  onChange={(e) => setHero({ ...hero, promoActive: e.target.checked })}
                  className="accent-rose-600"
                />
                Tampilkan Promo
              </label>
            </div>
            <input
              type="text"
              value={hero.promoBanner}
              onChange={(e) => setHero({ ...hero, promoBanner: e.target.value })}
              className="w-full px-3 py-2 rounded-xl bg-white dark:bg-stone-900 border border-amber-200 dark:border-amber-800"
            />
          </div>
        </div>

        <button
          type="submit"
          className="px-6 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-semibold inline-flex items-center gap-1.5"
        >
          <Save className="w-4 h-4" /> Simpan Pengaturan Hero & Promo
        </button>
      </form>

      {/* 2. Testimoni & FAQ Management */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Testimoni */}
        <div className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-5 space-y-4">
          <h3 className="font-serif text-base font-bold">Testimoni Real Weddings ({testimonials.length})</h3>
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              await createTestimonialAction({
                coupleName: tCouple,
                packageName: tPackage,
                eventDate: tDate,
                rating: 5,
                comment: tComment,
                avatarUrl:
                  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
                photoUrl:
                  "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80",
              });
              setTCouple("");
              setTComment("");
              router.refresh();
            }}
            className="space-y-2.5 text-xs p-3.5 rounded-xl bg-stone-50 dark:bg-stone-800/50 border"
          >
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                required
                placeholder="Nama Pasangan"
                value={tCouple}
                onChange={(e) => setTCouple(e.target.value)}
                className="px-3 py-2 rounded-lg bg-white dark:bg-stone-900 border"
              />
              <input
                type="text"
                required
                placeholder="Tanggal Acara"
                value={tDate}
                onChange={(e) => setTDate(e.target.value)}
                className="px-3 py-2 rounded-lg bg-white dark:bg-stone-900 border"
              />
            </div>
            <input
              type="text"
              required
              placeholder="Paket yang diambil"
              value={tPackage}
              onChange={(e) => setTPackage(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-white dark:bg-stone-900 border"
            />
            <textarea
              rows={2}
              required
              placeholder="Kutipan ulasan klien..."
              value={tComment}
              onChange={(e) => setTComment(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-white dark:bg-stone-900 border"
            />
            <button type="submit" className="px-4 py-1.5 rounded-lg bg-stone-900 text-white font-semibold inline-flex items-center gap-1">
              <Plus className="w-3.5 h-3.5" /> Tambah Testimoni
            </button>
          </form>

          <div className="space-y-2.5">
            {testimonials.map((t) => (
              <div
                key={t.id}
                className="p-3 rounded-xl border border-stone-100 dark:border-stone-800 flex items-start justify-between gap-3 text-xs"
              >
                <div>
                  <div className="flex items-center gap-2 font-bold">
                    <span>{t.coupleName}</span>
                    <span className="text-amber-500 inline-flex items-center">
                      <Star className="w-3 h-3 fill-amber-400" /> {t.rating}
                    </span>
                  </div>
                  <div className="text-[11px] text-rose-600">{t.packageName} • {t.eventDate}</div>
                  <p className="text-stone-500 mt-1 line-clamp-2">&ldquo;{t.comment}&rdquo;</p>
                </div>
                <button
                  onClick={async () => {
                    await deleteTestimonialAction(t.id);
                    router.refresh();
                  }}
                  className="p-1.5 text-stone-400 hover:text-rose-600"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ */}
        <div className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-5 space-y-4">
          <h3 className="font-serif text-base font-bold">Kelola Pertanyaan FAQ ({faqs.length})</h3>
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              await createFaqAction({ question: faqQ, answer: faqA });
              setFaqQ("");
              setFaqA("");
              router.refresh();
            }}
            className="space-y-2.5 text-xs p-3.5 rounded-xl bg-stone-50 dark:bg-stone-800/50 border"
          >
            <input
              type="text"
              required
              placeholder="Pertanyaan baru..."
              value={faqQ}
              onChange={(e) => setFaqQ(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-white dark:bg-stone-900 border"
            />
            <textarea
              rows={2}
              required
              placeholder="Jawaban lengkap..."
              value={faqA}
              onChange={(e) => setFaqA(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-white dark:bg-stone-900 border"
            />
            <button type="submit" className="px-4 py-1.5 rounded-lg bg-stone-900 text-white font-semibold inline-flex items-center gap-1">
              <Plus className="w-3.5 h-3.5" /> Tambah FAQ
            </button>
          </form>

          <div className="space-y-2.5">
            {faqs.map((f) => (
              <div
                key={f.id}
                className="p-3 rounded-xl border border-stone-100 dark:border-stone-800 flex items-start justify-between gap-3 text-xs"
              >
                <div>
                  <div className="font-bold">{f.question}</div>
                  <p className="text-stone-500 mt-1 line-clamp-2">{f.answer}</p>
                </div>
                <button
                  onClick={async () => {
                    await deleteFaqAction(f.id);
                    router.refresh();
                  }}
                  className="p-1.5 text-stone-400 hover:text-rose-600"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
