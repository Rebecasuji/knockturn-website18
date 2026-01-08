// src/components/IndustrialFilters.tsx
import { useState } from "react";
import {
  Search,
  MapPin,
  Building2,
  DollarSign,
  Maximize2,
  Calendar,
  User,
} from "lucide-react";

export interface IndustrialFiltersState {
  city: string;
  propertyType: string;
  minArea: number | null;
  maxArea: number | null;
  priceRange: [number, number];
  postedWithin: string;
  listedBy: string;
  transactionType: string;
  subType: string;
}

interface Props {
  onApply: (filters: IndustrialFiltersState) => void;
}

const INDIAN_CITIES = [
  "Mumbai", "Delhi", "Bengaluru", "Chennai", "Hyderabad", "Kolkata",
  "Pune", "Ahmedabad", "Jaipur", "Coimbatore", "Madurai", "Trichy",
  "Salem", "Erode", "Tiruppur", "Tirunelveli", "Thoothukudi",
  "Vellore", "Hosur", "Chengalpattu", "Kanchipuram", "Villupuram",
  "Nagpur", "Indore", "Bhopal", "Kochi", "Trivandrum", "Vijayawada",
  "Visakhapatnam", "Guntur", "Warangal", "Noida", "Gurgaon", "Faridabad",
  "Ghaziabad", "Meerut", "Lucknow", "Kanpur", "Varanasi", "Patna", "Ranchi", "Dhanbad",
];

export default function IndustrialFilters({ onApply }: Props) {
  const [filters, setFilters] = useState<IndustrialFiltersState>({
    city: "",
    propertyType: "all",
    minArea: 0,
    maxArea: 1000000,
    priceRange: [0, 300_000_000],
    postedWithin: "all",
    listedBy: "all",
    transactionType: "all",
    subType: "all",
  });

  const handleChange = (key: keyof IndustrialFiltersState, value: any) => {
    setFilters({ ...filters, [key]: value });
  };

  const handleApply = () => {
    onApply(filters);
  };

  const handleClear = () => {
    const defaultFilters: IndustrialFiltersState = {
      city: "",
      propertyType: "all",
      minArea: 0,
      maxArea: 1000000,
      priceRange: [0, 300_000_000],
      postedWithin: "all",
      listedBy: "all",
      transactionType: "all",
      subType: "all",
    };
    setFilters(defaultFilters);
    onApply(defaultFilters);
  };

  const filteredCities = INDIAN_CITIES.filter((c) =>
    c.toLowerCase().startsWith(filters.city.toLowerCase())
  );

  return (
    <div className="space-y-6 p-4 bg-white rounded-xl border-2 border-blue-400 shadow-sm hover:border-blue-600 hover:shadow-lg transition-all duration-300 sticky top-24">
      {/* City */}
      <div>
        <label className="text-sm font-medium mb-2 flex items-center gap-2 text-blue-900">
          <MapPin className="w-4 h-4 text-blue-700" /> City
        </label>
        <input
          list="city-list"
          value={filters.city}
          onChange={(e) => handleChange("city", e.target.value)}
          placeholder="Enter City"
          className="w-full rounded-md border border-blue-200 px-3 py-2 text-sm text-black focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <datalist id="city-list">
          {filteredCities.map((city) => (
            <option key={city} value={city} />
          ))}
        </datalist>
      </div>

      {/* Property Type */}
      <div>
        <label className="text-sm font-medium mb-2 flex items-center gap-2 text-blue-900">
          <Building2 className="w-4 h-4 text-blue-700" /> Property Type
        </label>
        <select
          value={filters.propertyType}
          onChange={(e) => handleChange("propertyType", e.target.value)}
          className="w-full rounded-md border border-blue-200 px-3 py-2 text-sm text-black"
        >
          <option value="all">All Types</option>
          <option value="Factory">Factory</option>
          <option value="Warehouse">Warehouse</option>
          <option value="Industrial Plot">Industrial Plot</option>
          <option value="Cold Storage">Cold Storage</option>
        </select>
      </div>

      {/* Area */}
      <div>
        <label className="text-sm font-medium mb-2 flex items-center gap-2 text-blue-900">
          <Maximize2 className="w-4 h-4 text-blue-700" /> Area (sq.ft)
        </label>
        <div className="grid grid-cols-2 gap-2">
          <input
            type="number"
            value={filters.minArea}
            onChange={(e) => handleChange("minArea", Number(e.target.value))}
            placeholder="Min"
            className="rounded-md border border-blue-200 px-3 py-2 text-sm text-black"
          />
          <input
            type="number"
            value={filters.maxArea}
            onChange={(e) => handleChange("maxArea", Number(e.target.value))}
            placeholder="Max"
            className="rounded-md border border-blue-200 px-3 py-2 text-sm text-black"
          />
        </div>
      </div>

      {/* Price */}
      <div>
        <label className="text-sm font-medium mb-2 flex items-center gap-2 text-blue-900">
          <DollarSign className="w-4 h-4 text-blue-700" /> Price / Rent Range
        </label>
        <div className="grid grid-cols-2 gap-2">
          <input
            type="number"
            value={filters.priceRange[0]}
            onChange={(e) =>
              handleChange("priceRange", [Number(e.target.value), filters.priceRange[1]])
            }
            placeholder="Min"
            className="rounded-md border border-blue-200 px-3 py-2 text-sm text-black"
          />
          <input
            type="number"
            value={filters.priceRange[1]}
            onChange={(e) =>
              handleChange("priceRange", [filters.priceRange[0], Number(e.target.value)])
            }
            placeholder="Max"
            className="rounded-md border border-blue-200 px-3 py-2 text-sm text-black"
          />
        </div>
      </div>

      {/* Posted Within */}
      <div>
        <label className="text-sm font-medium mb-2 flex items-center gap-2 text-blue-900">
          <Calendar className="w-4 h-4 text-blue-700" /> Posted Within
        </label>
        <select
          value={filters.postedWithin}
          onChange={(e) => handleChange("postedWithin", e.target.value)}
          className="w-full rounded-md border border-blue-200 px-3 py-2 text-sm text-black"
        >
          <option value="all">Any Time</option>
          <option value="today">Today</option>
          <option value="3days">Last 3 Days</option>
          <option value="7days">Last 7 Days</option>
          <option value="30days">Last 30 Days</option>
        </select>
      </div>

      {/* Listed By */}
      <div>
        <label className="text-sm font-medium mb-2 flex items-center gap-2 text-blue-900">
          <User className="w-4 h-4 text-blue-700" /> Listed By
        </label>
        <select
          value={filters.listedBy}
          onChange={(e) => handleChange("listedBy", e.target.value)}
          className="w-full rounded-md border border-blue-200 px-3 py-2 text-sm text-black"
        >
          <option value="all">All</option>
          <option value="Owner / Investor">Owner / Investor</option>
          <option value="Agent / Broker">Agent / Broker</option>
          <option value="Developer">Developer</option>
        </select>
      </div>

      {/* Transaction Type */}
      <div>
        <label className="text-sm font-medium mb-2 text-blue-900">Transaction Type</label>
        <select
          value={filters.transactionType}
          onChange={(e) => handleChange("transactionType", e.target.value)}
          className="w-full rounded-md border border-blue-200 px-3 py-2 text-sm text-black"
        >
          <option value="all">All</option>
          <option value="buy">Buy</option>
          <option value="sell">Sell</option>
          <option value="lease">Lease / Rent</option>
        </select>
      </div>

      {/* Sub Type */}
      {filters.transactionType === "buy" && (
        <div>
          <label className="text-sm font-medium mb-2 text-blue-900">Property Status</label>
          <select
            value={filters.subType}
            onChange={(e) => handleChange("subType", e.target.value)}
            className="w-full rounded-md border border-blue-200 px-3 py-2 text-sm text-black"
          >
            <option value="all">All</option>
            <option value="New Property">New Property</option>
            <option value="Resale Property">Resale Property</option>
          </select>
        </div>
      )}

      {filters.transactionType === "lease" && (
        <div>
          <label className="text-sm font-medium mb-2 text-blue-900">Lease Term</label>
          <select
            value={filters.subType}
            onChange={(e) => handleChange("subType", e.target.value)}
            className="w-full rounded-md border border-blue-200 px-3 py-2 text-sm text-black">
            <option value="all">All</option>
            <option value="Short-Term">Short-Term</option>
            <option value="Long-Term">Long-Term</option>
          </select>
        </div>
      )}

      {/* Buttons */}
      <div className="flex gap-2">
        <button
          onClick={handleApply}
          className="flex-1 flex items-center justify-center gap-2 rounded-md bg-blue-700 text-white py-2 text-sm hover:bg-blue-800"
        >
          <Search className="w-4 h-4" /> Apply Filters
        </button>
        <button
          onClick={handleClear}
          className="flex-1 flex items-center justify-center gap-2 rounded-md border border-blue-400 py-2 text-sm text-blue-900 hover:bg-blue-50"
        >
          Clear All
        </button>
      </div>
    </div>
  );
}
