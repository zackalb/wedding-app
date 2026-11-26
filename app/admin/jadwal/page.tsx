import { connection } from "next/server";
import { prisma } from "@/lib/prisma";
import { SchedulesView, ScheduleRow } from "@/components/admin/SchedulesView";

export default async function AdminSchedulesPage() {
  await connection();

  const [dbSchedules, dbBookings, dbStaff] = await Promise.all([
    prisma.preEventSchedule.findMany({
      include: { booking: true },
      orderBy: { scheduledAt: "asc" },
    }),
    prisma.booking.findMany({
      where: { status: { not: "CANCELLED" } },
      orderBy: { eventDate: "asc" },
      select: { id: true, bookingCode: true, clientName: true },
    }),
    prisma.user.findMany({
      where: { role: { in: ["ADMIN", "STAFF"] } },
      select: { name: true },
    }),
  ]);

  const schedules: ScheduleRow[] = dbSchedules.map((s) => ({
    id: s.id,
    bookingId: s.bookingId,
    bookingCode: s.booking.bookingCode,
    clientName: s.booking.clientName,
    type: s.type,
    scheduledAt: s.scheduledAt.toISOString(),
    location: s.location,
    picName: s.picName,
    status: s.status,
    notes: s.notes,
  }));

  const staffNames = dbStaff.length > 0 ? dbStaff.map((u) => u.name) : ["Bima Arya", "Anisa Putri"];

  return <SchedulesView schedules={schedules} bookings={dbBookings} staffNames={staffNames} />;
}
