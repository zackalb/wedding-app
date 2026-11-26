import { connection } from "next/server";
import { prisma } from "@/lib/prisma";
import { InventoryView, PropertyRow } from "@/components/admin/InventoryView";

export default async function AdminInventarisPage() {
  await connection();

  const [dbProps, dbBookings] = await Promise.all([
    prisma.decorationProperty.findMany({
      include: {
        allocations: {
          include: { booking: true },
        },
      },
      orderBy: { code: "asc" },
    }),
    prisma.booking.findMany({
      where: { status: { notIn: ["CANCELLED", "COMPLETED"] } },
      orderBy: { eventDate: "asc" },
      select: { id: true, bookingCode: true, clientName: true, eventDate: true },
    }),
  ]);

  const properties: PropertyRow[] = dbProps.map((p) => ({
    id: p.id,
    code: p.code,
    name: p.name,
    category: p.category,
    totalStock: p.totalStock,
    condition: p.condition,
    allocations: p.allocations.map((a) => ({
      id: a.id,
      bookingCode: a.booking.bookingCode,
      clientName: a.booking.clientName,
      eventDate: a.eventDate.toISOString(),
      quantity: a.quantity,
      status: a.status,
    })),
  }));

  const bookings = dbBookings.map((b) => ({
    id: b.id,
    bookingCode: b.bookingCode,
    clientName: b.clientName,
    eventDate: b.eventDate.toISOString(),
  }));

  return <InventoryView properties={properties} bookings={bookings} />;
}
