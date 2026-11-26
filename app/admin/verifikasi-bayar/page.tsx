import { connection } from "next/server";
import { prisma } from "@/lib/prisma";
import { PaymentsVerifyView, PaymentQueueRow } from "@/components/admin/PaymentsVerifyView";

export default async function AdminVerifikasiBayarPage() {
  await connection();

  const [dbPayments, dbBookings] = await Promise.all([
    prisma.payment.findMany({
      include: { booking: true },
      orderBy: { createdAt: "desc" },
    }),
    prisma.booking.findMany({
      where: { status: { not: "CANCELLED" } },
      select: { id: true, bookingCode: true, clientName: true },
      orderBy: { eventDate: "asc" },
    }),
  ]);

  const payments: PaymentQueueRow[] = dbPayments.map((p) => ({
    id: p.id,
    bookingId: p.bookingId,
    bookingCode: p.booking.bookingCode,
    clientName: p.booking.clientName,
    termName: p.termName,
    amount: Number(p.amount),
    dueDate: p.dueDate?.toISOString() || null,
    proofUrl: p.proofUrl,
    status: p.status,
    rejectionReason: p.rejectionReason,
    paidAt: p.paidAt?.toISOString() || null,
  }));

  return <PaymentsVerifyView payments={payments} bookings={dbBookings} />;
}
