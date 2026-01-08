import { useState } from "react";
import { Search, MapPin, DollarSign } from "lucide-react";

export type PropertyCategory =
  | "all"
  | "residential"
  | "commercial"
  | "agricultural"
  | "industrial";

const availableCities = [
  "Agra","Ahmedabad","Amritsar","Bengaluru","Bhopal","Bhavnagar","Bhubaneswar",
  "Chandigarh","Chennai","Coimbatore","Delhi","Dharwad","Faridabad","Ghaziabad",
  "Goa","Gorakhpur","Guntur","Guwahati","Gwalior","Hubli","Hyderabad","Indore",
  "Jaipur","Jalandhar","Jammu","Jamshedpur","Jhansi","Kanpur","Kochi","Kolhapur",
  "Kolkata","Ludhiana","Lucknow","Madurai","Mangalore","Meerut","Moradabad",
  "Mysore","Nagpur","Nashik","Noida","Patna","Pimpri-Chinchwad","Pondicherry",
  "Prayagraj","Rajkot","Ranchi","Salem","Sangli","Siliguri","Surat","Thiruvananthapuram",
  "Tiruchirappalli","Tiruppur","Udaipur","Vadodara","Varanasi","Vijayawada",
  "Visakhapatnam","Vellore","Warangal","Bikaner","Bareilly","Amravati","Asansol",
  "Ajmer","Bilaspur","Dehradun","Durg","Gaya","Jodhpur","Jalgaon","Kozhikode",
  "Karnal","Rajahmundry","Shimla","Saharanpur","Tirunelveli","Thane"
];

export interface FiltersState {
  category: PropertyCategory;

  propertyType: string;

  city: string;

  // Residential
  bhk?: string;
  buildingFacing?: string;

  // Commercial
  readinessStatus?: string;
  floors?: string;
  warehouseType?: string;

  // Agricultural
  landType?: string;
  irrigationType?: string;

  // Industrial
  // only propertyType

  // Common
  minArea: number | "";
  maxArea: number | "";
  priceRange: [number, number];
  postedWithin: string;
  listedBy: string;
  transactionType: string;
}

interface Props {
  onApply: (filters: FiltersState) => void;
}

const DEFAULT_FILTERS: FiltersState = {
  category: "all",
  propertyType: "all",
  city: "",

  bhk: "all",
  buildingFacing: "all",

  readinessStatus: "all",
  floors: "all",
  warehouseType: "all",

  landType: "all",
  irrigationType: "all",

  minArea: "",
  maxArea: "",
  priceRange: [0, 300000000],
  postedWithin: "all",
  listedBy: "all",
  transactionType: "all",
};

export default function RentalAndLeasingFilters({ onApply }: Props) {
  const [filters, setFilters] = useState<FiltersState>(DEFAULT_FILTERS);
  const [showCityDropdown, setShowCityDropdown] = useState(false);

  const updateFilter = <K extends keyof FiltersState>(key: K, value: FiltersState[K]) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleCategoryChange = (category: PropertyCategory) => {
    setFilters({ ...DEFAULT_FILTERS, category });
  };

  const handleApply = () => onApply(filters);
  const handleClear = () => {
    setFilters(DEFAULT_FILTERS);
    onApply(DEFAULT_FILTERS);
  };

  const filteredCities = availableCities.filter((c) =>
    c.toLowerCase().startsWith(filters.city.toLowerCase())
  );

  return (
    <div className="space-y-6 bg-white rounded-xl shadow-md border border-blue-200 p-5 sticky top-24">
      {/* Category */}
      <div>
        <label className="text-sm font-medium text-blue-900 mb-2 block">
          Property Category
        </label>
        <select
          value={filters.category}
          onChange={(e) => handleCategoryChange(e.target.value as PropertyCategory)}
          className="w-full rounded-md border border-blue-200 px-3 py-2 text-sm"
        >
          <option value="all">All</option>
          <option value="residential">Residential</option>
          <option value="commercial">Commercial</option>
          <option value="agricultural">Agricultural</option>
          <option value="industrial">Industrial</option>
        </select>
      </div>

      {/* City */}
      <div className="relative">
        <label className="flex items-center gap-2 text-sm font-medium text-blue-900 mb-2">
          <MapPin className="w-4 h-4" /> City
        </label>
        <input
          value={filters.city}
          onChange={(e) => updateFilter("city", e.target.value)}
          placeholder="Select city..."
          className="w-full rounded-md border border-blue-200 px-3 py-2 text-sm text-black focus:outline-none focus:ring-2 focus:ring-blue-400"
          onFocus={() => setShowCityDropdown(true)}
          onBlur={() => setTimeout(() => setShowCityDropdown(false), 150)}
        />
        {showCityDropdown && filteredCities.length > 0 && (
          <ul className="absolute z-50 w-full bg-white border border-blue-200 rounded-md mt-1 max-h-40 overflow-y-auto shadow-lg">
            {filteredCities.map((city, idx) => (
              <li
                key={idx}
                className="px-3 py-2 hover:bg-blue-100 cursor-pointer text-blue-900"
                onClick={() => {
                  updateFilter("city", city);
                  setShowCityDropdown(false);
                }}
              >
                {city}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Residential */}
      {filters.category === "residential" && (
        <>
          <div>
            <label className="text-sm font-medium text-blue-900 mb-2 block">BHK</label>
            <select
              value={filters.bhk}
              onChange={(e) => updateFilter("bhk", e.target.value)}
              className="w-full rounded-md border border-blue-200 px-3 py-2 text-sm"
            >
              <option value="all">All</option>
              <option value="1RK">1RK</option>
              <option value="1BHK">1BHK</option>
              <option value="2BHK">2BHK</option>
              <option value="3BHK">3BHK</option>
            </select>
          </div>
          <div>
            <label className="text-sm font-medium text-blue-900 mb-2 block">Facing</label>
            <select
              value={filters.buildingFacing}
              onChange={(e) => updateFilter("buildingFacing", e.target.value)}
              className="w-full rounded-md border border-blue-200 px-3 py-2 text-sm"
            >
              <option value="all">All</option>
              <option value="East">East</option>
              <option value="West">West</option>
              <option value="North">North</option>
              <option value="South">South</option>
            </select>
          </div>
        </>
      )}

      {/* Commercial */}
      {filters.category === "commercial" && (
        <>
          <div>
            <label className="text-sm font-medium text-blue-900 mb-2 block">Readiness Status</label>
            <select
              value={filters.readinessStatus}
              onChange={(e) => updateFilter("readinessStatus", e.target.value)}
              className="w-full rounded-md border border-blue-200 px-3 py-2 text-sm"
            >
              <option value="all">All</option>
              <option value="Warm Shell">Warm Shell</option>
              <option value="Bare Shell">Bare Shell</option>
              <option value="Fully Fitted">Fully Fitted</option>
              <option value="Ready to Occupy">Ready to Occupy</option>
            </select>
          </div>
          <div>
            <label className="text-sm font-medium text-blue-900 mb-2 block">Floors</label>
            <select
              value={filters.floors}
              onChange={(e) => updateFilter("floors", e.target.value)}
              className="w-full rounded-md border border-blue-200 px-3 py-2 text-sm"
            >
              <option value="all">All</option>
              <option value="1">1</option>
              <option value="2-3">2–3</option>
              <option value="4+">4+</option>
            </select>
          </div>
          <div>
            <label className="text-sm font-medium text-blue-900 mb-2 block">Warehouse Type</label>
            <select
              value={filters.warehouseType}
              onChange={(e) => updateFilter("warehouseType", e.target.value)}
              className="w-full rounded-md border border-blue-200 px-3 py-2 text-sm"
            >
              <option value="all">All</option>
              <option value="Cold Storage">Cold Storage</option>
              <option value="General">General</option>
              <option value="Temperature Controlled">Temperature Controlled</option>
            </select>
          </div>
        </>
      )}

      {/* Agricultural */}
      {filters.category === "agricultural" && (
        <>
          <div>
            <label className="text-sm font-medium text-blue-900 mb-2 block">Land Type</label>
            <select
              value={filters.landType}
              onChange={(e) => updateFilter("landType", e.target.value)}
              className="w-full rounded-md border border-blue-200 px-3 py-2 text-sm"
            >
              <option value="all">All</option>
              <option value="Dry Land">Dry Land</option>
              <option value="Wet Land">Wet Land</option>
              <option value="Plantation">Plantation</option>
            </select>
          </div>
          <div>
            <label className="text-sm font-medium text-blue-900 mb-2 block">Irrigation Type</label>
            <select
              value={filters.irrigationType}
              onChange={(e) => updateFilter("irrigationType", e.target.value)}
              className="w-full rounded-md border border-blue-200 px-3 py-2 text-sm"
            >
              <option value="all">All</option>
              <option value="Canal">Canal</option>
              <option value="Borewell">Borewell</option>
              <option value="Rainfed">Rainfed</option>
            </select>
          </div>
        </>
      )}

      {/* Industrial */}
      {filters.category === "industrial" && (
        <div>
          <label className="text-sm font-medium text-blue-900 mb-2 block">Property Type</label>
          <select
            value={filters.propertyType}
            onChange={(e) => updateFilter("propertyType", e.target.value)}
            className="w-full rounded-md border border-blue-200 px-3 py-2 text-sm"
          >
            <option value="all">All</option>
            <option value="Factory">Factory</option>
            <option value="Warehouse">Warehouse</option>
            <option value="Industrial Plot">Industrial Plot</option>
            <option value="Cold Storage">Cold Storage</option>
          </select>
        </div>
      )}

      {/* Price */}
      <div>
        <label className="flex items-center gap-2 text-sm font-medium text-blue-900 mb-2">
          <DollarSign className="w-4 h-4" /> Price / Rent
        </label>
        <div className="grid grid-cols-2 gap-2">
          <input
            type="number"
            value={filters.priceRange[0]}
            onChange={(e) =>
              updateFilter("priceRange", [+e.target.value, filters.priceRange[1]])
            }
            placeholder="Min"
            className="rounded-md border border-blue-200 px-3 py-2 text-sm"
          />
          <input
            type="number"
            value={filters.priceRange[1]}
            onChange={(e) =>
              updateFilter("priceRange", [filters.priceRange[0], +e.target.value])
            }
            placeholder="Max"
            className="rounded-md border border-blue-200 px-3 py-2 text-sm"
          />
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-2">
        <button
          onClick={handleApply}
          className="flex-1 flex items-center justify-center gap-2 rounded-md bg-blue-700 text-white py-2 text-sm hover:bg-blue-800"
        >
          <Search className="w-4 h-4" /> Apply
        </button>
        <button
          onClick={handleClear}
          className="flex-1 rounded-md border border-blue-400 py-2 text-sm text-blue-900 hover:bg-blue-50"
        >
          Clear
        </button>
      </div>
    </div>
  );
}
