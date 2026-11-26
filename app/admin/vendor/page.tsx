import { connection } from "next/server";
import { prisma } from "@/lib/prisma";
import { VendorsView, VendorRow } from "@/components/admin/VendorsView";

export default async function AdminVendorPage() {
  await connection();

  const [dbVendors, dbBookings] = await Promise.all([
    prisma.vendor.findMany({
      include: {
        assignments: {
          include: { booking: true },
        },
      },
      orderBy: { name: "asc" },
    }),
    prisma.booking.findMany({
      where: { status: { not: "CANCELLED" } },
      select: { id: true, bookingCode: true, clientName: true, eventDate: true },
      orderBy: { eventDate: "asc" },
    }),
  ]);

  const vendors: VendorRow[] = dbVendors.map((v) => ({
    id: v.id,
    name: v.name,
    role: v.role,
    phone: v.phone,
    baseRate: Number(v.baseRate),
    status: v.status,
    assignments: v.assignments.map((a) => ({
      id: a.id,
      bookingCode: a.booking.bookingCode,
      clientName: a.booking.clientName,
      eventDate: a.booking.eventDate.toISOString(),
      agreedFee: Number(a.agreedFee),
      commission: Number(a.commission),
      paymentStatus: a.paymentStatus,
    })),
  }));

  const bookings = dbBookings.map((b) => ({
    id: b.id,
    bookingCode: b.bookingCode,
    clientName: b.clientName,
    eventDate: b.eventDate.toISOString(),
  }));

  return <VendorsView vendors={vendors} bookings={bookings} />;
}
