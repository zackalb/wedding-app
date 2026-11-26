import { connection } from "next/server";
import { prisma } from "@/lib/prisma";
import { UsersView, UserRow } from "@/components/admin/UsersView";

export default async function AdminUsersPage() {
  await connection();
  const dbUsers = await prisma.user.findMany({ orderBy: { createdAt: "asc" } });
  const users: UserRow[] = dbUsers.map((u) => ({
    id: u.id,
    name: u.name,
    email: u.email,
    role: u.role,
    phone: u.phone,
  }));

  return <UsersView users={users} />;
}
