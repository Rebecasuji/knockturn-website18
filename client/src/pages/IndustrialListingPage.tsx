// src/pages/IndustrialListingPage.tsx
import React, { useState, useMemo } from "react";
import { Link } from "wouter";
import { Home } from "lucide-react";

import IndustrialPropertyCard from "@/components/IndustrialPropertyCard";
import IndustrialFilters, {
  IndustrialFiltersState,
} from "@/filters/IndustrialFilters";
import { BaseProperty } from "@/types/BaseProperty";
import { useProperty } from "@/context/PropertyContext";

import IndustrialBg from "@/assets/Industrial_bg.jpg";

export default function IndustrialListingPage() {
  const { properties } = useProperty();

  const [filters, setFilters] = useState<IndustrialFiltersState>({
    city: "",
    propertyType: "all",
    minArea: null,
    maxArea: null,
    priceRange: [0, 300_000_000],
    postedWithin: "all",
    listedBy: "all",
    transactionType: "all",
    subType: "all",
  });

  const filtered: BaseProperty[] = useMemo(() => {
    return properties.filter((p) => {
      if (p.category?.toLowerCase() !== "industrial" || !p.published) {
        return false;
      }

      // City
      if (
        filters.city &&
        !p.city?.toLowerCase().includes(filters.city.toLowerCase())
      ) {
        return false;
      }

      // Property Type
      if (
        filters.propertyType !== "all" &&
        p.propertyType !== filters.propertyType
      ) {
        return false;
      }

      // Area
      const area = p.area ?? 0;
      if (filters.minArea !== null && area < filters.minArea) return false;
      if (filters.maxArea !== null && area > filters.maxArea) return false;

      // Price / Rent
      const price =
        p.transactionType === "lease" ? p.rent ?? 0 : p.price ?? 0;

      if (
        price < filters.priceRange[0] ||
        price > filters.priceRange[1]
      ) {
        return false;
      }

      // Listed By
      if (
        filters.listedBy !== "all" &&
        p.listedBy !== filters.listedBy
      ) {
        return false;
      }

      // Transaction Type
      if (
        filters.transactionType !== "all" &&
        p.transactionType !== filters.transactionType
      ) {
        return false;
      }

      // Sub Type
      if (
        filters.subType !== "all" &&
        p.subType !== filters.subType
      ) {
        return false;
      }

      // Posted Within
      if (filters.postedWithin !== "all" && p.postedDate) {
        const postedDate = new Date(p.postedDate);
        const today = new Date();
        const diffDays = Math.floor(
          (today.getTime() - postedDate.getTime()) /
            (1000 * 60 * 60 * 24)
        );

        switch (filters.postedWithin) {
          case "today":
            if (diffDays > 0) return false;
            break;
          case "3days":
            if (diffDays > 3) return false;
            break;
          case "7days":
            if (diffDays > 7) return false;
            break;
          case "30days":
            if (diffDays > 30) return false;
            break;
        }
      }

      return true;
    });
  }, [properties, filters]);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {/* Hero Section */}
      <div
        className="relative w-full min-h-[500px] flex items-center"
        style={{
          backgroundImage: `url(${IndustrialBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black/30" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-24">
          <nav className="flex items-center space-x-2 text-sm mb-4 text-gray-100">
            <Link
              href="/services"
              className="flex items-center hover:text-white transition"
            >
              <Home className="h-4 w-4 mr-1" />
              Services
            </Link>
            <span>/</span>
            <span className="font-semibold">Industrial</span>
          </nav>

          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Industrial Properties
          </h1>
          <p className="text-lg text-gray-100/90 max-w-xl">
            Explore factories, warehouses, industrial plots, and cold storage
            properties for buying, selling, or leasing.
          </p>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-6 py-12 flex flex-col lg:flex-row gap-10">
        {/* Filters */}
        <aside className="lg:w-80 w-full">
          <div className="bg-white rounded-xl border-2 border-blue-400 shadow-sm p-6 sticky top-32">
            <IndustrialFilters onApply={setFilters} />
          </div>
        </aside>

        {/* Listings */}
        <section className="flex-1">
          <h3 className="text-2xl font-bold text-blue-900 mb-6">
            {filtered.length}{" "}
            {filtered.length === 1 ? "Property" : "Properties"} Found
          </h3>

          {filtered.length === 0 ? (
            <div className="bg-white rounded-xl border-2 border-blue-400 p-12 text-center">
              <h4 className="text-xl font-semibold text-blue-900 mb-2">
                No properties found
              </h4>
              <p className="text-blue-700">
                Try adjusting your filters
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filtered.map((property) => (
                <IndustrialPropertyCard
                  key={property.id}
                  property={property}
                />
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
