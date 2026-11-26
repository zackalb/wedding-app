import { connection } from "next/server";
import { prisma } from "@/lib/prisma";
import { OrdersView, OrderRow, SimplePackageOption } from "@/components/admin/OrdersView";

export default async function AdminOrdersPage() {
  await connection();

  const [dbBookings, dbPackages] = await Promise.all([
    prisma.booking.findMany({
      include: {
        package: true,
        revisions: { orderBy: { createdAt: "desc" } },
      },
      orderBy: { createdAt: "desc" },
    }),
    prisma.weddingPackage.findMany({ orderBy: { order: "asc" } }),
  ]);

  const orders: OrderRow[] = dbBookings.map((b) => ({
    id: b.id,
    bookingCode: b.bookingCode,
    clientName: b.clientName,
    clientPhone: b.clientPhone,
    clientEmail: b.clientEmail,
    venueName: b.venueName,
    guestCount: b.guestCount,
    eventDate: b.eventDate.toISOString(),
    status: b.status,
    totalAmount: Number(b.totalAmount),
    totalPaid: Number(b.totalPaid),
    picStaffName: b.picStaffName,
    notes: b.notes,
    packageId: b.packageId,
    packageName: b.package?.name || "Paket Custom",
    revisions: b.revisions.map((r) => ({
      id: r.id,
      itemName: r.itemName,
      category: r.category,
      quantity: r.quantity,
      price: Number(r.price),
      notes: r.notes,
      createdAt: r.createdAt.toISOString(),
    })),
  }));

  const packages: SimplePackageOption[] = dbPackages.map((p) => ({
    id: p.id,
    name: p.name,
    price: Number(p.price),
    guestCapacity: p.guestCapacity,
  }));

  return <OrdersView orders={orders} packages={packages} />;
}
