import { useState, useEffect } from "react";
import {
  MapPin,
  Leaf,
  DollarSign,
  Maximize2,
  Calendar,
  User,
  Droplet,
} from "lucide-react";
import { BaseProperty } from "@/types/BaseProperty";

export interface AgriculturalFiltersState {
  city: string;
  landType: string;
  minArea: number;
  maxArea: number;
  minPrice: number;
  maxPrice: number;
  postedWithin: string;
  listedBy: string;
  transactionType: string;
  irrigationType: string;
}

interface Props {
  properties?: BaseProperty[];
  onApply: (filters: AgriculturalFiltersState) => void;
}

/* Options */
const LAND_TYPES = ["Farm Land", "Plantation", "Orchard", "Crop Land"];
const IRRIGATION_TYPES = ["Rain-fed", "Canal", "Borewell", "Drip"];

const AVAILABLE_CITIES = [
  "Mumbai","Delhi","Bengaluru","Chennai","Hyderabad","Kolkata","Pune",
  "Ahmedabad","Jaipur","Coimbatore","Madurai","Trichy","Salem",
  "Erode","Tirunelveli","Thoothukudi","Vellore","Kanchipuram",
  "Tiruppur","Karur","Dindigul","Nagercoil","Hosur","Thanjavur",
  "Nagpur","Indore","Bhopal","Lucknow","Kanpur","Patna","Ranchi"
];

export default function AgriculturalFilters({
  properties = [],
  onApply,
}: Props) {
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

  /* Auto apply with debounce */
  useEffect(() => {
    const timeout = setTimeout(() => onApply(filters), 500);
    return () => clearTimeout(timeout);
  }, [filters]);

  const handleChange = (
    key: keyof AgriculturalFiltersState,
    value: string | number
  ) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const handleClear = () => {
    const cleared: AgriculturalFiltersState = {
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
    };
    setFilters(cleared);
    onApply(cleared);
  };

  const listedByOptions = Array.from(
    new Set(properties.map(p => p.listedBy).filter(Boolean))
  );

  return (
    <div className="sticky top-24 space-y-5 rounded-xl border-2 border-green-800 bg-white p-4 shadow-md">

      {/* City */}
      <div>
        <label className="mb-2 flex items-center gap-2 text-sm font-medium text-green-900">
          <MapPin className="h-4 w-4 text-green-700" />
          City
        </label>
        <input
          list="city-list"
          value={filters.city}
          onChange={e => handleChange("city", e.target.value)}
          placeholder="Enter city"
          className="w-full rounded-md border border-green-200 px-3 py-2 text-sm focus:ring-2 focus:ring-green-400"
        />
        <datalist id="city-list">
          {AVAILABLE_CITIES.map(city => (
            <option key={city} value={city} />
          ))}
        </datalist>
      </div>

      {/* Land Type */}
      <div>
        <label className="mb-2 flex items-center gap-2 text-sm font-medium text-green-900">
          <Leaf className="h-4 w-4 text-green-700" />
          Land Type
        </label>
        <select
          value={filters.landType}
          onChange={e => handleChange("landType", e.target.value)}
          className="w-full rounded-md border border-green-200 px-3 py-2 text-sm"
        >
          <option value="all">All Types</option>
          {LAND_TYPES.map(type => (
            <option key={type} value={type}>{type}</option>
          ))}
        </select>
      </div>

      {/* Area */}
      <div>
        <label className="mb-2 flex items-center gap-2 text-sm font-medium text-green-900">
          <Maximize2 className="h-4 w-4 text-green-700" />
          Area (acres)
        </label>
        <div className="grid grid-cols-2 gap-2">
          <input
            type="number"
            placeholder="Min"
            value={filters.minArea}
            onChange={e => handleChange("minArea", +e.target.value)}
            className="rounded-md border border-green-200 px-3 py-2 text-sm"
          />
          <input
            type="number"
            placeholder="Max"
            value={filters.maxArea}
            onChange={e => handleChange("maxArea", +e.target.value)}
            className="rounded-md border border-green-200 px-3 py-2 text-sm"
          />
        </div>
      </div>

      {/* Price */}
      <div>
        <label className="mb-2 flex items-center gap-2 text-sm font-medium text-green-900">
          <DollarSign className="h-4 w-4 text-green-700" />
          Price Range
        </label>
        <div className="grid grid-cols-2 gap-2">
          <input
            type="number"
            placeholder="Min"
            value={filters.minPrice}
            onChange={e => handleChange("minPrice", +e.target.value)}
            className="rounded-md border border-green-200 px-3 py-2 text-sm"
          />
          <input
            type="number"
            placeholder="Max"
            value={filters.maxPrice}
            onChange={e => handleChange("maxPrice", +e.target.value)}
            className="rounded-md border border-green-200 px-3 py-2 text-sm"
          />
        </div>
      </div>

      {/* Irrigation */}
      <div>
        <label className="mb-2 flex items-center gap-2 text-sm font-medium text-green-900">
          <Droplet className="h-4 w-4 text-green-700" />
          Irrigation Type
        </label>
        <select
          value={filters.irrigationType}
          onChange={e => handleChange("irrigationType", e.target.value)}
          className="w-full rounded-md border border-green-200 px-3 py-2 text-sm"
        >
          <option value="all">All</option>
          {IRRIGATION_TYPES.map(type => (
            <option key={type} value={type}>{type}</option>
          ))}
        </select>
      </div>

      {/* Posted Within */}
      <div>
        <label className="mb-2 flex items-center gap-2 text-sm font-medium text-green-900">
          <Calendar className="h-4 w-4 text-green-700" />
          Posted Within
        </label>
        <select
          value={filters.postedWithin}
          onChange={e => handleChange("postedWithin", e.target.value)}
          className="w-full rounded-md border border-green-200 px-3 py-2 text-sm"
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
        <label className="mb-2 flex items-center gap-2 text-sm font-medium text-green-900">
          <User className="h-4 w-4 text-green-700" />
          Listed By
        </label>
        <select
          value={filters.listedBy}
          onChange={e => handleChange("listedBy", e.target.value)}
          className="w-full rounded-md border border-green-200 px-3 py-2 text-sm"
        >
          <option value="all">All</option>
          {listedByOptions.map(opt => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
      </div>

      {/* Transaction Type */}
      <div>
        <label className="mb-2 text-sm font-medium text-green-900">
          Transaction Type
        </label>
        <select
          value={filters.transactionType}
          onChange={e => handleChange("transactionType", e.target.value)}
          className="w-full rounded-md border border-green-200 px-3 py-2 text-sm"
        >
          <option value="all">All</option>
          <option value="buy">Buy</option>
          <option value="sell">Sell</option>
          <option value="lease">Lease</option>
        </select>
      </div>

      {/* Buttons */}
      <div className="flex gap-2 pt-2">
        <button
          onClick={() => onApply(filters)}
          className="flex-1 rounded-md bg-green-700 py-2 text-sm font-medium text-white hover:bg-green-800"
        >
          Apply Filters
        </button>
        <button
          onClick={handleClear}
          className="flex-1 rounded-md border border-green-400 py-2 text-sm font-medium text-green-900 hover:bg-green-50"
        >
          Clear All
        </button>
      </div>
    </div>
  );
}
