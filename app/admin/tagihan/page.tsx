import { connection } from "next/server";
import { prisma } from "@/lib/prisma";
import {
  BillingDocumentsView,
  BillingBookingData,
} from "@/components/admin/BillingDocumentsView";

export default async function AdminTagihanPage({
  searchParams,
}: {
  searchParams: Promise<{ booking?: string }>;
}) {
  await connection();
  const params = await searchParams;

  const dbBookings = await prisma.booking.findMany({
    where: { status: { not: "CANCELLED" } },
    include: {
      package: true,
      revisions: true,
      payments: { orderBy: { createdAt: "desc" } },
      allocations: { include: { property: true } },
    },
    orderBy: { eventDate: "asc" },
  });

  const bookings: BillingBookingData[] = dbBookings.map((b) => ({
    id: b.id,
    bookingCode: b.bookingCode,
    clientName: b.clientName,
    clientPhone: b.clientPhone,
    venueName: b.venueName || "Venue Belum Ditentukan",
    guestCount: b.guestCount,
    eventDate: b.eventDate.toISOString(),
    packageName: b.package?.name || "Paket Custom",
    packagePrice: Number(b.package?.price || b.totalAmount),
    totalAmount: Number(b.totalAmount),
    totalPaid: Number(b.totalPaid),
    revisions: b.revisions.map((r) => ({
      itemName: r.itemName,
      quantity: r.quantity,
      price: Number(r.price),
    })),
    payments: b.payments.map((p) => ({
      id: p.id,
      termName: p.termName,
      amount: Number(p.amount),
      status: p.status,
      verifiedAt: p.verifiedAt?.toISOString() || null,
    })),
    allocations: b.allocations.map((a) => ({
      propertyCode: a.property.code,
      propertyName: a.property.name,
      quantity: a.quantity,
    })),
  }));

  return (
    <BillingDocumentsView
      bookings={bookings}
      initialBookingId={params.booking}
    />
  );
}
