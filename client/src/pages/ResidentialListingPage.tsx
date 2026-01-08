// src/pages/ResidentialListingPage.tsx
import React, { useState, useMemo } from "react";
import { Link } from "wouter";
import { Home } from "lucide-react";

import ResidentialPropertyCard from "@/components/ResidentialPropertyCard";
import ResidentialFilters, { FiltersState } from "@/filters/ResidentialFilters";
import { BaseProperty } from "@/types/BaseProperty";
import { useProperty } from "@/context/PropertyContext";

import ResidentialBg from "@/assets/Resi_bg.jpeg";

export default function ResidentialListingPage() {
  const { properties } = useProperty();

  const [filters, setFilters] = useState<FiltersState>({
    location: "",
    propertyType: "all",
    bhk: "all",
    buildingFacing: "all",
    readinessStatus: "all",
    minArea: "",
    maxArea: "",
    priceRange: [0, 300000000],
    postedWithin: "all",
    listedBy: "all",
    transactionType: "all",
    subType: "all",

    // ✅ REQUIRED by FiltersState
    balcony: "all",
    lift: "all",
    age: "all",
    amenities: [],
    possessionStatus: "all",
  });

  const filtered: BaseProperty[] = useMemo(() => {
    return properties.filter((p) => {
      if (p.category !== "residential" || !p.published) return false;

      if (
        filters.location &&
        !p.city?.toLowerCase().includes(filters.location.toLowerCase())
      )
        return false;

      if (filters.propertyType !== "all" && p.propertyType !== filters.propertyType)
        return false;

      // BHK filter
      if (filters.bhk !== "all") {
        if (filters.bhk === "1RK" && (p.bedrooms ?? 0) !== 0) return false;
        if (
          filters.bhk !== "1RK" &&
          (p.bedrooms ?? 0) !== parseInt(filters.bhk)
        )
          return false;
      }

      if (filters.buildingFacing !== "all" && p.facing !== filters.buildingFacing)
        return false;

      if (
        filters.readinessStatus !== "all" &&
        p.readinessStatus !== filters.readinessStatus
      )
        return false;

      const area = p.area ?? 0;
      if (filters.minArea && area < parseInt(filters.minArea)) return false;
      if (filters.maxArea && area > parseInt(filters.maxArea)) return false;

      const price =
        p.transactionType === "lease" ? p.rent ?? 0 : p.price ?? 0;
      if (price < filters.priceRange[0] || price > filters.priceRange[1])
        return false;

      if (filters.listedBy !== "all" && p.listedBy !== filters.listedBy)
        return false;

      if (
        filters.transactionType !== "all" &&
        p.transactionType !== filters.transactionType
      )
        return false;

      if (filters.subType !== "all" && p.subType !== filters.subType)
        return false;

      if (filters.postedWithin !== "all" && p.postedDate) {
        const postedDate = new Date(p.postedDate);
        const today = new Date();
        const diffDays = Math.floor(
          (today.getTime() - postedDate.getTime()) / (1000 * 60 * 60 * 24)
        );

        if (filters.postedWithin === "today" && diffDays > 0) return false;
        if (filters.postedWithin === "3days" && diffDays > 3) return false;
        if (filters.postedWithin === "7days" && diffDays > 7) return false;
        if (filters.postedWithin === "30days" && diffDays > 30) return false;
      }

      return true;
    });
  }, [properties, filters]);

  return (
    <div className="min-h-screen bg-white text-black relative">
      {/* Hero Section */}
      <div
        className="relative w-full min-h-[500px] flex items-center"
        style={{
          backgroundImage: `url(${ResidentialBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Very light overlay – keeps image clear */}
        <div className="absolute inset-0 bg-black/20"></div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 flex flex-col lg:flex-row items-start gap-6">
          <div className="text-left lg:max-w-lg">
            {/* Breadcrumb */}
            <nav className="flex items-center space-x-2 text-sm mb-4 text-gray-100">
              <Link
                href="/services"
                className="flex items-center hover:text-white transition"
              >
                <Home className="h-4 w-4 mr-1" /> Services
              </Link>
              <span>/</span>
              <span className="font-semibold">Residential</span>
            </nav>

            {/* Heading */}
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              Residential Properties
            </h1>

            {/* Subtext */}
            <p className="text-lg text-gray-100/90">
              Explore apartments, villas, individual houses, and gated communities
              for buying, selling, or renting.
            </p>
          </div>
        </div>
      </div>

      {/* Main Section */}
      <main className="max-w-7xl mx-auto px-6 py-12 flex flex-col lg:flex-row gap-10">
        {/* Filters Sidebar */}
        <aside className="lg:w-80 w-full">
          <div
            className="bg-white/90 backdrop-blur-md rounded-xl
    border border-green-700 hover:border-green-800
    shadow-lg hover:shadow-2xl
    p-6 sticky top-32
    transition-all duration-300 hover:-translate-y-0.5"
          >
            <ResidentialFilters onApply={setFilters} />
          </div>
        </aside>
        
        {/* Property Listings */}
        <section className="flex-1">
          <div className="mb-6 flex items-center justify-between">
            <h3 className="text-2xl font-bold text-green-900">
              {filtered.length}{" "}
              {filtered.length === 1 ? "Property" : "Properties"} Found
            </h3>
          </div>

          {filtered.length === 0 ? (
            <div className="bg-white rounded-xl border border-green-200 p-12 text-center shadow-sm">
              <h4 className="text-xl font-semibold text-green-900 mb-2">
                No properties found
              </h4>
              <p className="text-green-700">Try adjusting your filters</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filtered.map((property) => (
                <ResidentialPropertyCard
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
