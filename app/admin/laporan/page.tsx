import { connection } from "next/server";
import { prisma } from "@/lib/prisma";
import {
  ReportsView,
  EventProfitRow,
  VendorCommissionRow,
} from "@/components/admin/ReportsView";

export default async function AdminLaporanPage() {
  await connection();

  const [dbBookings, dbAssignments] = await Promise.all([
    prisma.booking.findMany({
      where: { status: { not: "CANCELLED" } },
      include: { vendorAssignments: true },
      orderBy: { eventDate: "desc" },
    }),
    prisma.vendorAssignment.findMany({
      include: { vendor: true, booking: true },
      orderBy: { createdAt: "desc" },
    }),
  ]);

  const eventProfits: EventProfitRow[] = dbBookings.map((b) => {
    const revenue = Number(b.totalAmount);
    const vendorCost = b.vendorAssignments.reduce(
      (sum, va) => sum + Number(va.agreedFee),
      0
    );
    const commissionTotal = b.vendorAssignments.reduce(
      (sum, va) => sum + Number(va.commission),
      0
    );
    const netProfit = revenue - vendorCost;
    const marginPct = revenue > 0 ? Math.round((netProfit / revenue) * 100) : 0;

    return {
      id: b.id,
      bookingCode: b.bookingCode,
      clientName: b.clientName,
      eventDate: b.eventDate.toISOString(),
      revenue,
      vendorCost,
      commissionTotal,
      netProfit,
      marginPct,
    };
  });

  const commissions: VendorCommissionRow[] = dbAssignments.map((va) => ({
    id: va.id,
    vendorName: va.vendor.name,
    role: va.vendor.role,
    bookingCode: va.booking.bookingCode,
    clientName: va.booking.clientName,
    agreedFee: Number(va.agreedFee),
    commission: Number(va.commission),
    paymentStatus: va.paymentStatus,
  }));

  return <ReportsView eventProfits={eventProfits} commissions={commissions} />;
}
