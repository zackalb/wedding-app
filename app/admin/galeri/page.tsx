import { connection } from "next/server";
import { prisma } from "@/lib/prisma";
import { GalleryAdminView, GalleryRow } from "@/components/admin/GalleryAdminView";

export default async function AdminGaleriPage() {
  await connection();
  const dbGallery = await prisma.galleryItem.findMany({ orderBy: { createdAt: "desc" } });
  const items: GalleryRow[] = dbGallery.map((g) => ({
    id: g.id,
    title: g.title,
    theme: g.theme,
    location: g.location,
    imageUrl: g.imageUrl,
    caption: g.caption,
  }));

  return <GalleryAdminView items={items} />;
}
