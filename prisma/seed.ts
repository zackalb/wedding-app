import { prisma } from "../lib/prisma";
import {
  fallbackPackages,
  fallbackAddOns,
  fallbackTestimonials,
  fallbackGallery,
} from "../lib/dummy-data";
import { siteConfig } from "../config/site";

async function main() {
  console.log("🌱 Menjalankan Seeding Lengkap Sistem Admin & Operasional Wedding...");

  // 1. Packages & AddOns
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

  // 2. Testimonials & Gallery
  for (const testi of fallbackTestimonials) {
    await prisma.testimonial.upsert({
      where: { id: testi.id },
      update: testi,
      create: testi,
    });
  }

  for (const item of fallbackGallery) {
    await prisma.galleryItem.upsert({
      where: { id: item.id },
      update: {
        title: item.title,
        theme: item.theme,
        location: item.location,
        imageUrl: item.imageUrl,
        caption: item.caption ?? null,
      },
      create: {
        id: item.id,
        title: item.title,
        theme: item.theme,
        location: item.location,
        imageUrl: item.imageUrl,
        caption: item.caption ?? null,
      },
    });
  }

  // 3. FAQs & System Settings (CMS + Konfigurasi)
  for (const [idx, faq] of siteConfig.faqs.entries()) {
    await prisma.faqItem.upsert({
      where: { id: `faq-${idx + 1}` },
      update: {
        question: faq.question,
        answer: faq.answer,
        order: idx,
        isActive: true,
      },
      create: {
        id: `faq-${idx + 1}`,
        question: faq.question,
        answer: faq.answer,
        order: idx,
        isActive: true,
      },
    });
  }

  const defaultSettings = [
    {
      key: "cms_hero",
      value: JSON.stringify({
        badge: "Wedding Organizer & Planner Eksklusif",
        headline: "Wujudkan Ikrar Cinta Abadi Penuh Keagungan & Ketenangan",
        subheadline:
          "Mulai dari prosesi adat megah hingga intimate garden modern. Seluruh tahapan persiapan, checklist, dan jadwal termin dapat Anda pantau transparan dari smartphone.",
        promoBanner:
          "Promo Akhir Tahun: Gratis Photobooth 360 untuk penguncian DP paket Ballroom sebelum 31 Desember!",
        promoActive: true,
        heroImage:
          "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85",
      }),
    },
    {
      key: "bank_accounts",
      value: JSON.stringify([
        {
          bank: "BCA",
          accountNumber: "5400-8899-123",
          accountName: "PT Mahligai Cinta Atelier",
          isPrimary: true,
        },
        {
          bank: "Mandiri",
          accountNumber: "127-00-0987654-3",
          accountName: "PT Mahligai Cinta Atelier",
          isPrimary: false,
        },
      ]),
    },
    {
      key: "wa_templates",
      value: JSON.stringify({
        paymentReminder:
          "Halo Kak {clientName}, kami dari tim Mahligai Cinta mengingatkan bahwa jatuh tempo pembayaran {termName} sebesar {amount} untuk acara tanggal {eventDate} telah tiba. Mohon konfirmasi jika sudah transfer ya Kak. Terima kasih!",
        surveyReminder:
          "Halo Kak {clientName}, mengingatkan jadwal Survei Lokasi / Fitting besok pukul {time} di {location} bersama PIC kami ({picName}). Sampai jumpa!",
        bookingConfirmation:
          "Terima kasih Kak {clientName}! Pembayaran {termName} telah diverifikasi. Tanggal {eventDate} resmi terkunci untuk acara bahagia Anda.",
      }),
    },
  ];

  for (const s of defaultSettings) {
    await prisma.systemSetting.upsert({
      where: { key: s.key },
      update: { value: s.value },
      create: s,
    });
  }

  // 4. Users (RBAC)
  console.log("👤 Seeding Pengguna & Role...");
  const users = [
    {
      id: "usr-admin-1",
      name: "Siti Rahmawati, S.E.",
      email: "admin@mahligaicinta.id",
      role: "ADMIN",
      phone: "+62811223344",
      avatarUrl:
        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80",
    },
    {
      id: "usr-staff-1",
      name: "Bima Arya (Lead Planner)",
      email: "bima@mahligaicinta.id",
      role: "STAFF",
      phone: "+62812998877",
      avatarUrl:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
    },
    {
      id: "usr-staff-2",
      name: "Anisa Putri (Field Coordinator)",
      email: "anisa@mahligaicinta.id",
      role: "STAFF",
      phone: "+62813554433",
      avatarUrl:
        "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80",
    },
    {
      id: "usr-vendor-1",
      name: "Rian Ferdinand (Partner MC)",
      email: "rian.mc@mahligaicinta.id",
      role: "VENDOR",
      phone: "+6281900112233",
      avatarUrl:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
    },
    {
      id: "usr-client-1",
      name: "Arif & Stephanie",
      email: "arif.stephanie@example.com",
      role: "CLIENT",
      phone: "+6281234567890",
      avatarUrl:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
    },
  ];

  for (const u of users) {
    await prisma.user.upsert({
      where: { email: u.email },
      update: u,
      create: u,
    });
  }

  // 5. Decoration Properties (Inventaris Properti Anti-Bentrok)
  console.log("🪑 Seeding Inventaris Properti Dekorasi...");
  const properties = [
    {
      id: "prop-1",
      code: "PROP-PLM-01",
      name: "Pelaminan Gebyok Ukir Jati Jepara 14m",
      category: "Pelaminan",
      totalStock: 2,
      condition: "BAIK",
      photoUrl:
        "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=400&q=80",
    },
    {
      id: "prop-2",
      code: "PROP-PLM-02",
      name: "Backdrop Minimalis Lengkung Acrylic White & Gold 12m",
      category: "Backdrop",
      totalStock: 3,
      condition: "BAIK",
      photoUrl:
        "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=400&q=80",
    },
    {
      id: "prop-3",
      code: "PROP-LGT-01",
      name: "Moving Beam 280W & Par LED 54x3W (Set 12 Unit)",
      category: "Lighting",
      totalStock: 4,
      condition: "BAIK",
      photoUrl:
        "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=400&q=80",
    },
    {
      id: "prop-4",
      code: "PROP-CHR-01",
      name: "Kursi Tiffany White Pearl Premium (Set 100 Kursi)",
      category: "Perlengkapan",
      totalStock: 8,
      condition: "BAIK",
      photoUrl:
        "https://images.unsplash.com/photo-1544078751-58fee2d8a03b?auto=format&fit=crop&w=400&q=80",
    },
    {
      id: "prop-5",
      code: "PROP-FLW-01",
      name: "Standing Flower Gold Pilar Aisle (Set 8 Titik)",
      category: "Bunga/Aisle",
      totalStock: 5,
      condition: "BAIK",
      photoUrl:
        "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=400&q=80",
    },
    {
      id: "prop-6",
      code: "PROP-FX-01",
      name: "Mesin Dry Ice Heavy Fog & Sparkular Cold Fireworks",
      category: "Perlengkapan",
      totalStock: 2,
      condition: "PERBAIKAN",
      photoUrl:
        "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=400&q=80",
    },
  ];

  for (const p of properties) {
    await prisma.decorationProperty.upsert({
      where: { code: p.code },
      update: p,
      create: p,
    });
  }

  // 6. Vendors & Crew Eksternal
  console.log("🤝 Seeding Mitra Vendor & Kru...");
  const vendors = [
    {
      id: "vnd-1",
      name: "Sanggar Rias Sekar Wangi (MUA Adat)",
      role: "MUA",
      phone: "+628123451122",
      baseRate: 15000000,
      status: "ACTIVE",
    },
    {
      id: "vnd-2",
      name: "Kurnia Mandiri Nusantara Catering",
      role: "Katering",
      phone: "+6281344556677",
      baseRate: 45000000,
      status: "ACTIVE",
    },
    {
      id: "vnd-3",
      name: "Lumina Cinematic Visual & Drone",
      role: "Fotografer",
      phone: "+6281788990011",
      baseRate: 12000000,
      status: "ACTIVE",
    },
    {
      id: "vnd-4",
      name: "Rian Ferdinand & Partner (MC Bilingual)",
      role: "MC",
      phone: "+6281900112233",
      baseRate: 4000000,
      status: "ACTIVE",
    },
    {
      id: "vnd-5",
      name: "Harmoni Orchestra & Band Akustik",
      role: "Musik",
      phone: "+6281233221100",
      baseRate: 7500000,
      status: "ACTIVE",
    },
    {
      id: "vnd-6",
      name: "Tim Lapangan Rigging & Loading (8 Kru)",
      role: "Kru Lapangan",
      phone: "+6281566778899",
      baseRate: 3500000,
      status: "ACTIVE",
    },
  ];

  for (const v of vendors) {
    await prisma.vendor.upsert({
      where: { id: v.id },
      update: v,
      create: v,
    });
  }

  // 7. Bookings / Orders dengan siklus status lengkap
  console.log("📋 Seeding Pesanan & Siklus Event...");
  const sampleBookings = [
    {
      id: "bk-001",
      bookingCode: "MC-2026-089",
      clientName: "Arif Pratama & Stephanie Wijaya",
      clientPhone: "+6281234567890",
      clientEmail: "arif.stephanie@example.com",
      groomName: "Arif Pratama",
      brideName: "Stephanie Wijaya",
      venueName: "Grand Ballroom Hotel Mulia Senayan",
      guestCount: 600,
      eventDate: new Date("2026-11-29T00:00:00.000Z"),
      status: "WEDDING_DAY" as const,
      totalAmount: 110000000,
      totalPaid: 110000000,
      surveyDate: new Date("2026-09-10T10:00:00.000Z"),
      picStaffName: "Bima Arya",
      notes: "Akad nikah 08.00 WIB, Resepsi 11.30 WIB. Butuh dry ice saat kirab pengantin.",
      packageId: "pkg-2",
    },
    {
      id: "bk-002",
      bookingCode: "MC-2026-094",
      clientName: "Dimas Anggara & Sarah Syahrini",
      clientPhone: "+6281987654321",
      clientEmail: "dimas.sarah@example.com",
      groomName: "Dimas Anggara",
      brideName: "Sarah Syahrini",
      venueName: "Balai Sudirman Panti Prajurit",
      guestCount: 800,
      eventDate: new Date("2026-12-01T00:00:00.000Z"),
      status: "IN_PROGRESS" as const,
      totalAmount: 125000000,
      totalPaid: 87500000,
      surveyDate: new Date("2026-10-15T14:00:00.000Z"),
      picStaffName: "Anisa Putri",
      notes: "Adat Minang & Sunda kombinasi. Katering minta penambahan kambing guling 2 ekor.",
      packageId: "pkg-1",
    },
    {
      id: "bk-003",
      bookingCode: "MC-2026-101",
      clientName: "Kevin Sanjaya & Michelle Ziudith",
      clientPhone: "+6281377889900",
      clientEmail: "kevin.m@example.com",
      groomName: "Kevin Sanjaya",
      brideName: "Michelle Ziudith",
      venueName: "Plataran Hutan Kota Senayan",
      guestCount: 350,
      eventDate: new Date("2026-12-18T00:00:00.000Z"),
      status: "DP_LOCKED" as const,
      totalAmount: 78000000,
      totalPaid: 23400000,
      surveyDate: new Date("2026-11-01T15:00:00.000Z"),
      picStaffName: "Bima Arya",
      notes: "Konsep Garden Botanical Sunset. Siapkan genset cadangan & tenda transparan.",
      packageId: "pkg-3",
    },
    {
      id: "bk-004",
      bookingCode: "MC-2026-112",
      clientName: "Fajar Nugraha & Anindita Hidayat",
      clientPhone: "+6281566778899",
      clientEmail: "fajar.anin@example.com",
      groomName: "Fajar Nugraha",
      brideName: "Anindita Hidayat",
      venueName: "Sampoerna Strategic Square",
      guestCount: 500,
      eventDate: new Date("2027-01-16T00:00:00.000Z"),
      status: "SURVEY" as const,
      totalAmount: 95000000,
      totalPaid: 10000000,
      surveyDate: new Date("2026-11-28T11:00:00.000Z"),
      picStaffName: "Anisa Putri",
      notes: "Jadwal survei layout ballroom dan loading dock.",
      packageId: "pkg-2",
    },
    {
      id: "bk-005",
      bookingCode: "MC-2026-120",
      clientName: "Raditya Pratama & Anissa Aziza",
      clientPhone: "+6281722334455",
      clientEmail: "radit.anissa@example.com",
      groomName: "Raditya Pratama",
      brideName: "Anissa Aziza",
      venueName: "The Tribrata Darmawangsa",
      guestCount: 500,
      eventDate: new Date("2027-02-20T00:00:00.000Z"),
      status: "LEAD" as const,
      totalAmount: 85000000,
      totalPaid: 0,
      surveyDate: null,
      picStaffName: "Bima Arya",
      notes: "Inquiry via website. Menunggu konfirmasi tanggal survei.",
      packageId: "pkg-2",
    },
    {
      id: "bk-006",
      bookingCode: "MC-2026-077",
      clientName: "Rizky Febian & Mahalini Raharja",
      clientPhone: "+6281899001122",
      clientEmail: "rizky.lini@example.com",
      groomName: "Rizky Febian",
      brideName: "Mahalini Raharja",
      venueName: "Ritz-Carlton Mega Kuningan",
      guestCount: 700,
      eventDate: new Date("2026-11-15T00:00:00.000Z"),
      status: "COMPLETED" as const,
      totalAmount: 135000000,
      totalPaid: 135000000,
      surveyDate: new Date("2026-08-15T10:00:00.000Z"),
      picStaffName: "Bima Arya",
      notes: "Acara berjalan sukses & penuh kesan. Semua termin lunas.",
      packageId: "pkg-1",
    },
  ];

  for (const b of sampleBookings) {
    await prisma.booking.upsert({
      where: { bookingCode: b.bookingCode },
      update: b,
      create: b,
    });
  }

  // 8. Order Revisions
  const revisions = [
    {
      id: "rev-1",
      bookingId: "bk-002",
      itemName: "Gubukan Kambing Guling Khas Rempah (2 Ekor)",
      category: "Katering",
      quantity: 1,
      price: 7000000,
      notes: "Penambahan menu gubukan atas permintaan orang tua mempelai pria",
    },
    {
      id: "rev-2",
      bookingId: "bk-001",
      itemName: "Upgrade Lighting Moving Beam + Dry Ice",
      category: "Lighting",
      quantity: 1,
      price: 5500000,
      notes: "Efek kabut kirab pengantin ballroom",
    },
  ];

  for (const rev of revisions) {
    await prisma.orderRevision.upsert({
      where: { id: rev.id },
      update: rev,
      create: rev,
    });
  }

  // 9. Payments (Verifikasi Pembayaran & Termin)
  console.log("💳 Seeding Pembayaran & Bukti Transfer...");
  const payments = [
    {
      id: "pay-1",
      bookingId: "bk-001",
      termName: "Pelunasan (30%)",
      amount: 33000000,
      dueDate: new Date("2026-11-22T00:00:00.000Z"),
      proofUrl:
        "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=400&q=80",
      status: "APPROVED",
      paidAt: new Date("2026-11-21T10:00:00.000Z"),
      verifiedAt: new Date("2026-11-21T11:30:00.000Z"),
    },
    {
      id: "pay-2",
      bookingId: "bk-002",
      termName: "Termin 2 (40%)",
      amount: 50000000,
      dueDate: new Date("2026-11-10T00:00:00.000Z"),
      proofUrl:
        "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=400&q=80",
      status: "APPROVED",
      paidAt: new Date("2026-11-09T16:00:00.000Z"),
      verifiedAt: new Date("2026-11-10T09:00:00.000Z"),
    },
    {
      id: "pay-3",
      bookingId: "bk-002",
      termName: "Pelunasan (30%)",
      amount: 37500000,
      dueDate: new Date("2026-11-24T00:00:00.000Z"), // Lewat H-7 jatuh tempo & masih PENDING
      proofUrl:
        "https://images.unsplash.com/photo-1554224154-26032ffc0d07?auto=format&fit=crop&w=400&q=80",
      status: "PENDING",
      paidAt: new Date("2026-11-25T14:20:00.000Z"),
      verifiedAt: null,
    },
    {
      id: "pay-4",
      bookingId: "bk-003",
      termName: "DP 30%",
      amount: 23400000,
      dueDate: new Date("2026-11-05T00:00:00.000Z"),
      proofUrl:
        "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=400&q=80",
      status: "APPROVED",
      paidAt: new Date("2026-11-04T08:00:00.000Z"),
      verifiedAt: new Date("2026-11-04T10:00:00.000Z"),
    },
    {
      id: "pay-5",
      bookingId: "bk-003",
      termName: "Termin 2 (40%)",
      amount: 31200000,
      dueDate: new Date("2026-11-18T00:00:00.000Z"), // Jatuh tempo terlewat! (Alert!)
      proofUrl: null,
      status: "PENDING",
      paidAt: null,
      verifiedAt: null,
    },
    {
      id: "pay-6",
      bookingId: "bk-004",
      termName: "Booking Fee",
      amount: 10000000,
      dueDate: new Date("2026-11-28T00:00:00.000Z"),
      proofUrl:
        "https://images.unsplash.com/photo-1554224154-26032ffc0d07?auto=format&fit=crop&w=400&q=80",
      status: "PENDING",
      paidAt: new Date("2026-11-25T09:30:00.000Z"),
      verifiedAt: null,
    },
    {
      id: "pay-7",
      bookingId: "bk-006",
      termName: "Pelunasan Total",
      amount: 135000000,
      dueDate: new Date("2026-11-08T00:00:00.000Z"),
      proofUrl:
        "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=400&q=80",
      status: "APPROVED",
      paidAt: new Date("2026-11-07T09:30:00.000Z"),
      verifiedAt: new Date("2026-11-07T10:15:00.000Z"),
    },
  ];

  for (const pay of payments) {
    await prisma.payment.upsert({
      where: { id: pay.id },
      update: pay,
      create: pay,
    });
  }

  // 10. Pre-Event Schedules
  console.log("🗓️ Seeding Jadwal Pra-Acara & Survei...");
  const schedules = [
    {
      id: "sch-1",
      bookingId: "bk-004",
      type: "SURVEY",
      scheduledAt: new Date("2026-11-28T11:00:00.000Z"),
      location: "Sampoerna Strategic Square Grand Ballroom",
      picName: "Anisa Putri",
      status: "SCHEDULED",
      notes: "Cek tinggi ceiling untuk rigging chandelier dan akses loading gate barat.",
    },
    {
      id: "sch-2",
      bookingId: "bk-002",
      type: "FITTING",
      scheduledAt: new Date("2026-11-27T14:00:00.000Z"),
      location: "Atelier Mahligai Cinta Senopati",
      picName: "Bima Arya",
      status: "SCHEDULED",
      notes: "Fitting final busana pengantin pria & wanita (3 baju adat).",
    },
    {
      id: "sch-3",
      bookingId: "bk-003",
      type: "TASTING",
      scheduledAt: new Date("2026-12-03T13:00:00.000Z"),
      location: "Dapur Utama Kurnia Catering",
      picName: "Bima Arya",
      status: "SCHEDULED",
      notes: "Food tasting 5 menu utama dan 3 gubukan pilihan pengantin.",
    },
    {
      id: "sch-4",
      bookingId: "bk-001",
      type: "TECHNICAL_MEETING",
      scheduledAt: new Date("2026-11-28T19:00:00.000Z"),
      location: "Grand Ballroom Hotel Mulia (Loading Dekor)",
      picName: "Anisa Putri",
      status: "SCHEDULED",
      notes: "Loading dekorasi malam H-1 & check sound 8000W.",
    },
  ];

  for (const sch of schedules) {
    await prisma.preEventSchedule.upsert({
      where: { id: sch.id },
      update: sch,
      create: sch,
    });
  }

  // 11. Workspace Hari-H: Checklists, Rundown, Guests, Field Progress
  console.log("⏱️ Seeding Workspace Hari-H...");
  const checklists = [
    {
      id: "chk-1",
      bookingId: "bk-001",
      title: "Verifikasi Kelengkapan Buku Tamu & Souvenir (600 Pax)",
      category: "INTERNAL_WO",
      isCompleted: true,
    },
    {
      id: "chk-2",
      bookingId: "bk-001",
      title: "Briefing Tim Loading Dekorasi & Sound System 8.000W",
      category: "INTERNAL_WO",
      isCompleted: true,
    },
    {
      id: "chk-3",
      bookingId: "bk-001",
      title: "Test Sambungan QR Scanner Meja Resepsi",
      category: "INTERNAL_WO",
      isCompleted: false, // 66% -> alert H-3!
    },
    {
      id: "chk-4",
      bookingId: "bk-002",
      title: "Technical Meeting Vendor Bersama Pihak Gedung Balai Sudirman",
      category: "INTERNAL_WO",
      isCompleted: false,
    },
    {
      id: "chk-5",
      bookingId: "bk-002",
      title: "Finalisasi Data Tamu VIP & Meja Reservasi Keluarga",
      category: "CLIENT",
      isCompleted: false,
    },
  ];

  for (const c of checklists) {
    await prisma.checklistItem.upsert({
      where: { id: c.id },
      update: c,
      create: c,
    });
  }

  const rundown = [
    {
      id: "rd-1",
      bookingId: "bk-001",
      time: "06:00 - 07:30",
      activity: "Makeup Pengantin, Orang Tua, dan Bridesmaids",
      pic: "MUA Sekar Wangi & PIC Bima Arya",
      notes: "Kamar Presidential Suite 801",
      order: 1,
    },
    {
      id: "rd-2",
      bookingId: "bk-001",
      time: "08:00 - 09:30",
      activity: "Prosesi Akad Nikah & Ijab Kabul Sakral",
      pic: "Penghulu KUA, MC Rian, & WO Team",
      notes: "Microphone wireless, baki mahar, dan sound background lembut",
      order: 2,
    },
    {
      id: "rd-3",
      bookingId: "bk-001",
      time: "10:00 - 11:00",
      activity: "Sesi Foto Keluarga Inti & Touch-up Busana Resepsi",
      pic: "Fotografer Lumina & Kru Busana",
      notes: "Sameday edit video diputar saat transisi tamu masuk",
      order: 3,
    },
    {
      id: "rd-4",
      bookingId: "bk-001",
      time: "11:30 - 14:00",
      activity: "Grand Wedding Reception (Kirab Pengantin, Ramah Tamah, Hiburan)",
      pic: "All Crew WO (10 Personil)",
      notes: "Dry ice dinyalakan tepat saat pengantin melangkah ke panggung",
      order: 4,
    },
  ];

  for (const r of rundown) {
    await prisma.rundownItem.upsert({
      where: { id: r.id },
      update: r,
      create: r,
    });
  }

  const guests = [
    {
      id: "gst-1",
      bookingId: "bk-001",
      guestName: "Bpk. Haryanto & Ibu Sari (VIP Keluarga)",
      pax: 2,
      isAttending: true,
      isCheckedIn: true,
      checkedInAt: new Date("2026-11-26T08:15:00.000Z"),
      qrCode: "QR-VIP-001",
    },
    {
      id: "gst-2",
      bookingId: "bk-001",
      guestName: "Dr. Hendra Kusuma",
      pax: 2,
      isAttending: true,
      isCheckedIn: true,
      checkedInAt: new Date("2026-11-26T08:40:00.000Z"),
      qrCode: "QR-VIP-002",
    },
    {
      id: "gst-3",
      bookingId: "bk-001",
      guestName: "Clarissa Putri & Partner",
      pax: 2,
      isAttending: true,
      isCheckedIn: false,
      checkedInAt: null,
      qrCode: "QR-REG-003",
    },
    {
      id: "gst-4",
      bookingId: "bk-001",
      guestName: "Rekan Kantor Divisi Tech",
      pax: 4,
      isAttending: true,
      isCheckedIn: false,
      checkedInAt: null,
      qrCode: "QR-REG-004",
    },
  ];

  for (const g of guests) {
    await prisma.guestRsvp.upsert({
      where: { id: g.id },
      update: g,
      create: g,
    });
  }

  const fieldProgress = [
    {
      id: "fp-1",
      bookingId: "bk-001",
      stage: "LOADING_DEKOR",
      photoUrl:
        "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=600&q=80",
      notes: "Pemasangan panggung pelaminan 12m dan chandelier tengah sudah selesai 100%.",
      uploadedBy: "Tim Rigging & Loading (Koord. Andi)",
      status: "VERIFIED",
    },
    {
      id: "fp-2",
      bookingId: "bk-001",
      stage: "CHECK_SOUND",
      photoUrl:
        "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=600&q=80",
      notes: "Sound system 8.000W dan lighting moving beam sudah ditest.",
      uploadedBy: "Harmoni Audio Tech",
      status: "PENDING",
    },
  ];

  for (const fp of fieldProgress) {
    await prisma.fieldProgress.upsert({
      where: { id: fp.id },
      update: fp,
      create: fp,
    });
  }

  // 12. Property Allocation & Vendor Assignments
  await prisma.propertyAllocation.upsert({
    where: { id: "alloc-1" },
    update: {
      propertyId: "prop-1",
      bookingId: "bk-002",
      eventDate: new Date("2026-12-01T00:00:00.000Z"),
      quantity: 1,
      status: "BOOKED",
    },
    create: {
      id: "alloc-1",
      propertyId: "prop-1",
      bookingId: "bk-002",
      eventDate: new Date("2026-12-01T00:00:00.000Z"),
      quantity: 1,
      status: "BOOKED",
    },
  });

  await prisma.propertyAllocation.upsert({
    where: { id: "alloc-2" },
    update: {
      propertyId: "prop-2",
      bookingId: "bk-001",
      eventDate: new Date("2026-11-29T00:00:00.000Z"),
      quantity: 1,
      status: "BOOKED",
    },
    create: {
      id: "alloc-2",
      propertyId: "prop-2",
      bookingId: "bk-001",
      eventDate: new Date("2026-11-29T00:00:00.000Z"),
      quantity: 1,
      status: "BOOKED",
    },
  });

  const assignments = [
    {
      id: "va-1",
      vendorId: "vnd-1",
      bookingId: "bk-001",
      agreedFee: 15000000,
      commission: 1500000,
      paymentStatus: "PAID",
    },
    {
      id: "va-2",
      vendorId: "vnd-2",
      bookingId: "bk-001",
      agreedFee: 42000000,
      commission: 4200000,
      paymentStatus: "PAID",
    },
    {
      id: "va-3",
      vendorId: "vnd-3",
      bookingId: "bk-001",
      agreedFee: 12000000,
      commission: 1200000,
      paymentStatus: "UNPAID",
    },
    {
      id: "va-4",
      vendorId: "vnd-4",
      bookingId: "bk-002",
      agreedFee: 4000000,
      commission: 400000,
      paymentStatus: "UNPAID",
    },
  ];

  for (const va of assignments) {
    await prisma.vendorAssignment.upsert({
      where: { id: va.id },
      update: va,
      create: va,
    });
  }

  // 13. Blocked Dates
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
      create: bDate,
    });
  }

  // 14. Audit Logs
  console.log("📝 Seeding Audit Log...");
  const logCount = await prisma.auditLog.count();
  if (logCount === 0) {
    await prisma.auditLog.createMany({
      data: [
        {
          userName: "Siti Rahmawati (Admin)",
          action: "VERIFIKASI_PEMBAYARAN",
          details: "Menyetujui Bukti Transfer Pelunasan Booking #MC-2026-089 (Rp 33.000.000)",
        },
        {
          userName: "Bima Arya (Staff)",
          action: "UPDATE_RUNDOWN",
          details: "Memperbarui jadwal kirab pengantin pada Booking #MC-2026-089",
        },
        {
          userName: "Anisa Putri (Staff)",
          action: "ADD_REVISION",
          details: "Menambahkan 2 Ekor Kambing Guling pada Booking #MC-2026-094",
        },
      ],
    });
  }

  console.log("✨ Seeding Lengkap Admin Panel Berhasil!");
}

main()
  .catch(async (e) => {
    console.error("❌ Error seeding admin data:", e);
    await prisma.$disconnect();
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    process.exit(0);
  });
