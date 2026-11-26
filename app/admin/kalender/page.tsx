import { connection } from "next/server";
import { prisma } from "@/lib/prisma";
import { CalendarView, CalendarEventItem } from "@/components/admin/CalendarView";

export default async function AdminKalenderPage() {
  await connection();

  const [bookings, schedules, blockedDates] = await Promise.all([
    prisma.booking.findMany({
      where: { status: { not: "CANCELLED" } },
      include: { package: true },
    }),
    prisma.preEventSchedule.findMany({
      include: { booking: true },
    }),
    prisma.blockedDate.findMany(),
  ]);

  const events: CalendarEventItem[] = [
    ...bookings.map((b) => ({
      id: `bk-${b.id}`,
      date: b.eventDate.toISOString().split("T")[0],
      title: `Hari-H: ${b.clientName}`,
      location: b.venueName || "Venue Belum Diisi",
      pic: `${b.picStaffName || "Tim WO"} (${b.package?.name || "Paket Custom"})`,
      category: "WEDDING_DAY" as const,
      bookingId: b.id,
    })),
    ...schedules.map((s) => ({
      id: `sch-${s.id}`,
      date: s.scheduledAt.toISOString().split("T")[0],
      title: `${s.type === "SURVEY" ? "Survei" : s.type === "TECHNICAL_MEETING" ? "Loading" : s.type}: ${s.booking.clientName.split("&")[0]}`,
      location: s.location,
      pic: s.picName,
      category:
        s.type === "SURVEY"
          ? ("SURVEY" as const)
          : s.type === "TECHNICAL_MEETING"
          ? ("LOADING" as const)
          : ("FITTING" as const),
      bookingId: s.bookingId,
    })),
    ...blockedDates.map((bd) => ({
      id: `blk-${bd.id}`,
      date: bd.date.toISOString().split("T")[0],
      title: `Terkunci: ${bd.reason}`,
      location: "Seluruh Tim WO",
      pic: bd.reason,
      category: "BLOCKED" as const,
    })),
  ];

  return <CalendarView events={events} />;
}
