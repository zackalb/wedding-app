import { connection } from "next/server";
import { prisma } from "@/lib/prisma";
import {
  ProjectWorkspaceView,
  WorkspaceProjectData,
} from "@/components/admin/ProjectWorkspaceView";

export default async function AdminProyekPage({
  searchParams,
}: {
  searchParams: Promise<{ booking?: string }>;
}) {
  await connection();
  const params = await searchParams;

  const dbBookings = await prisma.booking.findMany({
    where: { status: { not: "CANCELLED" } },
    include: {
      checklists: true,
      rundown: { orderBy: { order: "asc" } },
      guests: true,
      fieldProgress: { orderBy: { createdAt: "desc" } },
    },
    orderBy: { eventDate: "asc" },
  });

  const projects: WorkspaceProjectData[] = dbBookings.map((b) => ({
    id: b.id,
    bookingCode: b.bookingCode,
    clientName: b.clientName,
    eventDate: b.eventDate.toISOString(),
    venueName: b.venueName || "Venue Belum Diisi",
    guestCount: b.guestCount,
    picStaffName: b.picStaffName || "Tim WO",
    checklists: b.checklists.map((c) => ({
      id: c.id,
      title: c.title,
      category: c.category,
      isCompleted: c.isCompleted,
    })),
    rundown: b.rundown.map((r) => ({
      id: r.id,
      time: r.time,
      activity: r.activity,
      pic: r.pic,
      notes: r.notes,
    })),
    guests: b.guests.map((g) => ({
      id: g.id,
      guestName: g.guestName,
      pax: g.pax,
      isAttending: g.isAttending,
      isCheckedIn: g.isCheckedIn,
      checkedInAt: g.checkedInAt?.toISOString() || null,
      qrCode: g.qrCode,
    })),
    fieldProgress: b.fieldProgress.map((fp) => ({
      id: fp.id,
      stage: fp.stage,
      photoUrl: fp.photoUrl,
      notes: fp.notes,
      uploadedBy: fp.uploadedBy,
      status: fp.status,
      createdAt: fp.createdAt.toISOString(),
    })),
  }));

  return (
    <ProjectWorkspaceView
      projects={projects}
      initialProjectId={params.booking}
    />
  );
}
