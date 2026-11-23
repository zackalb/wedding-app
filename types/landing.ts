export type PackageTheme = "Semua" | "Adat" | "Modern" | "Rustic" | "Outdoor";

export interface PackageItem {
  id: string;
  slug: string;
  name: string;
  theme: "Adat" | "Modern" | "Rustic" | "Outdoor";
  price: number;
  guestCapacity: number;
  coverImage: string;
  description: string;
  facilities: string[];
  isFeatured?: boolean;
}

export interface AddOnItem {
  id: string;
  name: string;
  category: "Entertainment" | "Catering" | "Dokumentasi" | "Dekorasi";
  price: number;
  unit: string;
  isPopular?: boolean;
}

export interface TestimonialItem {
  id: string;
  coupleName: string;
  packageName: string;
  eventDate: string;
  rating: number;
  comment: string;
  avatarUrl: string;
  photoUrl: string;
}

export interface GalleryItemType {
  id: string;
  title: string;
  theme: "Adat" | "Modern" | "Rustic" | "Outdoor";
  location: "Indoor" | "Outdoor";
  imageUrl: string;
  caption?: string;
}

export interface AvailabilityResult {
  date: string;
  isAvailable: boolean;
  message: string;
  alternatives?: {
    date: string;
    formatted: string;
  }[];
}

export interface BudgetCalculationResult {
  basePrice: number;
  extraGuestCost: number;
  addOnsTotal: number;
  totalEstimate: number;
  downPaymentEstimate: number;
  breakdown: {
    label: string;
    amount: number;
    detail?: string;
  }[];
}
