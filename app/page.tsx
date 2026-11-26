import { Suspense } from "react";
import { connection } from "next/server";
import { prisma } from "@/lib/prisma";
import {
  fallbackPackages,
  fallbackAddOns,
  fallbackTestimonials,
  fallbackGallery,
} from "@/lib/dummy-data";
import { PackageItem, AddOnItem, TestimonialItem, GalleryItemType } from "@/types/landing";

// Komponen Landing Page Sections
import { Navbar } from "@/components/landing/Navbar";
import { Hero } from "@/components/landing/Hero";
import { DateCheckerWidget } from "@/components/landing/DateCheckerWidget";
import { PackageCatalog } from "@/components/landing/PackageCatalog";
import { BudgetCalculator } from "@/components/landing/BudgetCalculator";
import { GalleryPortfolio } from "@/components/landing/GalleryPortfolio";
import { ProcessTimeline } from "@/components/landing/ProcessTimeline";
import { MobileAppShowcase } from "@/components/landing/MobileAppShowcase";
import { TestimonialSection } from "@/components/landing/TestimonialSection";
import { FaqSection } from "@/components/landing/FaqSection";
import { CtaBanner } from "@/components/landing/CtaBanner";
import { Footer } from "@/components/landing/Footer";
import { siteConfig } from "@/config/site";

async function DynamicHero() {
  await connection();
  let cmsHero = undefined;
  try {
    const heroSetting = await prisma.systemSetting.findUnique({
      where: { key: "cms_hero" },
    });
    if (heroSetting?.value) {
      cmsHero = JSON.parse(heroSetting.value);
    }
  } catch {
    // fallback to default Hero
  }
  return <Hero cmsHero={cmsHero} />;
}

async function DynamicFaq() {
  await connection();
  let faqs = siteConfig.faqs;
  try {
    const dbFaqs = await prisma.faqItem.findMany({
      where: { isActive: true },
      orderBy: { order: "asc" },
    });
    if (dbFaqs && dbFaqs.length > 0) {
      faqs = dbFaqs.map((f) => ({ question: f.question, answer: f.answer }));
    }
  } catch {
    // fallback to siteConfig.faqs
  }
  return <FaqSection faqs={faqs} />;
}

async function getLandingData() {
  try {
    const [dbPackages, dbAddOns, dbTestimonials, dbGallery] = await Promise.all([
      prisma.weddingPackage.findMany({
        where: { isFeatured: true },
        orderBy: { order: "asc" },
      }),
      prisma.addOn.findMany({
        orderBy: { isPopular: "desc" },
      }),
      prisma.testimonial.findMany({
        take: 6,
      }),
      prisma.galleryItem.findMany({
        take: 12,
      }),
    ]);

    const packages: PackageItem[] =
      dbPackages && dbPackages.length > 0
        ? dbPackages.map((p) => {
            let parsedFacilities: string[] = [];
            try {
              parsedFacilities = JSON.parse(p.facilities);
            } catch {
              parsedFacilities = p.facilities
                .split("\n")
                .map((f) => f.trim())
                .filter(Boolean);
            }
            return {
              id: p.id,
              slug: p.slug,
              name: p.name,
              theme: p.theme as PackageItem["theme"],
              price: Number(p.price),
              guestCapacity: p.guestCapacity,
              coverImage: p.coverImage,
              description: p.description,
              facilities: parsedFacilities,
              isFeatured: p.isFeatured,
            };
          })
        : fallbackPackages;

    const addOns: AddOnItem[] =
      dbAddOns && dbAddOns.length > 0
        ? dbAddOns.map((a) => ({
            id: a.id,
            name: a.name,
            category: a.category as AddOnItem["category"],
            price: Number(a.price),
            unit: a.unit,
            isPopular: a.isPopular,
          }))
        : fallbackAddOns;

    const testimonials: TestimonialItem[] =
      dbTestimonials && dbTestimonials.length > 0
        ? dbTestimonials.map((t) => ({
            id: t.id,
            coupleName: t.coupleName,
            packageName: t.packageName,
            eventDate: t.eventDate,
            rating: t.rating,
            comment: t.comment,
            avatarUrl: t.avatarUrl,
            photoUrl: t.photoUrl,
          }))
        : fallbackTestimonials;

    const galleryItems: GalleryItemType[] =
      dbGallery && dbGallery.length > 0
        ? dbGallery.map((g) => ({
            id: g.id,
            title: g.title,
            theme: g.theme as GalleryItemType["theme"],
            location: g.location as GalleryItemType["location"],
            imageUrl: g.imageUrl,
            caption: g.caption || undefined,
          }))
        : fallbackGallery;

    return { packages, addOns, testimonials, galleryItems };
  } catch (error: unknown) {
    if ((error as { digest?: string })?.digest?.startsWith("NEXT_")) {
      throw error;
    }
    console.warn("Database query skipped, using high-quality fallback seed data:", error);
    return {
      packages: fallbackPackages,
      addOns: fallbackAddOns,
      testimonials: fallbackTestimonials,
      galleryItems: fallbackGallery,
    };
  }
}

async function DynamicLandingContent() {
  await connection();
  const { packages, addOns, testimonials, galleryItems } = await getLandingData();

  return (
    <>
      <PackageCatalog packages={packages} />
      <BudgetCalculator packages={packages} addOns={addOns} />
      <GalleryPortfolio galleryItems={galleryItems} />
      <TestimonialSection testimonials={testimonials} />
    </>
  );
}

function SectionSkeleton() {
  return (
    <div className="py-20 max-w-7xl mx-auto px-4 animate-pulse">
      <div className="h-8 bg-stone-200 dark:bg-stone-800 rounded-full w-48 mx-auto mb-4" />
      <div className="h-12 bg-stone-200 dark:bg-stone-800 rounded-2xl w-96 mx-auto mb-12" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="h-96 bg-stone-100 dark:bg-stone-900 rounded-3xl border border-stone-200 dark:border-stone-800"
          />
        ))}
      </div>
    </div>
  );
}

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* 1. Pembuka & Interaksi Cepat */}
      <Navbar />

      <main className="flex-1">
        <Suspense fallback={<Hero />}>
          <DynamicHero />
        </Suspense>
        <DateCheckerWidget />

        {/* 2 & 4. Data-driven Catalog, Calculator, Gallery & Testimonials */}
        <Suspense fallback={<SectionSkeleton />}>
          <DynamicLandingContent />
        </Suspense>

        {/* 3. Edukasi Alur & Promosi Aplikasi Mobile */}
        <ProcessTimeline />
        <MobileAppShowcase />

        {/* 4. Bukti Sosial, FAQ & Penutup */}
        <Suspense fallback={<FaqSection />}>
          <DynamicFaq />
        </Suspense>
        <CtaBanner />
      </main>

      <Footer />
    </div>
  );
}
