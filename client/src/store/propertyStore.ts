import { BaseProperty } from "@/types/BaseProperty";

export let isAdmin = false;

export const toggleAdmin = () => {
  isAdmin = !isAdmin;
};

export const properties: BaseProperty[] = [
  {
    id: 1,
    title: "Grade-A Office Space – Cyber City",
    category: "commercial",
    city: "Gurugram",
    businessZone: "Cyber City",
    location: "DLF Phase 2",
    propertyType: "Office Space",
    readinessStatus: "Fully Fitted",
    transactionType: "lease",
    area: 12000,
    rent: 180,
    postedDate: "2024-12-01",
    listedBy: "developer",
    keyFeatures: [
      "Centralized HVAC",
      "100% Power Backup",
      "LEED Certified",
      "Parking Ratio 1:1000",
    ],
    advantages: [
      "High demand IT corridor",
      "Metro connectivity",
      "Excellent ROI potential",
    ],
    images: ["/office1.jpg", "/office2.jpg"],
    contact: {
      phone: "+91 9876543210",
      email: "sales@commercialhub.com",
    },
    published: true,
  },
];
