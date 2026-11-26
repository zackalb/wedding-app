import { Suspense } from "react";
import { connection } from "next/server";
import { prisma } from "@/lib/prisma";
import { AdminShell } from "@/components/admin/AdminShell";

async function AdminBadgeLoader({ children }: { children: React.ReactNode }) {
  await connection();
  let pendingPaymentsCount = 0;
  let upcomingAlertsCount = 0;

  try {
    const today = new Date();
    const sevenDaysLater = new Date();
    sevenDaysLater.setDate(today.getDate() + 7);

    const [pendingPayments, overduePayments, upcomingIncomplete] = await Promise.all([
      prisma.payment.count({ where: { status: "PENDING", proofUrl: { not: null } } }),
      prisma.payment.count({
        where: {
          status: "PENDING",
          dueDate: { lt: today },
        },
      }),
      prisma.booking.findMany({
        where: {
          eventDate: { gte: today, lte: sevenDaysLater },
          status: { notIn: ["COMPLETED", "CANCELLED"] },
        },
        include: { checklists: true },
      }),
    ]);

    pendingPaymentsCount = pendingPayments;
    const incompleteEventsCount = upcomingIncomplete.filter(
      (b) => b.checklists.length > 0 && b.checklists.some((c) => !c.isCompleted)
    ).length;
    upcomingAlertsCount = overduePayments + incompleteEventsCount;
  } catch {
    pendingPaymentsCount = 2;
    upcomingAlertsCount = 2;
  }

  return (
    <AdminShell
      pendingPaymentsCount={pendingPaymentsCount}
      upcomingAlertsCount={upcomingAlertsCount}
    >
      {children}
    </AdminShell>
  );
}

function AdminSkeleton() {
  return (
    <div className="min-h-screen bg-stone-50 dark:bg-stone-950 flex items-center justify-center">
      <div className="text-center space-y-3">
        <div className="w-10 h-10 rounded-full border-2 border-rose-600 border-t-transparent animate-spin mx-auto" />
        <p className="text-xs font-medium text-stone-500">Memuat Workspace Admin...</p>
      </div>
    </div>
  );
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<AdminSkeleton />}>
      <AdminBadgeLoader>{children}</AdminBadgeLoader>
    </Suspense>
  );
}
