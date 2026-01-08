import React, { useMemo, useState } from "react";
import { Link } from "wouter";
import { Home } from "lucide-react";

import RentalAndLeasingFilters, {
  FiltersState,
} from "@/filters/RentalAndLeasingFilters";
import RentalAndLeasingCard from "@/components/RentalAndLeasingCard";
import { BaseProperty } from "@/types/BaseProperty";
import { useProperty } from "@/context/PropertyContext";

// Hero background image
import RentalBg from "@/assets/house-renting-bg.jpg";

export default function RentalAndLeasingListing() {
  const { properties } = useProperty();

  /* ---------------- FILTER STATE ---------------- */
  const [filters, setFilters] = useState<FiltersState>({
    category: "all",
    propertyType: "all",
    city: "",           // updated from location to city
    bhk: "all",
    buildingFacing: "all",
    readinessStatus: "all",
    floors: "all",
    warehouseType: "all",
    minArea: "",
    maxArea: "",
    priceRange: [0, 300000000],
    postedWithin: "all",
    listedBy: "all",
    transactionType: "all",
  });

  /* ---------------- FILTER LOGIC ---------------- */
  const filteredProperties: BaseProperty[] = useMemo(() => {
    let filtered = properties.filter((p) => p.published);

    if (filters.category !== "all") {
      filtered = filtered.filter(
        (p) => p.category === filters.category
      );
    }

    if (filters.propertyType !== "all") {
      filtered = filtered.filter(
        (p) => p.propertyType === filters.propertyType
      );
    }

    if (filters.transactionType !== "all") {
      filtered = filtered.filter(
        (p) => p.transactionType === filters.transactionType
      );
    }

    if (filters.city) {
      const city = filters.city.toLowerCase();
      filtered = filtered.filter(
        (p) => p.city?.toLowerCase().includes(city)
      );
    }

    /* -------- Residential -------- */
    if (filters.category === "residential" || filters.category === "all") {
      if (filters.bhk !== "all") {
        filtered = filtered.filter(
          (p) => p.bedrooms?.toString() === filters.bhk
        );
      }

      if (filters.buildingFacing !== "all") {
        filtered = filtered.filter(
          (p) => p.facing === filters.buildingFacing
        );
      }
    }

    /* -------- Commercial -------- */
    if (filters.category === "commercial" || filters.category === "all") {
      if (filters.floors !== "all") {
        filtered = filtered.filter(
          (p) => p.floors?.toString() === filters.floors
        );
      }

      if (filters.warehouseType !== "all") {
        filtered = filtered.filter(
          (p) => p.warehouseType === filters.warehouseType
        );
      }

      if (filters.readinessStatus !== "all") {
        filtered = filtered.filter(
          (p) => p.readinessStatus === filters.readinessStatus
        );
      }
    }

    /* -------- Area -------- */
    filtered = filtered.filter((p) => {
      const area = p.area ?? 0;
      const min = filters.minArea ? +filters.minArea : 0;
      const max = filters.maxArea ? +filters.maxArea : Infinity;
      return area >= min && area <= max;
    });

    /* -------- Price -------- */
    filtered = filtered.filter((p) => {
      const price =
        p.transactionType === "rent" || p.transactionType === "lease"
          ? p.rent ?? 0
          : p.price ?? 0;

      return (
        price >= filters.priceRange[0] &&
        price <= filters.priceRange[1]
      );
    });

    return filtered;
  }, [properties, filters]);

  return (
    <div className="min-h-screen bg-white text-black">
      {/* ---------------- HERO ---------------- */}
      <div
        className="relative w-full min-h-[500px] flex items-center"
        style={{
          backgroundImage: `url(${RentalBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black/40" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-24">
          <nav className="flex items-center gap-2 text-sm text-gray-100 mb-4">
            <Link href="/services" className="flex items-center hover:text-white">
              <Home className="h-4 w-4 mr-1" />
              Services
            </Link>
            <span>/</span>
            <span className="font-semibold">Rental & Leasing</span>
          </nav>

          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Rental & Leasing Services
          </h1>

          <p className="text-lg text-gray-200 max-w-2xl">
            Browse residential, commercial, agricultural, and industrial
            properties available for rent or lease.
          </p>
        </div>
      </div>

      {/* ---------------- MAIN ---------------- */}
      <main className="max-w-7xl mx-auto px-6 py-12 flex flex-col lg:flex-row gap-10">
        {/* FILTERS */}
        <aside className="lg:w-80 w-full">
          <div className="sticky top-32 bg-white rounded-xl border border-blue-200 shadow-md p-6">
            <RentalAndLeasingFilters onApply={setFilters} />
          </div>
        </aside>

        {/* LISTINGS */}
        <section className="flex-1">
          <h3 className="text-2xl font-bold text-blue-900 mb-6">
            {filteredProperties.length} Properties Found
          </h3>

          {filteredProperties.length === 0 ? (
            <div className="rounded-xl border border-blue-200 p-12 text-center">
              <h4 className="text-xl font-semibold text-blue-900 mb-2">
                No properties found
              </h4>
              <p className="text-blue-700">
                Try adjusting your filters
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredProperties.map((property) => (
                <RentalAndLeasingCard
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
