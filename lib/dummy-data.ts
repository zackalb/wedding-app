import {
  PackageItem,
  AddOnItem,
  TestimonialItem,
  GalleryItemType,
} from "@/types/landing";

export const fallbackPackages: PackageItem[] = [
  {
    id: "pkg-1",
    slug: "royal-heritage",
    name: "Royal Heritage (Pernikahan Adat Akbar)",
    theme: "Adat",
    price: 98000000,
    guestCapacity: 600,
    coverImage:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80",
    description:
      "Paket resepsi adat megah terlengkap (Jawa, Sunda, Minang, dll). Mencakup tata upacara panggih/siraman, dekorasi pelaminan gebyok mewah 14 meter, busana pengantin berpayet kristal, dan katering istimewa 600 porsi.",
    facilities: [
      "Dekorasi Gebyok Adat / Pelaminan Ukir 14m & Fresh Flowers",
      "Rias & Busana Pengantin Adat + Akad & Resepsi (3x Ganti)",
      "Katering Mewah 600 Porsi (6 Menu Utama + 4 Gubukan Tradisional)",
      "Prosesi Adat Lengkap + MC Adat & Pranata Cara Berpengalaman",
      "Dokumentasi Foto & Video Cinematic 4K (2 Fotografer + 2 Videografer)",
      "Tim Koordinator Lapangan 10 Orang (Full Day Coordination)",
    ],
    isFeatured: true,
  },
  {
    id: "pkg-2",
    slug: "modern-elegance",
    name: "Modern Elegance Grand Ballroom",
    theme: "Modern",
    price: 85000000,
    guestCapacity: 500,
    coverImage:
      "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=80",
    description:
      "Sentuhan estetika kontemporer berkelas dengan instalasi floral gantung, chandelier kristal, pencahayaan panggung dramatis, serta jamuan hidangan internasional untuk pesta ballroom tak terlupakan.",
    facilities: [
      "Modern Minimalist Acrylic Stage 12m & Hanging Floral Art",
      "International Wedding Gown & Tuxedo Designer Collection",
      "Katering Premium 500 Porsi (Menu Asian & Western Fusion)",
      "Live Chamber Orchestra & Sound System 8.000 Watt",
      "Wedding Teaser Sameday Edit Video + Album Hardcover Kulit",
      "Tim Koordinator Lapangan 8 Orang Berstandar Perhotelan Bintang 5",
    ],
    isFeatured: true,
  },
  {
    id: "pkg-3",
    slug: "rustic-intimate",
    name: "Rustic Warmth & Botanical Intimate",
    theme: "Rustic",
    price: 55000000,
    guestCapacity: 300,
    coverImage:
      "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=1200&q=80",
    description:
      "Pilihan sempurna untuk pasangan yang menginginkan keintiman hangat bersama keluarga terdekat. Didominasi aksen kayu jati ekspos, lampu fairy light hangat, serta foliage bunga liar yang memikat.",
    facilities: [
      "Pelaminan Wooden Pergola 8m dengan Eucalyptus & White Roses",
      "Makeup Pengantin Soft Glam Natural oleh MUA Ternama",
      "Buffet 300 Porsi + Dessert Table & Coffee Corner Specialty",
      "Acoustic Duo Performance (Vokal & Gitar)",
      "Unlimited Photo Booth 3 Jam dengan Properti Kustom",
      "Tim WO Intimate 6 Orang",
    ],
    isFeatured: true,
  },
  {
    id: "pkg-4",
    slug: "sunset-garden-outdoor",
    name: "Enchanted Sunset Garden (Outdoor Sanctuary)",
    theme: "Outdoor",
    price: 72000000,
    guestCapacity: 400,
    coverImage:
      "https://images.unsplash.com/photo-1544078751-58fee2d8a03b?auto=format&fit=crop&w=1200&q=80",
    description:
      "Rayakan ikrar cinta di bawah semilir angin dan langit senja yang magis. Dilengkapi tenda transparan marquis, fairy lights kanopi 500 meter, dan generator genset cadangan untuk pesta alam yang mulus.",
    facilities: [
      "Tenda Transparan Clear Tent & Kanopi Ribuan Fairy Lights",
      "Pelaminan Arch Botanical Garden View & Aisle Karpet Rumput Segar",
      "Katering Outdoor BBQ Buffet 400 Porsi + Mocktail Bar Station",
      "Sound System Khusus Akustik Terbuka & Lighting Genset 60 KVA",
      "Dokumentasi Aerial Drone 4K + Cinematic Video Resepsi",
      "Tim WO Siaga Cuaca & Pawang Hujan Profesional",
    ],
    isFeatured: true,
  },
];

export const fallbackAddOns: AddOnItem[] = [
  {
    id: "addon-1",
    name: "Live Full Band Acoustic & Sound 5.000W",
    category: "Entertainment",
    price: 6500000,
    unit: "paket acara",
    isPopular: true,
  },
  {
    id: "addon-2",
    name: "Gubukan Kambing Guling Khas Rempah (2 Ekor)",
    category: "Catering",
    price: 7000000,
    unit: "100 porsi",
    isPopular: true,
  },
  {
    id: "addon-3",
    name: "Dry Ice Heavy Fog & Sparkular Cold Fireworks (Akad/Masuk)",
    category: "Dekorasi",
    price: 3500000,
    unit: "show",
    isPopular: true,
  },
  {
    id: "addon-4",
    name: "MC Pernikahan Bilingual (Bahasa Indonesia & Inggris)",
    category: "Entertainment",
    price: 4000000,
    unit: "sesi resepsi",
    isPopular: true,
  },
  {
    id: "addon-5",
    name: "Photo Booth 360 Video Spinner (Unlimited 3 Jam)",
    category: "Dokumentasi",
    price: 4500000,
    unit: "3 jam",
    isPopular: false,
  },
  {
    id: "addon-6",
    name: "Gubukan Zuppa Soup & Dimsum (200 Porsi)",
    category: "Catering",
    price: 5000000,
    unit: "200 porsi",
    isPopular: true,
  },
];

export const fallbackTestimonials: TestimonialItem[] = [
  {
    id: "testi-1",
    coupleName: "Arif & Stephanie",
    packageName: "Modern Elegance Grand Ballroom",
    eventDate: "12 Oktober 2026",
    rating: 5,
    comment:
      "Aplikasi mobile-nya benar-benar game changer! Dari kantor kami berdua bisa pantau progress katering, rundown, dan status termin tanpa stres. Hari-H acaranya tepat waktu dan dekorasinya luar biasa megah!",
    avatarUrl:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
    photoUrl:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "testi-2",
    coupleName: "Dimas & Sarah",
    packageName: "Royal Heritage (Pernikahan Adat Jawa)",
    eventDate: "28 September 2026",
    rating: 5,
    comment:
      "Keluarga besar kami sangat mengapresiasi kerapian prosesi adatnya. MC adatnya sangat menguasai pakem, tim WO super ramah dan tanggap. Semua tamu terpesona dengan keindahan pelaminannya.",
    avatarUrl:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
    photoUrl:
      "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "testi-3",
    coupleName: "Kevin & Michelle",
    packageName: "Rustic Warmth & Botanical Intimate",
    eventDate: "15 November 2026",
    rating: 5,
    comment:
      "Kalkulator budget di website ini sangat akurat! Tidak ada biaya tersembunyi tiba-tiba. Kami menghemat banyak waktu dan bisa menikmati hari bahagia dengan tenang bersama keluarga.",
    avatarUrl:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
    photoUrl:
      "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=800&q=80",
  },
];

export const fallbackGallery: GalleryItemType[] = [
  {
    id: "gal-1",
    title: "Pelaminan Adat Sunda Siger Mewah",
    theme: "Adat",
    location: "Indoor",
    imageUrl:
      "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=800&q=80",
    caption: "Resepsi Adat di Balai Sudirman Jakarta dengan sentuhan melati ronce asli.",
  },
  {
    id: "gal-2",
    title: "Grand Ballroom Chandelier & White Roses",
    theme: "Modern",
    location: "Indoor",
    imageUrl:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80",
    caption: "Pencahayaan dramatis dan panggung lengkung acrylic transparan.",
  },
  {
    id: "gal-3",
    title: "Fairytale Sunset Garden Sanctuary",
    theme: "Outdoor",
    location: "Outdoor",
    imageUrl:
      "https://images.unsplash.com/photo-1544078751-58fee2d8a03b?auto=format&fit=crop&w=800&q=80",
    caption: "Tenda transparan di bawah gugusan pohon pinus dan cahaya senja.",
  },
  {
    id: "gal-4",
    title: "Rustic Botanical Arch Wedding",
    theme: "Rustic",
    location: "Outdoor",
    imageUrl:
      "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=800&q=80",
    caption: "Aksen kayu jati daur ulang dan bunga edelweis budidaya.",
  },
  {
    id: "gal-5",
    title: "Table Setting Resepsi Eksklusif",
    theme: "Modern",
    location: "Indoor",
    imageUrl:
      "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80",
    caption: "Detail gold cutlery, lilin aromaterapi, dan linen sutra lembut.",
  },
  {
    id: "gal-6",
    title: "Akad Nikah Intim Nuansa Putih Suci",
    theme: "Adat",
    location: "Indoor",
    imageUrl:
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=800&q=80",
    caption: "Momen ijab kabul khidmat berlatar dekorasi kaligrafi dan bunga lily.",
  },
];
