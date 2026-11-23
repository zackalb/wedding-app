export interface SiteConfig {
  name: string;
  tagline: string;
  description: string;
  contact: {
    phone: string;
    whatsappNumber: string; // international format without + or spaces, e.g. 6281234567890
    whatsappDisplay: string;
    email: string;
    address: string;
    mapsUrl: string;
    operationalHours: string;
  };
  socials: {
    instagram: string;
    tiktok: string;
    youtube: string;
    pinterest: string;
  };
  stats: {
    eventsCount: string;
    satisfactionRate: string;
    experienceYears: string;
    partnerVendors: string;
  };
  links: {
    login: string;
    adminPortal: string;
    appStore: string | null;
    playStore: string | null;
  };
  mobileApp: {
    title: string;
    description: string;
    features: {
      id: string;
      title: string;
      description: string;
      badge: string;
    }[];
  };
  processSteps: {
    step: number;
    title: string;
    subtitle: string;
    description: string;
    tag: string;
  }[];
  faqs: {
    question: string;
    answer: string;
  }[];
}

export const siteConfig: SiteConfig = {
  name: "Mahligai Cinta Wedding Atelier",
  tagline: "Wujudkan Pernikahan Impian Tanpa Khawatir",
  description:
    "Jasa Wedding Organizer & Planner premium berdedikasi menciptakan momen sakral yang abadi, elegan, dan terstruktur sempurna. Lengkap dengan Web Admin dan Aplikasi Mobile untuk kemudahan pemantauan persiapan Anda.",
  contact: {
    phone: "+62 812-3456-7890",
    whatsappNumber: "6281234567890",
    whatsappDisplay: "+62 812-3456-7890",
    email: "halo@mahligaicinta.id",
    address: "Jl. Senopati No. 88, Kebayoran Baru, Jakarta Selatan, 12190",
    mapsUrl: "https://maps.google.com/?q=Senopati+Jakarta+Selatan",
    operationalHours: "Senin – Minggu: 09.00 – 20.00 WIB (Dengan Janji Temu)",
  },
  socials: {
    instagram: "https://instagram.com/mahligaicinta.wo",
    tiktok: "https://tiktok.com/@mahligaicinta.wo",
    youtube: "https://youtube.com/@mahligaicinta",
    pinterest: "https://pinterest.com/mahligaicinta",
  },
  stats: {
    eventsCount: "480+",
    satisfactionRate: "99.2%",
    experienceYears: "9+ Tahun",
    partnerVendors: "120+",
  },
  links: {
    login: "/login",
    adminPortal: "/admin",
    appStore: null, // null = Segera Hadir
    playStore: null, // null = Segera Hadir
  },
  mobileApp: {
    title: "Pantau Persiapan Pernikahan dari Genggaman",
    description:
      "Aplikasi mobile eksklusif untuk setiap pasangan klien Mahligai Cinta. Tersedia di Android & iOS dengan sinkronisasi langsung ke tim WO kami.",
    features: [
      {
        id: "checklist",
        title: "Smart Wedding Checklist",
        description:
          "Pantau milestone persiapan dari H-365 hingga Hari-H tanpa ada detail yang terlewat.",
        badge: "Timeline Pintar",
      },
      {
        id: "termin",
        title: "Pantau Progres & Termin",
        description:
          "Lacak tagihan, tanda terima resmi, dan jadwal jatuh tempo termin pembayaran secara transparan.",
        badge: "Keuangan Aman",
      },
      {
        id: "undangan",
        title: "Undangan Digital Eksklusif",
        description:
          "Buat dan bagikan undangan web elegan dengan integrasi RSVP otomatis dan ucapan doa real-time.",
        badge: "All-in-One",
      },
      {
        id: "buku-tamu",
        title: "Buku Tamu QR Code",
        description:
          "Registrasi tamu kilat di meja resepsi dengan pemindaian barcode, cetak souvenir, dan laporan kehadiran instan.",
        badge: "Modern & Cepat",
      },
    ],
  },
  processSteps: [
    {
      step: 1,
      title: "Cek Tanggal & Pilih Paket",
      subtitle: "Eksplorasi Awal",
      description:
        "Gunakan widget ketersediaan tanggal dan kalkulator estimasi untuk menentukan konsep dan paket yang paling sesuai dengan impian Anda.",
      tag: "Langkah 1",
    },
    {
      step: 2,
      title: "Konsultasi & Kunci Tanggal (DP 30%)",
      subtitle: "Booking Resmi",
      description:
        "Bertemu dengan Wedding Planner ahli kami (offline di atelier atau online via Zoom) lalu kunci tanggal acara dengan Booking Fee / DP 30%.",
      tag: "Langkah 2",
    },
    {
      step: 3,
      title: "Persiapan & Pantau via Mobile App",
      subtitle: "Fase Pendampingan",
      description:
        "Nikmati proses fitting, food tasting, technical meeting, dan bayar termin bertahap secara tenang lewat aplikasi mobile Mahligai Cinta.",
      tag: "Langkah 3",
    },
    {
      step: 4,
      title: "Pelunasan H-7 & Eksekusi Hari-H",
      subtitle: "Hari Bahagia Anda",
      description:
        "Final briefing dengan seluruh vendor, pelunasan H-7, dan tim field coordinator kami memastikan acara berjalan magis dan tanpa celah.",
      tag: "Langkah 4",
    },
  ],
  faqs: [
    {
      question: "Bagaimana skema pembayaran DP dan termin di Mahligai Cinta?",
      answer:
        "Kami menyediakan skema pembayaran yang fleksibel dan transparan: Booking Fee / DP awal sebesar 30% untuk mengunci tanggal dan vendor utama; Termin 2 sebesar 40% pada H-60 setelah technical meeting awal; dan Pelunasan 30% pada H-7 sebelum Hari-H. Seluruh bukti pembayaran dan invoice resmi tercatat langsung di aplikasi mobile klien.",
    },
    {
      question: "Apakah tanggal pernikahan bisa di-reschedule jika ada situasi darurat?",
      answer:
        "Tentu bisa. Reschedule diperbolehkan maksimal H-60 sebelum tanggal awal tanpa biaya penalti, selama tanggal baru yang dipilih masih tersedia di kalender booking kami dan vendor terkait menyetujuinya.",
    },
    {
      question: "Bagaimana kebijakan jika terjadi pembatalan sepihak?",
      answer:
        "Kebijakan pembatalan tertuang transparan di dalam Surat Perjanjian Kerja Sama (SPK). Biaya yang telah disetorkan ke vendor pihak ketiga (seperti gedung dan katering bergaransi) mengikuti kebijakan vendor, sementara biaya jasa WO dapat dikembalikan secara prorata sesuai tahapan kerja yang belum terlaksana.",
    },
    {
      question: "Apakah Mahligai Cinta melayani acara di luar Jabodetabek?",
      answer:
        "Ya, kami melayani pernikahan di seluruh kota di Indonesia (Bandung, Yogyakarta, Bali, Surabaya, Medan, Makassar, dll). Untuk luar kota, terdapat penyesuaian biaya akomodasi dan logistik tim inti yang akan dihitung secara transparan di awal.",
    },
    {
      question: "Bisakah menambah item add-on katering atau hiburan di tengah jalan?",
      answer:
        "Sangat bisa. Anda dapat melakukan penambahan atau penyesuaian add-on kapan saja hingga H-30 acara. Perubahan rincian akan langsung ter-update di akun aplikasi mobile Anda beserta penyesuaian termin pembayarannya.",
    },
  ],
};
