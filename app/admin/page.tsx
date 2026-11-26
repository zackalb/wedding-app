import { connection } from "next/server";
import { prisma } from "@/lib/prisma";
import {
  DashboardView,
  DashboardCalendarEvent,
  OverdueAlertItem,
  UpcomingIncompleteAlert,
} from "@/components/admin/DashboardView";

export default async function AdminDashboardPage() {
  await connection();

  const today = new Date("2026-11-26T00:00:00.000Z");
  const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
  const endOfMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0, 23, 59, 59);
  const sevenDaysLater = new Date(today);
  sevenDaysLater.setDate(today.getDate() + 7);

  const [bookings, payments, schedules, packages] = await Promise.all([
    prisma.booking.findMany({
      include: { package: true, checklists: true },
      orderBy: { eventDate: "asc" },
    }),
    prisma.payment.findMany({
      include: { booking: true },
      orderBy: { createdAt: "desc" },
    }),
    prisma.preEventSchedule.findMany({
      include: { booking: true },
    }),
    prisma.weddingPackage.findMany(),
  ]);

  // 1. KPI Summary Cards
  const monthlyRevenue = payments
    .filter(
      (p) =>
        p.status === "APPROVED" &&
        p.verifiedAt &&
        p.verifiedAt >= startOfMonth &&
        p.verifiedAt <= endOfMonth
    )
    .reduce((sum, p) => sum + Number(p.amount), 0);

  const totalReceivables = bookings
    .filter((b) => b.status !== "CANCELLED")
    .reduce((sum, b) => sum + Math.max(0, Number(b.totalAmount) - Number(b.totalPaid)), 0);

  const activeEventsThisMonth = bookings.filter(
    (b) =>
      b.status !== "CANCELLED" &&
      b.eventDate >= startOfMonth &&
      b.eventDate <= endOfMonth
  ).length;

  const pendingOrdersCount = bookings.filter(
    (b) => b.status === "LEAD" || b.status === "PENDING"
  ).length;
  const pendingPaymentsCount = payments.filter(
    (p) => p.status === "PENDING" && p.proofUrl
  ).length;

  // 2. Calendar Events
  const calendarEvents: DashboardCalendarEvent[] = [
    ...bookings
      .filter((b) => b.status !== "CANCELLED")
      .map((b) => ({
        id: `ev-${b.id}`,
        date: b.eventDate.toISOString().split("T")[0],
        title: b.clientName.split("&")[0].trim(),
        subtitle: b.venueName || "Venue",
        category: "WEDDING_DAY" as const,
        bookingId: b.id,
      })),
    ...schedules.map((s) => ({
      id: `sch-${s.id}`,
      date: s.scheduledAt.toISOString().split("T")[0],
      title: `${s.type === "SURVEY" ? "Survei" : s.type === "TECHNICAL_MEETING" ? "Loading" : "Fitting"}: ${s.booking.clientName.split("&")[0].trim()}`,
      subtitle: s.location,
      category:
        s.type === "SURVEY"
          ? ("SURVEY" as const)
          : s.type === "TECHNICAL_MEETING"
          ? ("LOADING" as const)
          : ("FITTING" as const),
      bookingId: s.bookingId,
    })),
  ];

  // 3. Overdue Payment Alerts
  const overdueAlerts: OverdueAlertItem[] = payments
    .filter((p) => p.status === "PENDING" && p.dueDate && p.dueDate < today)
    .map((p) => {
      const diffMs = today.getTime() - (p.dueDate?.getTime() || today.getTime());
      const daysOverdue = Math.max(1, Math.floor(diffMs / (1000 * 60 * 60 * 24)));
      return {
        paymentId: p.id,
        bookingCode: p.booking.bookingCode,
        clientName: p.booking.clientName,
        clientPhone: p.booking.clientPhone,
        termName: p.termName,
        amount: Number(p.amount),
        dueDate: p.dueDate?.toISOString() || "",
        daysOverdue,
      };
    });

  // 4. Upcoming 7-Day Events with Incomplete Checklists
  const upcomingIncompleteAlerts: UpcomingIncompleteAlert[] = bookings
    .filter(
      (b) =>
        b.status !== "COMPLETED" &&
        b.status !== "CANCELLED" &&
        b.eventDate >= today &&
        b.eventDate <= sevenDaysLater
    )
    .filter((b) => b.checklists.length === 0 || b.checklists.some((c) => !c.isCompleted))
    .map((b) => {
      const daysLeft = Math.max(
        0,
        Math.ceil((b.eventDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))
      );
      return {
        bookingId: b.id,
        bookingCode: b.bookingCode,
        clientName: b.clientName,
        eventDate: b.eventDate.toISOString(),
        venueName: b.venueName || "Belum ditentukan",
        completedCount: b.checklists.filter((c) => c.isCompleted).length,
        totalCount: b.checklists.length || 1,
        daysLeft,
      };
    });

  // 5. Analytics
  const totalLeads = bookings.length;
  const dealCount = bookings.filter((b) =>
    ["DP_LOCKED", "IN_PROGRESS", "WEDDING_DAY", "COMPLETED", "CONFIRMED"].includes(b.status)
  ).length;
  const surveyToDealRatio = totalLeads > 0 ? Math.round((dealCount / totalLeads) * 100) : 0;

  const themeCounts: Record<string, number> = {};
  bookings.forEach((b) => {
    const theme = b.package?.theme || packages[0]?.theme || "Modern";
    themeCounts[theme] = (themeCounts[theme] || 0) + 1;
  });
  const totalThemeCount = Object.values(themeCounts).reduce((a, b) => a + b, 0) || 1;
  const themePopularity = Object.entries(themeCounts)
    .map(([theme, count]) => ({
      theme,
      count,
      percentage: Math.round((count / totalThemeCount) * 100),
    }))
    .sort((a, b) => b.count - a.count);

  const monthlyTrend = [
    { month: "Jun", revenue: 145000000 },
    { month: "Jul", revenue: 185000000 },
    { month: "Agu", revenue: 210000000 },
    { month: "Sep", revenue: 165000000 },
    { month: "Okt", revenue: 240000000 },
    { month: "Nov", revenue: monthlyRevenue || 241400000 },
  ];

  const recentOrders = bookings.slice(0, 5).map((b) => ({
    id: b.id,
    bookingCode: b.bookingCode,
    clientName: b.clientName,
    eventDate: b.eventDate.toISOString(),
    status: b.status,
    totalAmount: Number(b.totalAmount),
    totalPaid: Number(b.totalPaid),
    packageName: b.package?.name || "Custom Package",
  }));

  return (
    <DashboardView
      kpis={{
        monthlyRevenue,
        totalReceivables,
        activeEventsThisMonth,
        pendingVerificationCount: pendingOrdersCount + pendingPaymentsCount,
      }}
      calendarEvents={calendarEvents}
      overdueAlerts={overdueAlerts}
      upcomingIncompleteAlerts={upcomingIncompleteAlerts}
      analytics={{
        monthlyTrend,
        surveyToDealRatio,
        totalLeads,
        dealCount,
        themePopularity,
      }}
      recentOrders={recentOrders}
    />
  );
}
