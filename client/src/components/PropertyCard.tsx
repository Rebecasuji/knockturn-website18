import React from "react";
import { Link } from "wouter";
import { MapPin, Maximize2, Calendar, User, Bookmark, Eye, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { useProperty } from "@/context/PropertyContext";
import { toast } from "sonner";

// Local BaseProperty interface
interface BaseProperty {
  id: number;
  title: string;
  city?: string;
  price?: number;
  rent?: number;
  area?: number;
  propertyType?: string;
  readinessStatus?: string;
  transactionType?: "buy" | "lease" | "investment";
  postedDate?: string;
  expiryDate?: string;
  category: string;
  bedrooms?: number;
  bathrooms?: number;
  furnishing?: string;
  listedBy?: string;
  contact?: {
    name?: string;
    phone?: string;
    email?: string;
  };
  images?: string[];
}

interface PropertyCardProps {
  property: BaseProperty;
  onView?: () => void;
}

const PropertyCard: React.FC<PropertyCardProps> = ({ property, onView }) => {
  const { savedProperties, toggleSaveProperty, isAdmin } = useProperty();
  const isSaved = savedProperties.includes(property.id);

  const handleSave = (e: React.MouseEvent) => {
    e.preventDefault();
    toggleSaveProperty(property.id);
    toast.success(isSaved ? "Property removed from saved" : "Property saved successfully");
  };

  const formatPrice = (price?: number) => {
    if (!price) return "-";
    if (price >= 10000000) return `₹${(price / 10000000).toFixed(2)} Cr`;
    if (price >= 100000) return `₹${(price / 100000).toFixed(2)} Lac`;
    return `₹${price.toLocaleString()}`;
  };

  const displayPrice =
    property.transactionType === "lease"
      ? `${formatPrice(property.rent)}/month`
      : formatPrice(property.price);

  // Correct daysAgo calculation considering local timezone
  const daysAgo = property.postedDate
    ? Math.floor(
        (new Date().setHours(0, 0, 0, 0) - new Date(property.postedDate).setHours(0, 0, 0, 0)) /
          (1000 * 60 * 60 * 24)
      )
    : 0;

  // Expiry Date calculation
  let daysToExpiry: number | null = null;
  if (property.expiryDate) {
    const expiry = new Date(property.expiryDate);
    if (!isNaN(expiry.getTime())) {
      daysToExpiry = Math.ceil((expiry.getTime() - Date.now()) / (1000 * 60 * 60 * 24));
    }
  }

  const linkHref = `/${property.category}/${property.id}`;
  const thumbnail =
    property.images?.[0] && property.images[0].trim() !== "" ? property.images[0] : "/placeholder.jpg";

  return (
    <Card className="w-full bg-white shadow-lg overflow-hidden rounded-xl transition-all hover:shadow-2xl">
      <Link href={linkHref}>
        {/* Image & Badges */}
        <div className="relative h-72 w-full overflow-hidden rounded-t-xl bg-gray-100">
          <img
            src={thumbnail}
            alt={property.title || "Property Image"}
            className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
          />

          <div className="absolute top-3 left-3 flex flex-col gap-1">
            {/* Transaction / Expiry Badge (only admin sees expiry alert) */}
            {isAdmin && daysToExpiry !== null && daysToExpiry <= 7 ? (
              <Badge className="bg-red-600 text-white text-xs">
                Expiring in {daysToExpiry} {daysToExpiry === 1 ? "day" : "days"}
              </Badge>
            ) : (
              <Badge className="bg-blue-600 text-white text-xs">
                {property.transactionType === "buy"
                  ? "For Sale"
                  : property.transactionType === "lease"
                  ? "For Lease"
                  : "Investment"}
              </Badge>
            )}

            {property.readinessStatus && (
              <Badge className="bg-gray-100 text-gray-800 text-xs">{property.readinessStatus}</Badge>
            )}
          </div>

          <Button
            size="icon"
            variant="ghost"
            className="absolute top-3 right-3 bg-white/90"
            onClick={handleSave}
          >
            <Bookmark className={`h-4 w-4 ${isSaved ? "fill-current text-primary" : ""}`} />
          </Button>
        </div>

        {/* Card Content */}
        <CardContent className="p-6">
          <h3 className="mb-2 text-lg font-semibold text-black line-clamp-2">{property.title}</h3>

          {/* City */}
          <div className="mb-3 flex items-center text-sm text-gray-600">
            <MapPin className="mr-1 h-4 w-4 text-gray-500" />
            {property.city || "-"}
          </div>

          {/* Price & Area */}
          <div className="mb-4">
            <div className="text-2xl font-bold text-black">{displayPrice}</div>
            {property.area && (
              <div className="text-sm text-gray-500 mt-1">{property.area.toLocaleString()} sq.ft</div>
            )}
          </div>

          {/* Property Details */}
          <div className="mb-4 grid grid-cols-2 md:grid-cols-4 gap-2 border-b border-gray-200 pb-3 text-sm text-gray-700">
            {property.propertyType && (
              <div className="flex items-center gap-1">
                <Maximize2 className="h-4 w-4 text-gray-500" />
                {property.propertyType}
              </div>
            )}
            {property.bedrooms !== undefined && <div className="flex items-center gap-1">🛏 {property.bedrooms}</div>}
            {property.bathrooms !== undefined && <div className="flex items-center gap-1">🛁 {property.bathrooms}</div>}
            {property.furnishing && <div className="flex items-center gap-1">{property.furnishing}</div>}
            <div className="flex items-center gap-1">
              <User className="h-4 w-4 text-gray-500" />
              {property.listedBy || "-"}
            </div>
          </div>

          {/* Footer: Posted & Expiry (admin-only expiry date) */}
          <div className="flex items-center justify-between text-xs text-gray-600 mt-2">
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1">
                <Calendar className="h-3 w-3" />
                {daysAgo === 0 ? "Today" : `${daysAgo} days ago`}
              </div>
              {isAdmin && property.expiryDate && (
                <div className="flex items-center gap-1">
                  <span>•</span>
                  <span>Expiry: {new Date(property.expiryDate).toLocaleDateString("en-IN")}</span>
                </div>
              )}
            </div>

            <div className="flex gap-2">
              {property.contact?.phone && (
                <a
                  href={`tel:${property.contact.phone}`}
                  className="inline-flex items-center gap-1 border border-gray-300 px-2 py-1 rounded text-xs hover:bg-gray-100"
                >
                  <Phone className="h-3 w-3" />
                  Contact
                </a>
              )}

              <Button
                size="sm"
                onClick={(e) => {
                  e.preventDefault();
                  onView?.();
                }}
              >
                <Eye className="mr-1 h-3 w-3" />
                View
              </Button>
            </div>
          </div>
        </CardContent>
      </Link>
    </Card>
  );
};

export default PropertyCard;
