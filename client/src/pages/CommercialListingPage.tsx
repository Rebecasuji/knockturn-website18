// src/pages/CommercialListingPage.tsx
import React, { useState, useMemo } from "react";
import { useLocation, Link } from "wouter";
import { Home } from "lucide-react";

import PropertyCard from "@/components/PropertyCard";
import CommercialFilters, { FiltersState } from "@/filters/CommercialFilters";
import { BaseProperty } from "@/types/BaseProperty";
import { useProperty } from "@/context/PropertyContext";

import CommercialBg from "@/assets/commecial_bg.jpg";

export default function CommercialListingPage() {
  const { properties } = useProperty();
  const [, setLocation] = useLocation();

  const [filters, setFilters] = useState<FiltersState>({
    city: "",
    propertyType: "all",
    readinessStatus: "all",
    minArea: "",
    maxArea: "",
    priceRange: [0, 300000000],
    postedWithin: "all",
    listedBy: "all",
    transactionType: "all",
    subType: "all",
    floor: "all",
    parking: "all",
    keyword: "",
  });

  const filtered = useMemo(() => {
    return properties.filter((p) => {
      if (p.category !== "commercial") return false;
      if (!p.published) return false;

      // ✅ CITY FILTER
      if (
        filters.city &&
        !p.city?.toLowerCase().includes(filters.city.toLowerCase())
      ) {
        return false;
      }

      if (
        filters.propertyType !== "all" &&
        p.propertyType !== filters.propertyType
      ) {
        return false;
      }

      if (
        filters.readinessStatus !== "all" &&
        p.readinessStatus !== filters.readinessStatus
      ) {
        return false;
      }

      const area = p.area ?? 0;
      if (filters.minArea && area < Number(filters.minArea)) return false;
      if (filters.maxArea && area > Number(filters.maxArea)) return false;

      const price =
        p.transactionType === "lease" ? p.rent ?? 0 : p.price ?? 0;

      if (price < filters.priceRange[0] || price > filters.priceRange[1]) {
        return false;
      }

      if (
        filters.listedBy !== "all" &&
        p.listedBy !== filters.listedBy
      ) {
        return false;
      }

      if (
        filters.transactionType !== "all" &&
        p.transactionType !== filters.transactionType
      ) {
        return false;
      }

      if (
        filters.subType !== "all" &&
        p.subType !== filters.subType
      ) {
        return false;
      }

      if (filters.postedWithin !== "all" && p.postedDate) {
        const postedDate = new Date(p.postedDate);
        const diffDays =
          (Date.now() - postedDate.getTime()) / (1000 * 60 * 60 * 24);

        if (filters.postedWithin === "today" && diffDays > 1) return false;
        if (filters.postedWithin === "3days" && diffDays > 3) return false;
        if (filters.postedWithin === "7days" && diffDays > 7) return false;
        if (filters.postedWithin === "30days" && diffDays > 30) return false;
      }

      return true;
    });
  }, [properties, filters]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div
        className="relative min-h-[500px] flex items-center"
        style={{
          backgroundImage: `url(${CommercialBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-24">
          <nav className="flex items-center text-sm text-white mb-4">
            <Link href="/services" className="flex items-center">
              <Home className="h-4 w-4 mr-1" /> Services
            </Link>
            <span className="mx-2">/</span>
            <span className="font-semibold">Commercial</span>
          </nav>

          <h1 className="text-5xl font-bold text-white mb-4">
            Commercial Properties
          </h1>
          <p className="text-white/90">
            Discover prime commercial and investment spaces
          </p>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-6 py-12 flex gap-10">
        <aside className="w-80">
          <CommercialFilters onApply={setFilters} />
        </aside>

        <section className="flex-1">
          <h3 className="text-2xl font-bold mb-6 text-black">
            {filtered.length} Properties Found
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filtered.map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
                onView={() => setLocation(`/commercial/${property.id}`)}
              />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
