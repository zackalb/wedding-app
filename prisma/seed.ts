import { prisma } from "../lib/prisma";
import {
  fallbackPackages,
  fallbackAddOns,
  fallbackTestimonials,
  fallbackGallery,
} from "../lib/dummy-data";

async function main() {
  console.log("🌱 Memulai proses seeding database MySQL wedding-app...");

  // 1. Seed Wedding Packages
  console.log("📦 Seeding paket pernikahan...");
  for (const [index, pkg] of fallbackPackages.entries()) {
    await prisma.weddingPackage.upsert({
      where: { slug: pkg.slug },
      update: {
        name: pkg.name,
        theme: pkg.theme,
        price: pkg.price,
        guestCapacity: pkg.guestCapacity,
        coverImage: pkg.coverImage,
        description: pkg.description,
        facilities: JSON.stringify(pkg.facilities),
        isFeatured: true,
        order: index,
      },
      create: {
        id: pkg.id,
        slug: pkg.slug,
        name: pkg.name,
        theme: pkg.theme,
        price: pkg.price,
        guestCapacity: pkg.guestCapacity,
        coverImage: pkg.coverImage,
        description: pkg.description,
        facilities: JSON.stringify(pkg.facilities),
        isFeatured: true,
        order: index,
      },
    });
  }

  // 2. Seed Add-Ons
  console.log("✨ Seeding item add-on...");
  for (const addon of fallbackAddOns) {
    await prisma.addOn.upsert({
      where: { id: addon.id },
      update: {
        name: addon.name,
        category: addon.category,
        price: addon.price,
        unit: addon.unit,
        isPopular: addon.isPopular ?? true,
      },
      create: {
        id: addon.id,
        name: addon.name,
        category: addon.category,
        price: addon.price,
        unit: addon.unit,
        isPopular: addon.isPopular ?? true,
      },
    });
  }

  // 3. Seed Testimonials
  console.log("💬 Seeding testimoni klien...");
  for (const testi of fallbackTestimonials) {
    await prisma.testimonial.upsert({
      where: { id: testi.id },
      update: {
        coupleName: testi.coupleName,
        packageName: testi.packageName,
        eventDate: testi.eventDate,
        rating: testi.rating,
        comment: testi.comment,
        avatarUrl: testi.avatarUrl,
        photoUrl: testi.photoUrl,
      },
      create: {
        id: testi.id,
        coupleName: testi.coupleName,
        packageName: testi.packageName,
        eventDate: testi.eventDate,
        rating: testi.rating,
        comment: testi.comment,
        avatarUrl: testi.avatarUrl,
        photoUrl: testi.photoUrl,
      },
    });
  }

  // 4. Seed Gallery Items
  console.log("📸 Seeding galeri portofolio...");
  for (const item of fallbackGallery) {
    await prisma.galleryItem.upsert({
      where: { id: item.id },
      update: {
        title: item.title,
        theme: item.theme,
        location: item.location,
        imageUrl: item.imageUrl,
        caption: item.caption,
      },
      create: {
        id: item.id,
        title: item.title,
        theme: item.theme,
        location: item.location,
        imageUrl: item.imageUrl,
        caption: item.caption,
      },
    });
  }

  // 5. Seed Sample Blocked Dates (untuk menguji widget tanggal penuh)
  console.log("📅 Seeding tanggal terkunci untuk pengujian...");
  const sampleBlockedDates = [
    {
      date: new Date("2026-12-12T00:00:00.000Z"),
      reason: "Penuh (Pesta Resepsi Pernikahan Akbar)",
    },
    {
      date: new Date("2026-12-25T00:00:00.000Z"),
      reason: "Libur Operasional Tim WO",
    },
  ];

  for (const bDate of sampleBlockedDates) {
    await prisma.blockedDate.upsert({
      where: { date: bDate.date },
      update: { reason: bDate.reason },
      create: { date: bDate.date, reason: bDate.reason },
    });
  }

  console.log("✅ Seeding database berhasil diselesaikan!");
}

main()
  .catch((e) => {
    console.error("❌ Gagal menjalankan seeding:", e);
    process.exit(1);
  })
  .finally(async () => {
    // prisma disconnect handled automatically
  });
