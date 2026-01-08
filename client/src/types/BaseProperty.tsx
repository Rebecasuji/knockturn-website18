// src/types/BaseProperty.ts

/* ---------------------------------------------------
 * Core Enums / Types
 * --------------------------------------------------- */

export type TransactionType = "buy" | "sell" | "lease" | "rent";

export type PropertyCategory =
  | "commercial"
  | "residential"
  | "agricultural"
  | "industrial";

/**
 * Stored values (clean & normalized)
 * UI should map these to human labels
 */
export type ListedByType = "owner" | "agent" | "developer";

/* ---------------------------------------------------
 * UI Label Maps (Optional but Recommended)
 * --------------------------------------------------- */

export const LISTED_BY_LABELS: Record<ListedByType, string> = {
  owner: "Owner / Farmer",
  agent: "Agent / Broker",
  developer: "Developer",
};

/* ---------------------------------------------------
 * Supporting Interfaces
 * --------------------------------------------------- */

export interface ContactDetails {
  name?: string;
  phone?: string;
  email?: string;
}

/* ---------------------------------------------------
 * Base Property Interface
 * --------------------------------------------------- */

export interface BaseProperty {
  /* ---------- Identity ---------- */
  id: string | number;
  title: string;
  category: PropertyCategory;
  published?: boolean;

  /* ---------- Location ---------- */
  location: string;
  city: string;
  businessZone?: string;

  /* ---------- Common Property Info ---------- */
  propertyType?: string;
  subType?: string;
  readinessStatus?: string;
  transactionType?: TransactionType;
  saleType?: "new" | "resale"; // ✅ Added

  /* ---------- Pricing & Size ---------- */
  area?: number;
  price?: number;
  rent?: number;

  /* ---------- Residential-specific ---------- */
  bedrooms?: number;
  bathrooms?: number;
  furnishing?: "Furnished" | "Semi-Furnished" | "Unfurnished";
  facing?:
    | "East"
    | "West"
    | "North"
    | "South"
    | "North-East"
    | "North-West"
    | "South-East"
    | "South-West";

  /* ---------- Industrial-specific ---------- */
  loadingBays?: number;
  floors?: number;
  ceilingHeight?: number;
  warehouseType?: string;

  /* ---------- Agricultural-specific ---------- */
  landType?:
    | "Farmland"
    | "Plantation"
    | "Orchard"
    | "Grazing Land"
    | "Agricultural Plot";
  irrigationType?: "Rain-fed" | "Canal" | "Borewell" | "Drip";
  soilType?: "Red" | "Black" | "Alluvial" | "Sandy" | "Mixed";
  cropSuitability?: string[];
  waterSource?: string;
  fenced?: boolean;

  /* ---------- Rental / Lease-specific ---------- */
  leaseTermMonths?: number;
  depositAmount?: number;
  maintenanceCharges?: number;

  /* ---------- Meta ---------- */
  postedDate?: string;     // ISO date
  expiryDate?: string;     // ✅ Used for expiry warnings
  listedBy?: ListedByType;

  /* ---------- Content ---------- */
  description?: string;
  keyFeatures?: string[];
  advantages?: string[];

  /* ---------- Media ---------- */
  thumbnailUrl?: string;
  images?: string[];

  /* ---------- Contact ---------- */
  contact?: ContactDetails;
}
