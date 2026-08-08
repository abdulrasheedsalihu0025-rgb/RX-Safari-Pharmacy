export type ProductCategory =
  | "Medicines"
  | "Vitamins & Supplements"
  | "Pain Relief"
  | "Cold & Flu"
  | "Personal Care"
  | "Baby Care"
  | "First Aid"
  | "Medical Supplies"
  | "Health & Wellness"
  | "Beauty & Skincare";

export type StockStatus = "In Stock" | "Low Stock" | "Out of Stock";

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  price: number; // In Naira (₦)
  description: string;
  fullDescription?: string;
  imageUrl: string;
  availability: StockStatus;
  isPrescriptionRequired: boolean;
  featured?: boolean;
  dosage?: string;
  brand?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface CustomerDetails {
  fullName: string;
  phoneNumber: string;
  deliveryAddress: string;
  city: string;
  state: string;
  additionalNotes: string;
}

export interface FilterState {
  searchQuery: string;
  selectedCategory: string; // "All" or ProductCategory
  availabilityFilter: string; // "All" | "In Stock" | "Prescription Required"
  minPrice: number;
  maxPrice: number;
  sortBy: "featured" | "price-asc" | "price-desc" | "name-asc" | "name-desc";
}

export type ActiveView = "home" | "shop" | "about" | "contact";
