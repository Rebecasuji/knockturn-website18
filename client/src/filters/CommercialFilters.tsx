// src/components/CommercialFilters.tsx
import { useState } from "react";
import { Search, Building2, Shield, Maximize2, DollarSign, Calendar, User, MapPin } from "lucide-react";

export interface FiltersState {
  city: string;
  propertyType: string;
  readinessStatus: string;
  floor: string;
  parking: string;
  minArea: string;
  maxArea: string;
  priceRange: [number, number];
  postedWithin: string;
  listedBy: string;
  transactionType: string;
  subType: string;
  amenities: string[];
}

interface Props {
  onApply: (filters: FiltersState) => void;
}

const INDIAN_CITIES = [
  "Mumbai","Delhi","Bengaluru","Chennai","Hyderabad","Kolkata",
  "Pune","Ahmedabad","Jaipur","Coimbatore","Madurai","Trichy",
  "Salem","Erode","Tiruppur","Tirunelveli","Thoothukudi",
  "Vellore","Hosur","Chengalpattu","Kanchipuram","Villupuram",
  "Nagpur","Indore","Bhopal","Kochi","Trivandrum","Vijayawada",
  "Visakhapatnam","Guntur","Warangal","Noida","Gurgaon","Faridabad",
  "Ghaziabad","Meerut","Lucknow","Kanpur","Varanasi","Patna","Ranchi","Dhanbad",
];

export default function CommercialFilters({ onApply }: Props) {
  const [filters, setFilters] = useState<FiltersState>({
    city: "",
    propertyType: "all",
    readinessStatus: "all",
    floor: "all",
    parking: "all",
    minArea: "",
    maxArea: "",
    priceRange: [0, 300000000],
    postedWithin: "all",
    listedBy: "all",
    transactionType: "all",
    subType: "all",
    amenities: [],
  });

  const handleChange = (key: keyof FiltersState, value: any) => {
    setFilters({ ...filters, [key]: value });
  };

  const handleApply = () => onApply(filters);

  const handleClear = () => {
    const defaultFilters: FiltersState = {
      city: "",
      propertyType: "all",
      readinessStatus: "all",
      floor: "all",
      parking: "all",
      minArea: "",
      maxArea: "",
      priceRange: [0, 300000000],
      postedWithin: "all",
      listedBy: "all",
      transactionType: "all",
      subType: "all",
      amenities: [],
    };
    setFilters(defaultFilters);
    onApply(defaultFilters);
  };

  return (
    <div className="relative p-5 rounded-xl sticky top-24">
      {/* Outer border */}
      <div className="absolute -inset-1 rounded-xl border-2 border-blue-700 pointer-events-none"></div>
      {/* Inner border */}
      <div className="relative space-y-6 p-5 bg-blue-50/80 backdrop-blur-md rounded-xl border-2 border-blue-400 shadow-lg">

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
            {INDIAN_CITIES.map((city) => (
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
            <option value="Office Space">Office Space</option>
            <option value="Retail / Shop">Retail / Shop</option>
            <option value="Showroom">Showroom</option>
            <option value="Serviced Office">Serviced Office</option>
            <option value="Commercial Plot">Commercial Plot</option>
          </select>
        </div>

        {/* Readiness Status */}
        <div>
          <label className="text-sm font-medium mb-2 flex items-center gap-2 text-blue-900">
            <Shield className="w-4 h-4 text-blue-700" /> Readiness Status
          </label>
          <select
            value={filters.readinessStatus}
            onChange={(e) => handleChange("readinessStatus", e.target.value)}
            className="w-full rounded-md border border-blue-200 px-3 py-2 text-sm text-black"
          >
            <option value="all">All Status</option>
            <option value="Warm Shell">Warm Shell</option>
            <option value="Bare Shell">Bare Shell</option>
            <option value="Fully Fitted">Fully Fitted</option>
            <option value="Ready to Occupy">Ready to Occupy</option>
            <option value="Under Construction">Under Construction</option>
          </select>
        </div>

        {/* Floor */}
        <div>
          <label className="text-sm font-medium mb-2 text-blue-900">Floor / Level</label>
          <select
            value={filters.floor}
            onChange={(e) => handleChange("floor", e.target.value)}
            className="w-full rounded-md border border-blue-200 px-3 py-2 text-sm text-black"
          >
            <option value="all">All</option>
            <option value="Ground Floor">Ground Floor</option>
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3+">3+</option>
          </select>
        </div>

        {/* Parking */}
        <div>
          <label className="text-sm font-medium mb-2 text-blue-900">Parking</label>
          <select
            value={filters.parking}
            onChange={(e) => handleChange("parking", e.target.value)}
            className="w-full rounded-md border border-blue-200 px-3 py-2 text-sm text-black"
          >
            <option value="all">All</option>
            <option value="Available">Available</option>
            <option value="Not Available">Not Available</option>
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
              onChange={(e) => handleChange("minArea", e.target.value)}
              placeholder="Min"
              className="rounded-md border border-blue-200 px-3 py-2 text-sm text-black"
            />
            <input
              type="number"
              value={filters.maxArea}
              onChange={(e) => handleChange("maxArea", e.target.value)}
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
                handleChange("priceRange", [+e.target.value, filters.priceRange[1]])
              }
              placeholder="Min"
              className="rounded-md border border-blue-200 px-3 py-2 text-sm text-black"
            />
            <input
              type="number"
              value={filters.priceRange[1]}
              onChange={(e) =>
                handleChange("priceRange", [filters.priceRange[0], +e.target.value])
              }
              placeholder="Max"
              className="rounded-md border border-blue-200 px-3 py-2 text-sm text-black"
            />
          </div>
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

        {/* SubType / Lease Term */}
        {(filters.transactionType === "sell" || filters.transactionType === "buy") && (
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
              className="w-full rounded-md border border-blue-200 px-3 py-2 text-sm text-black"
            >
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
    </div>
  );
}

