export interface Property {
  id: number;
  title: string;
  location: string;
  city: string;
  category: "residential" | "commercial" | "industrial" | "agricultural";
  propertyType?: string;
  readinessStatus?: string;
  area?: number;
  rent?: number;
  price?: number;
  description?: string;
  keyFeatures?: string[];
  images?: string[];
  contact?: {
    name?: string;
    phone?: string;
    email?: string;
  };
  listedBy?: string;
  published?: boolean;
  transactionType?: "buy" | "sell" | "rent";
  saleType?: "new" | "resale";
  landType?: string;
  irrigationType?: string;
  expiryDate?: string;
}
