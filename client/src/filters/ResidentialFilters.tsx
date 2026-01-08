// src/components/ResidentialFilters.tsx
import { useState } from "react";
import {
  Search,
  MapPin,
  Building2,
  Shield,
  Maximize2,
  DollarSign,
  Calendar,
  User,
} from "lucide-react";

export interface FiltersState {
  city: string;
  propertyType: string;
  bhk: string;
  buildingFacing: string;
  readinessStatus: string;
  minArea: string;
  maxArea: string;
  priceRange: [number, number];
  postedWithin: string;
  listedBy: string;
  transactionType: string;
  subType: string;
  balcony: string;
  lift: string;
  age: string;
  amenities: string[];
  possessionStatus: string;
}

interface Props {
  onApply: (filters: FiltersState) => void;
}

const INDIAN_CITIES = [
  "Mumbai","Delhi","Bengaluru","Chennai","Hyderabad","Kolkata",
  "Pune","Ahmedabad","Jaipur","Coimbatore","Madurai","Trichy",
  "Salem","Erode","Tiruppur","Tirunelveli","Thoothukudi",
  "Vellore","Hosur","Chengalpattu","Kanchipuram","Villupuram",
  "Nagpur","Indore","Bhopal","Kochi","Trivandrum","Trichy",
  "Vijayawada","Visakhapatnam","Guntur","Warangal",
  "Noida","Gurgaon","Faridabad","Ghaziabad","Meerut",
  "Lucknow","Kanpur","Varanasi","Patna","Ranchi","Dhanbad",
];

export default function ResidentialFilters({ onApply }: Props) {
  const [filters, setFilters] = useState<FiltersState>({
    city: "",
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
    balcony: "all",
    lift: "all",
    age: "all",
    amenities: [],
    possessionStatus: "all",
  });

  const handleChange = (key: keyof FiltersState, value: any) => {
    setFilters({ ...filters, [key]: value });
  };

  const handleApply = () => onApply(filters);

  const handleClear = () => {
    const defaultFilters: FiltersState = {
      city: "",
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
      balcony: "all",
      lift: "all",
      age: "all",
      amenities: [],
      possessionStatus: "all",
    };
    setFilters(defaultFilters);
    onApply(defaultFilters);
  };

  return (
    <div className="space-y-6 p-5 bg-blue-50/80 backdrop-blur-md rounded-xl border border-blue-600 shadow-lg hover:shadow-2xl hover:-translate-y-0.5 transition-all duration-300 sticky top-24">
          {/* City */}
      <div>
        <label className="text-sm font-medium mb-2 flex items-center gap-2 text-blue-900">
          <MapPin className="w-4 h-4 text-blue-700" />
          City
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
          <Building2 className="w-4 h-4 text-blue-700" />
          Property Type
        </label>
        <select
          value={filters.propertyType}
          onChange={(e) => handleChange("propertyType", e.target.value)}
          className="w-full rounded-md border border-blue-200 px-3 py-2 text-sm text-black"
        >
          <option value="all">All Types</option>
          <option value="Apartment">Apartment</option>
          <option value="Villa">Villa</option>
          <option value="Individual House">Individual House</option>
          <option value="Gated Community">Gated Community</option>
        </select>
      </div>

      {/* BHK */}
      <div>
        <label className="text-sm font-medium mb-2 flex items-center gap-2 text-blue-900">
          <Building2 className="w-4 h-4 text-blue-700" />
          BHK
        </label>
        <select
          value={filters.bhk}
          onChange={(e) => handleChange("bhk", e.target.value)}
          className="w-full rounded-md border border-blue-200 px-3 py-2 text-sm text-black"
        >
          <option value="all">All</option>
          <option value="1RK">1RK</option>
          <option value="1BHK">1BHK</option>
          <option value="2BHK">2BHK</option>
          <option value="3BHK">3BHK</option>
        </select>
      </div>

      {/* Building Facing */}
      <div>
        <label className="text-sm font-medium mb-2 flex items-center gap-2 text-blue-900">
          <Building2 className="w-4 h-4 text-blue-700" />
          Facing of the Building
        </label>
        <select
          value={filters.buildingFacing}
          onChange={(e) => handleChange("buildingFacing", e.target.value)}
          className="w-full rounded-md border border-blue-200 px-3 py-2 text-sm text-black"
        >
          <option value="all">All</option>
          <option value="East">East</option>
          <option value="West">West</option>
          <option value="North">North</option>
          <option value="South">South</option>
          <option value="North-East">North-East</option>
          <option value="North-West">North-West</option>
          <option value="South-East">South-East</option>
          <option value="South-West">South-West</option>
        </select>
      </div>

      {/* Readiness Status */}
      <div>
        <label className="text-sm font-medium mb-2 flex items-center gap-2 text-blue-900">
          <Shield className="w-4 h-4 text-blue-700" />
          Readiness Status
        </label>
        <select
          value={filters.readinessStatus}
          onChange={(e) => handleChange("readinessStatus", e.target.value)}
          className="w-full rounded-md border border-blue-200 px-3 py-2 text-sm text-black"
        >
          <option value="all">All Status</option>
          <option value="Fully Fitted">Fully Fitted</option>
          <option value="Ready to Occupy">Ready to Occupy</option>
          <option value="Under Construction">Under Construction</option>
        </select>
      </div>

      {/* Area */}
      <div>
        <label className="text-sm font-medium mb-2 flex items-center gap-2 text-blue-900">
          <Maximize2 className="w-4 h-4 text-blue-700" />
          Area (sq.ft)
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
          <DollarSign className="w-4 h-4 text-blue-700" />
          Price / Rent Range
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

      {/* Posted Within */}
      <div>
        <label className="text-sm font-medium mb-2 flex items-center gap-2 text-blue-900">
          <Calendar className="w-4 h-4 text-blue-700" />
          Posted Within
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
          <User className="w-4 h-4 text-blue-700" />
          Listed By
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

      {/* SubType / Lease Term */}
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
            className="w-full rounded-md border border-blue-200 px-3 py-2 text-sm text-black"
          >
            <option value="all">All</option>
            <option value="Short-Term">Short-Term</option>
            <option value="Long-Term">Long-Term</option>
          </select>
        </div>
      )}

      {/* Balcony */}
      <div>
        <label className="text-sm font-medium mb-2 text-blue-900">Balcony / Terrace</label>
        <select
          value={filters.balcony}
          onChange={(e) => handleChange("balcony", e.target.value)}
          className="w-full rounded-md border border-blue-200 px-3 py-2 text-sm text-black"
        >
          <option value="all">All</option>
          <option value="Yes">Yes</option>
          <option value="No">No</option>
        </select>
      </div>

      {/* Lift */}
      <div>
        <label className="text-sm font-medium mb-2 text-blue-900">Lift / Elevator</label>
        <select
          value={filters.lift}
          onChange={(e) => handleChange("lift", e.target.value)}
          className="w-full rounded-md border border-blue-200 px-3 py-2 text-sm text-black"
        >
          <option value="all">All</option>
          <option value="Yes">Yes</option>
          <option value="No">No</option>
        </select>
      </div>

      {/* Age */}
      <div>
        <label className="text-sm font-medium mb-2 text-blue-900">Age of Property</label>
        <select
          value={filters.age}
          onChange={(e) => handleChange("age", e.target.value)}
          className="w-full rounded-md border border-blue-200 px-3 py-2 text-sm text-black"
        >
          <option value="all">All</option>
          <option value="New">New</option>
          <option value="<5 years">Less than 5 years</option>
          <option value="5-10 years">5–10 years</option>
          <option value="10+ years">10+ years</option>
        </select>
      </div>

      {/* Amenities */}
      <div>
        <label className="text-sm font-medium mb-2 text-blue-900">Amenities / Facilities</label>
        <div className="flex flex-col gap-1">
          {["Swimming Pool", "Gym", "Park", "Clubhouse"].map((amenity) => (
            <label key={amenity} className="flex items-center gap-2 text-sm text-black">
              <input
                type="checkbox"
                checked={filters.amenities.includes(amenity)}
                onChange={(e) => {
                  const newAmenities = e.target.checked
                    ? [...filters.amenities, amenity]
                    : filters.amenities.filter(a => a !== amenity);
                  handleChange("amenities", newAmenities);
                }}
                className="w-4 h-4"
              />
              {amenity}
            </label>
          ))}
        </div>
      </div>

      {/* Possession Status */}
      <div>
        <label className="text-sm font-medium mb-2 text-blue-900">Possession Status</label>
        <select
          value={filters.possessionStatus}
          onChange={(e) => handleChange("possessionStatus", e.target.value)}
          className="w-full rounded-md border border-blue-200 px-3 py-2 text-sm text-black"
        >
          <option value="all">All</option>
          <option value="Ready">Ready</option>
          <option value="Under Construction">Under Construction</option>
          <option value="Soon">Soon</option>
        </select>
      </div>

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
