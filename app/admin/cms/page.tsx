import { connection } from "next/server";
import { prisma } from "@/lib/prisma";
import { CmsView, CmsHeroData } from "@/components/admin/CmsView";

export default async function AdminCmsPage() {
  await connection();

  const [heroSetting, dbFaqs, dbTestimonials] = await Promise.all([
    prisma.systemSetting.findUnique({ where: { key: "cms_hero" } }),
    prisma.faqItem.findMany({ orderBy: { order: "asc" } }),
    prisma.testimonial.findMany({ orderBy: { createdAt: "desc" } }),
  ]);

  let initialHero: CmsHeroData = {
    badge: "Wedding Organizer & Planner Eksklusif",
    headline: "Wujudkan Ikrar Cinta Abadi Penuh Keagungan & Ketenangan",
    subheadline:
      "Mulai dari prosesi adat megah hingga intimate garden modern. Seluruh tahapan persiapan, checklist, dan jadwal termin dapat Anda pantau transparan dari smartphone.",
    promoBanner:
      "Promo Akhir Tahun: Gratis Photobooth 360 untuk penguncian DP paket Ballroom sebelum 31 Desember!",
    promoActive: true,
    heroImage:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85",
  };

  if (heroSetting?.value) {
    try {
      initialHero = { ...initialHero, ...JSON.parse(heroSetting.value) };
    } catch {
      // use default
    }
  }

  return (
    <CmsView
      initialHero={initialHero}
      faqs={dbFaqs.map((f) => ({ id: f.id, question: f.question, answer: f.answer }))}
      testimonials={dbTestimonials.map((t) => ({
        id: t.id,
        coupleName: t.coupleName,
        packageName: t.packageName,
        eventDate: t.eventDate,
        rating: t.rating,
        comment: t.comment,
      }))}
    />
  );
}
