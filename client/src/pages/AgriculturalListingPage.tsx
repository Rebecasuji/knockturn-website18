import React, { useState, useMemo } from "react";
import { Link } from "wouter";
import { Home } from "lucide-react";

import AgriculturalPropertyCard from "@/components/AgriculturalPropertyCard";
import AgriculturalFilters, { AgriculturalFiltersState } from "@/filters/AgriculturalFilters";
import { BaseProperty } from "@/types/BaseProperty";
import { useProperty } from "@/context/PropertyContext";

import AgriBg from "@/assets/Agri_bg.jpg";

export default function AgriculturalListingPage() {
  const { properties } = useProperty();

  const [filters, setFilters] = useState<AgriculturalFiltersState>({
    city: "",
    landType: "all",
    minArea: 0,
    maxArea: 100000,
    minPrice: 0,
    maxPrice: 300000000,
    postedWithin: "all",
    listedBy: "all",
    transactionType: "all",
    irrigationType: "all",
  });

  const filtered: BaseProperty[] = useMemo(() => {
    if (!properties) return [];

    return properties.filter((p) => {
      // Ensure category is checked in lowercase
      if ((p.category ?? "").toLowerCase() !== "agricultural") return false;
      if (!p.published) return false;

      if (filters.landType !== "all" && p.propertyType !== filters.landType) return false;

      const area = p.area ?? 0;
      if (filters.minArea && area < filters.minArea) return false;
      if (filters.maxArea && area > filters.maxArea) return false;

      const price = p.transactionType === "lease" ? p.rent ?? 0 : p.price ?? 0;
      if (price < (filters.minPrice ?? 0) || price > (filters.maxPrice ?? 300_000_000))
        return false;

      if (filters.listedBy !== "all" && p.listedBy !== filters.listedBy) return false;

      if (filters.transactionType !== "all" && p.transactionType !== filters.transactionType)
        return false;

      if (filters.irrigationType !== "all" && p.irrigationType !== filters.irrigationType)
        return false;

      if (filters.postedWithin !== "all" && p.postedDate) {
        const postedDate = new Date(p.postedDate);
        const today = new Date();
        const diffDays = Math.floor((today.getTime() - postedDate.getTime()) / (1000 * 60 * 60 * 24));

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
          backgroundImage: `url(${AgriBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 flex flex-col lg:flex-row items-start gap-6">
          <div className="text-left lg:max-w-lg">
            <nav className="flex items-center space-x-2 text-sm mb-4 text-gray-100">
              <Link href="/services" className="flex items-center hover:text-white transition">
                <Home className="h-4 w-4 mr-1" /> Services
              </Link>
              <span>/</span>
              <span className="font-semibold">Agricultural</span>
            </nav>

            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              Agricultural Properties
            </h1>
            <p className="text-lg text-gray-100/90">
              Discover farmland, plantations, orchards, and agricultural land for sale or lease.
            </p>
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-6 py-12 flex flex-col lg:flex-row gap-10">
        {/* Filters */}
        <aside className="lg:w-80 w-full">
          <div className="bg-white rounded-xl border-2 border-green-800 hover:border-green-900 shadow-md p-6 sticky top-32 transition-all duration-300">
            <AgriculturalFilters properties={properties || []} onApply={setFilters} />
          </div>
        </aside>

        {/* Property Listings */}
        <section className="flex-1">
          <div className="mb-6 flex items-center justify-between">
            <h3 className="text-2xl font-bold text-green-900">
              {filtered.length} {filtered.length === 1 ? "Property" : "Properties"} Found
            </h3>
          </div>

          {filtered.length === 0 ? (
            <div className="bg-white rounded-xl border-2 border-green-800 p-12 text-center shadow-sm">
              <h4 className="text-xl font-semibold text-green-900 mb-2">No properties found</h4>
              <p className="text-green-700">Try adjusting your filters</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filtered.map((property) => (
                <AgriculturalPropertyCard key={property.id} property={property} />
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
