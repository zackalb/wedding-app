import { connection } from "next/server";
import { prisma } from "@/lib/prisma";
import { CatalogView, AdminPackageRow, AdminAddOnRow } from "@/components/admin/CatalogView";

export default async function AdminPaketPage() {
  await connection();

  const [dbPackages, dbAddOns] = await Promise.all([
    prisma.weddingPackage.findMany({ orderBy: { order: "asc" } }),
    prisma.addOn.findMany({ orderBy: { createdAt: "desc" } }),
  ]);

  const packages: AdminPackageRow[] = dbPackages.map((p) => {
    let facilities: string[] = [];
    try {
      facilities = JSON.parse(p.facilities);
    } catch {
      facilities = p.facilities.split("\n").filter(Boolean);
    }
    return {
      id: p.id,
      name: p.name,
      theme: p.theme,
      price: Number(p.price),
      guestCapacity: p.guestCapacity,
      coverImage: p.coverImage,
      description: p.description,
      facilities,
    };
  });

  const addOns: AdminAddOnRow[] = dbAddOns.map((a) => ({
    id: a.id,
    name: a.name,
    category: a.category,
    price: Number(a.price),
    unit: a.unit,
  }));

  return <CatalogView packages={packages} addOns={addOns} />;
}
