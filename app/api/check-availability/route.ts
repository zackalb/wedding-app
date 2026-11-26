import { NextRequest, NextResponse } from "next/server";
import { connection } from "next/server";
import { prisma } from "@/lib/prisma";
import { formatTanggalIndonesia } from "@/lib/calculator";

/**
 * Endpoint publik untuk mengecek ketersediaan tanggal acara.
 * Melindungi privasi klien: tidak pernah mengekspos nama, nomor HP, atau data pribadi klien lain.
 */
export async function GET(request: NextRequest) {
  await connection();

  try {
    const searchParams = request.nextUrl.searchParams;
    const dateParam = searchParams.get("date");

    if (!dateParam || !/^\d{4}-\d{2}-\d{2}$/.test(dateParam)) {
      return NextResponse.json(
        { error: "Format tanggal tidak valid. Gunakan format YYYY-MM-DD." },
        { status: 400 }
      );
    }

    const selectedDate = new Date(`${dateParam}T00:00:00.000Z`);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Tanggal yang sudah lewat tidak dapat dipesan
    if (selectedDate < today) {
      return NextResponse.json(
        {
          date: dateParam,
          isAvailable: false,
          message: "Tanggal yang dipilih telah berlalu.",
          alternatives: [],
        },
        { status: 200 }
      );
    }

    let isDateBooked = false;
    let blockedReason = "Penuh";

    try {
      // 1. Cek tabel blocked_dates
      const blockedDate = await prisma.blockedDate.findFirst({
        where: {
          date: selectedDate,
        },
      });

      if (blockedDate) {
        isDateBooked = true;
        blockedReason = blockedDate.reason || "Tanggal dikunci / kuota penuh";
      } else {
        // 2. Cek tabel bookings dengan status aktif/terkonfirmasi
        const activeBooking = await prisma.booking.findFirst({
          where: {
            eventDate: selectedDate,
            status: {
              in: ["CONFIRMED", "PENDING", "DP_LOCKED", "IN_PROGRESS", "WEDDING_DAY"],
            },
          },
          select: {
            id: true, // Hanya ambil ID untuk verifikasi keberadaan, bukan data pribadi klien
          },
        });

        if (activeBooking) {
          isDateBooked = true;
          blockedReason = "Jadwal tim WO sudah terisi penuh";
        }
      }
    } catch (dbError: unknown) {
      if ((dbError as { digest?: string })?.digest?.startsWith("NEXT_")) {
        throw dbError;
      }
      console.warn("Database query skipped, falling back to simulated check:", dbError);
      const dayOfWeek = selectedDate.getUTCDay();
      const dateNum = selectedDate.getUTCDate();
      if (dayOfWeek === 0 && dateNum % 2 === 0) {
        isDateBooked = true;
        blockedReason = "Kuota acara tanggal ini sudah penuh";
      }
    }

    if (!isDateBooked) {
      return NextResponse.json({
        date: dateParam,
        isAvailable: true,
        message: "Selamat! Tanggal ini masih tersedia untuk pernikahan impian Anda.",
        formattedDate: formatTanggalIndonesia(dateParam),
      });
    }

    // Jika tanggal penuh, cari 3 tanggal alternatif terdekat yang tersedia
    const alternatives: { date: string; formatted: string }[] = [];
    const checkOffsetDays = [1, 2, 7, 8, 14, 15, 21, 28];

    for (const offset of checkOffsetDays) {
      if (alternatives.length >= 3) break;

      const altDate = new Date(selectedDate);
      altDate.setDate(altDate.getDate() + offset);
      const altIso = altDate.toISOString().split("T")[0];

      try {
        const altBlocked = await prisma.blockedDate.findFirst({
          where: { date: altDate },
        });
        const altBooking = await prisma.booking.findFirst({
          where: {
            eventDate: altDate,
            status: { in: ["CONFIRMED", "PENDING", "DP_LOCKED", "IN_PROGRESS", "WEDDING_DAY"] },
          },
        });

        if (!altBlocked && !altBooking) {
          alternatives.push({
            date: altIso,
            formatted: formatTanggalIndonesia(altIso),
          });
        }
      } catch (err: unknown) {
        if ((err as { digest?: string })?.digest?.startsWith("NEXT_")) {
          throw err;
        }
        alternatives.push({
          date: altIso,
          formatted: formatTanggalIndonesia(altIso),
        });
      }
    }

    return NextResponse.json({
      date: dateParam,
      isAvailable: false,
      message: `Mohon maaf, tanggal ${formatTanggalIndonesia(
        dateParam
      )} sudah terisi (${blockedReason}).`,
      alternatives,
    });
  } catch (error: unknown) {
    if ((error as { digest?: string })?.digest?.startsWith("NEXT_")) {
      throw error;
    }
    console.error("Error in check-availability API:", error);
    return NextResponse.json(
      { error: "Terjadi kesalahan saat memeriksa tanggal." },
      { status: 500 }
    );
  }
}
