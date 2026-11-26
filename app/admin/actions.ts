"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import type { BookingStatus } from "@/lib/generated/prisma/enums";

async function logAudit(action: string, details: string, userName = "Siti Rahmawati (Admin)") {
  try {
    await prisma.auditLog.create({
      data: { userName, action, details },
    });
  } catch {
    // non-fatal
  }
}

function revalidateAll() {
  revalidatePath("/admin", "layout");
  revalidatePath("/");
}

/* ==================== 1. BOOKING & ORDER ACTIONS ==================== */

export async function createBookingAction(input: {
  clientName: string;
  clientPhone: string;
  clientEmail?: string;
  venueName: string;
  guestCount: number;
  eventDate: string;
  packageId?: string;
  totalAmount: number;
  picStaffName?: string;
  notes?: string;
  status?: BookingStatus;
}) {
  const code = `MC-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`;
  const booking = await prisma.booking.create({
    data: {
      bookingCode: code,
      clientName: input.clientName,
      clientPhone: input.clientPhone,
      clientEmail: input.clientEmail || null,
      venueName: input.venueName,
      guestCount: input.guestCount,
      eventDate: new Date(`${input.eventDate}T00:00:00.000Z`),
      status: input.status || "LEAD",
      totalAmount: input.totalAmount,
      totalPaid: 0,
      picStaffName: input.picStaffName || "Bima Arya",
      notes: input.notes || null,
      packageId: input.packageId || null,
    },
  });

  await logAudit("CREATE_BOOKING", `Membuat pesanan baru #${code} (${input.clientName})`);
  revalidateAll();
  return { ok: true, id: booking.id, bookingCode: code };
}

export async function updateBookingStatusAction(bookingId: string, status: BookingStatus) {
  const booking = await prisma.booking.update({
    where: { id: bookingId },
    data: { status },
  });
  await logAudit("UPDATE_STATUS_PESANAN", `Ubah status #${booking.bookingCode} ke ${status}`);
  revalidateAll();
  return { ok: true };
}

export async function addOrderRevisionAction(input: {
  bookingId: string;
  itemName: string;
  category: string;
  quantity: number;
  price: number;
  notes?: string;
}) {
  const lineTotal = input.quantity * input.price;
  await prisma.$transaction(async (tx) => {
    await tx.orderRevision.create({
      data: {
        bookingId: input.bookingId,
        itemName: input.itemName,
        category: input.category,
        quantity: input.quantity,
        price: input.price,
        notes: input.notes || null,
      },
    });
    const current = await tx.booking.findUniqueOrThrow({ where: { id: input.bookingId } });
    await tx.booking.update({
      where: { id: input.bookingId },
      data: { totalAmount: Number(current.totalAmount) + lineTotal },
    });
  });

  await logAudit(
    "ADD_REVISION",
    `Menambah item revisi "${input.itemName}" (${input.quantity}x) senilai Rp ${lineTotal.toLocaleString("id-ID")}`
  );
  revalidateAll();
  return { ok: true };
}

/* ==================== 2. JADWAL PRA-ACARA ACTIONS ==================== */

export async function createScheduleAction(input: {
  bookingId: string;
  type: string;
  scheduledAt: string;
  location: string;
  picName: string;
  notes?: string;
}) {
  await prisma.preEventSchedule.create({
    data: {
      bookingId: input.bookingId,
      type: input.type,
      scheduledAt: new Date(input.scheduledAt),
      location: input.location,
      picName: input.picName,
      status: "SCHEDULED",
      notes: input.notes || null,
    },
  });
  await logAudit("CREATE_SCHEDULE", `Jadwal ${input.type} di ${input.location} (PIC: ${input.picName})`);
  revalidateAll();
  return { ok: true };
}

export async function updateScheduleStatusAction(id: string, status: string) {
  await prisma.preEventSchedule.update({
    where: { id },
    data: { status },
  });
  await logAudit("UPDATE_SCHEDULE", `Status jadwal ${id} diubah ke ${status}`);
  revalidateAll();
  return { ok: true };
}

/* ==================== 3. WORKSPACE HARI-H ACTIONS ==================== */

export async function toggleChecklistAction(id: string, isCompleted: boolean) {
  await prisma.checklistItem.update({
    where: { id },
    data: { isCompleted, completedAt: isCompleted ? new Date() : null },
  });
  revalidateAll();
  return { ok: true };
}

export async function addChecklistAction(input: {
  bookingId: string;
  title: string;
  category: string;
}) {
  await prisma.checklistItem.create({
    data: {
      bookingId: input.bookingId,
      title: input.title,
      category: input.category,
    },
  });
  revalidateAll();
  return { ok: true };
}

export async function addRundownAction(input: {
  bookingId: string;
  time: string;
  activity: string;
  pic: string;
  notes?: string;
}) {
  const count = await prisma.rundownItem.count({ where: { bookingId: input.bookingId } });
  await prisma.rundownItem.create({
    data: {
      bookingId: input.bookingId,
      time: input.time,
      activity: input.activity,
      pic: input.pic,
      notes: input.notes || null,
      order: count + 1,
    },
  });
  await logAudit("UPDATE_RUNDOWN", `Menambah item rundown: ${input.time} - ${input.activity}`);
  revalidateAll();
  return { ok: true };
}

export async function deleteRundownAction(id: string) {
  await prisma.rundownItem.delete({ where: { id } });
  revalidateAll();
  return { ok: true };
}

export async function addGuestAction(input: {
  bookingId: string;
  guestName: string;
  pax: number;
}) {
  const code = `QR-${Math.floor(100000 + Math.random() * 900000)}`;
  await prisma.guestRsvp.create({
    data: {
      bookingId: input.bookingId,
      guestName: input.guestName,
      pax: input.pax,
      isAttending: true,
      isCheckedIn: false,
      qrCode: code,
    },
  });
  revalidateAll();
  return { ok: true };
}

export async function toggleGuestCheckinAction(id: string, isCheckedIn: boolean) {
  await prisma.guestRsvp.update({
    where: { id },
    data: { isCheckedIn, checkedInAt: isCheckedIn ? new Date() : null },
  });
  revalidateAll();
  return { ok: true };
}

export async function addFieldProgressAction(input: {
  bookingId: string;
  stage: string;
  photoUrl: string;
  notes: string;
  uploadedBy: string;
}) {
  await prisma.fieldProgress.create({
    data: {
      bookingId: input.bookingId,
      stage: input.stage,
      photoUrl: input.photoUrl,
      notes: input.notes,
      uploadedBy: input.uploadedBy,
      status: "PENDING",
    },
  });
  revalidateAll();
  return { ok: true };
}

export async function verifyFieldProgressAction(id: string) {
  await prisma.fieldProgress.update({
    where: { id },
    data: { status: "VERIFIED" },
  });
  await logAudit("VERIFY_FIELD_PROGRESS", `Verifikasi laporan progres lapangan ID ${id}`);
  revalidateAll();
  return { ok: true };
}

/* ==================== 4. KATALOG & INVENTARIS ANTI-BENTROK ==================== */

export async function savePackageAction(input: {
  id?: string;
  name: string;
  theme: string;
  price: number;
  guestCapacity: number;
  coverImage: string;
  description: string;
  facilities: string[];
}) {
  const slug =
    input.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "") +
    (input.id ? "" : `-${Math.floor(10 + Math.random() * 90)}`);

  if (input.id) {
    await prisma.weddingPackage.update({
      where: { id: input.id },
      data: {
        name: input.name,
        theme: input.theme,
        price: input.price,
        guestCapacity: input.guestCapacity,
        coverImage: input.coverImage,
        description: input.description,
        facilities: JSON.stringify(input.facilities),
      },
    });
    await logAudit("UPDATE_PACKAGE", `Memperbarui paket "${input.name}"`);
  } else {
    await prisma.weddingPackage.create({
      data: {
        slug,
        name: input.name,
        theme: input.theme,
        price: input.price,
        guestCapacity: input.guestCapacity,
        coverImage: input.coverImage,
        description: input.description,
        facilities: JSON.stringify(input.facilities),
        isFeatured: true,
      },
    });
    await logAudit("CREATE_PACKAGE", `Menambahkan paket baru "${input.name}"`);
  }
  revalidateAll();
  return { ok: true };
}

export async function deletePackageAction(id: string) {
  await prisma.weddingPackage.delete({ where: { id } });
  await logAudit("DELETE_PACKAGE", `Menghapus paket ID ${id}`);
  revalidateAll();
  return { ok: true };
}

export async function saveAddOnAction(input: {
  name: string;
  category: string;
  price: number;
  unit: string;
}) {
  await prisma.addOn.create({
    data: {
      name: input.name,
      category: input.category,
      price: input.price,
      unit: input.unit,
      isPopular: true,
    },
  });
  await logAudit("CREATE_ADDON", `Menambah item custom/add-on "${input.name}"`);
  revalidateAll();
  return { ok: true };
}

export async function deleteAddOnAction(id: string) {
  await prisma.addOn.delete({ where: { id } });
  revalidateAll();
  return { ok: true };
}

export async function createPropertyAction(input: {
  code: string;
  name: string;
  category: string;
  totalStock: number;
  condition: string;
  photoUrl?: string;
}) {
  await prisma.decorationProperty.create({
    data: {
      code: input.code,
      name: input.name,
      category: input.category,
      totalStock: input.totalStock,
      condition: input.condition,
      photoUrl: input.photoUrl || null,
    },
  });
  await logAudit("CREATE_PROPERTY", `Menambah properti ${input.code} - ${input.name}`);
  revalidateAll();
  return { ok: true };
}

export async function updatePropertyConditionAction(id: string, condition: string) {
  await prisma.decorationProperty.update({
    where: { id },
    data: { condition },
  });
  await logAudit("UPDATE_PROPERTY", `Kondisi properti ${id} diubah ke ${condition}`);
  revalidateAll();
  return { ok: true };
}

export async function allocatePropertyAction(input: {
  propertyId: string;
  bookingId: string;
  quantity: number;
}) {
  const [property, booking] = await Promise.all([
    prisma.decorationProperty.findUnique({ where: { id: input.propertyId } }),
    prisma.booking.findUnique({ where: { id: input.bookingId } }),
  ]);

  if (!property || !booking) {
    return { ok: false, error: "Properti atau pesanan tidak ditemukan." };
  }

  if (property.condition !== "BAIK") {
    return {
      ok: false,
      error: `Properti "${property.name}" berstatus ${property.condition} dan tidak dapat dialokasikan.`,
    };
  }

  const sameDateAllocations = await prisma.propertyAllocation.findMany({
    where: {
      propertyId: input.propertyId,
      eventDate: booking.eventDate,
      status: "BOOKED",
    },
  });

  const usedStock = sameDateAllocations.reduce((sum, a) => sum + a.quantity, 0);
  const availableStock = property.totalStock - usedStock;

  if (input.quantity > availableStock) {
    return {
      ok: false,
      error: `Bentrok Jadwal! Stok "${property.name}" pada tanggal tersebut tersisa ${availableStock} unit (diminta ${input.quantity} unit).`,
    };
  }

  await prisma.propertyAllocation.create({
    data: {
      propertyId: input.propertyId,
      bookingId: input.bookingId,
      eventDate: booking.eventDate,
      quantity: input.quantity,
      status: "BOOKED",
    },
  });

  await logAudit(
    "ALLOCATE_PROPERTY",
    `Alokasi ${input.quantity}x ${property.name} untuk #${booking.bookingCode}`
  );
  revalidateAll();
  return { ok: true };
}

/* ==================== 5. KEUANGAN & VERIFIKASI BAYAR ==================== */

export async function verifyPaymentAction(input: {
  paymentId: string;
  decision: "APPROVED" | "REJECTED";
  rejectionReason?: string;
}) {
  const payment = await prisma.payment.update({
    where: { id: input.paymentId },
    data: {
      status: input.decision,
      rejectionReason: input.decision === "REJECTED" ? input.rejectionReason || "Bukti tidak valid" : null,
      verifiedAt: new Date(),
    },
    include: { booking: true },
  });

  if (input.decision === "APPROVED") {
    const allApproved = await prisma.payment.findMany({
      where: { bookingId: payment.bookingId, status: "APPROVED" },
    });
    const newTotalPaid = allApproved.reduce((sum, p) => sum + Number(p.amount), 0);
    await prisma.booking.update({
      where: { id: payment.bookingId },
      data: { totalPaid: newTotalPaid },
    });
  }

  await logAudit(
    "VERIFIKASI_PEMBAYARAN",
    `${input.decision === "APPROVED" ? "Menyetujui" : "Menolak"} ${payment.termName} #${payment.booking.bookingCode} (${input.rejectionReason || "Valid"})`
  );
  revalidateAll();
  return { ok: true };
}

export async function createPaymentRecordAction(input: {
  bookingId: string;
  termName: string;
  amount: number;
  dueDate?: string;
  proofUrl?: string;
}) {
  await prisma.payment.create({
    data: {
      bookingId: input.bookingId,
      termName: input.termName,
      amount: input.amount,
      dueDate: input.dueDate ? new Date(`${input.dueDate}T00:00:00.000Z`) : null,
      proofUrl: input.proofUrl || "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=400&q=80",
      status: "PENDING",
      paidAt: new Date(),
    },
  });
  await logAudit("CREATE_PAYMENT", `Input termin ${input.termName} sebesar Rp ${input.amount.toLocaleString("id-ID")}`);
  revalidateAll();
  return { ok: true };
}

/* ==================== 6. VENDOR, GALERI, CMS, RBAC & SETTINGS ==================== */

export async function createVendorAction(input: {
  name: string;
  role: string;
  phone: string;
  baseRate: number;
}) {
  await prisma.vendor.create({
    data: {
      name: input.name,
      role: input.role,
      phone: input.phone,
      baseRate: input.baseRate,
      status: "ACTIVE",
    },
  });
  await logAudit("CREATE_VENDOR", `Menambah vendor/kru ${input.name} (${input.role})`);
  revalidateAll();
  return { ok: true };
}

export async function assignVendorAction(input: {
  vendorId: string;
  bookingId: string;
  agreedFee: number;
  commission: number;
}) {
  await prisma.vendorAssignment.create({
    data: {
      vendorId: input.vendorId,
      bookingId: input.bookingId,
      agreedFee: input.agreedFee,
      commission: input.commission,
      paymentStatus: "UNPAID",
    },
  });
  await logAudit("ASSIGN_VENDOR", `Penugasan vendor ID ${input.vendorId} ke booking ${input.bookingId}`);
  revalidateAll();
  return { ok: true };
}

export async function toggleVendorPaymentStatusAction(id: string, paymentStatus: string) {
  await prisma.vendorAssignment.update({
    where: { id },
    data: { paymentStatus },
  });
  revalidateAll();
  return { ok: true };
}

export async function createGalleryItemAction(input: {
  title: string;
  theme: string;
  location: string;
  imageUrl: string;
  caption?: string;
}) {
  await prisma.galleryItem.create({
    data: {
      title: input.title,
      theme: input.theme,
      location: input.location,
      imageUrl: input.imageUrl,
      caption: input.caption || null,
    },
  });
  await logAudit("CREATE_GALLERY", `Menambah foto galeri "${input.title}"`);
  revalidateAll();
  return { ok: true };
}

export async function deleteGalleryItemAction(id: string) {
  await prisma.galleryItem.delete({ where: { id } });
  revalidateAll();
  return { ok: true };
}

export async function saveSystemSettingAction(key: string, value: string) {
  await prisma.systemSetting.upsert({
    where: { key },
    update: { value },
    create: { key, value },
  });
  await logAudit("UPDATE_SETTING", `Memperbarui konfigurasi sistem: ${key}`);
  revalidateAll();
  return { ok: true };
}

export async function createFaqAction(input: { question: string; answer: string }) {
  const count = await prisma.faqItem.count();
  await prisma.faqItem.create({
    data: { question: input.question, answer: input.answer, order: count, isActive: true },
  });
  await logAudit("CREATE_FAQ", `Menambah FAQ baru: ${input.question}`);
  revalidateAll();
  return { ok: true };
}

export async function deleteFaqAction(id: string) {
  await prisma.faqItem.delete({ where: { id } });
  revalidateAll();
  return { ok: true };
}

export async function createTestimonialAction(input: {
  coupleName: string;
  packageName: string;
  eventDate: string;
  rating: number;
  comment: string;
  photoUrl: string;
  avatarUrl: string;
}) {
  await prisma.testimonial.create({ data: input });
  await logAudit("CREATE_TESTIMONIAL", `Menambah testimoni ${input.coupleName}`);
  revalidateAll();
  return { ok: true };
}

export async function deleteTestimonialAction(id: string) {
  await prisma.testimonial.delete({ where: { id } });
  revalidateAll();
  return { ok: true };
}

export async function saveUserAction(input: {
  name: string;
  email: string;
  role: string;
  phone?: string;
}) {
  await prisma.user.upsert({
    where: { email: input.email },
    update: { name: input.name, role: input.role, phone: input.phone || null },
    create: { name: input.name, email: input.email, role: input.role, phone: input.phone || null },
  });
  await logAudit("UPDATE_USER_RBAC", `Simpan akun ${input.email} dengan role ${input.role}`);
  revalidateAll();
  return { ok: true };
}

export async function deleteUserAction(id: string) {
  await prisma.user.delete({ where: { id } });
  await logAudit("DELETE_USER", `Menghapus akun ID ${id}`);
  revalidateAll();
  return { ok: true };
}
