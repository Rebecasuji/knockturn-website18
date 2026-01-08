import React from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, User, Calendar, Bookmark, Eye, Phone, Droplet, Leaf } from "lucide-react";
import { useProperty } from "@/context/PropertyContext";
import { BaseProperty } from "@/types/BaseProperty";
import { toast } from "sonner";

interface AgriculturalPropertyCardProps {
  property: BaseProperty;
}

// Define possible land types and irrigation types as per AdminPanel
const LAND_TYPES = ["Farm Land", "Plantation", "Orchard", "Crop Land"];
const IRRIGATION_TYPES = ["Rain-fed", "Canal", "Borewell", "Drip"];

const AgriculturalPropertyCard: React.FC<AgriculturalPropertyCardProps> = ({ property }) => {
  const { savedProperties, toggleSaveProperty, isAdmin } = useProperty();
  const [, setLocation] = useLocation();
  const isSaved = savedProperties.includes(property.id);

  const handleSave = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleSaveProperty(property.id);
    toast.success(isSaved ? "Property removed from saved" : "Property saved successfully");
  };

  const formatPrice = (price?: number) => {
    if (!price) return "-";
    if (price >= 1e7) return `₹${(price / 1e7).toFixed(2)} Cr`;
    if (price >= 1e5) return `₹${(price / 1e5).toFixed(2)} Lac`;
    return `₹${price.toLocaleString()}`;
  };

  // ✅ Rent-only logic
  const displayPrice = property.rent ? `${formatPrice(property.rent)}/month` : "-";

  const transactionLabel = "For Rent";

  const daysAgo = property.postedDate
    ? Math.floor((Date.now() - new Date(property.postedDate).getTime()) / (1000 * 60 * 60 * 24))
    : 0;

  // Expiry calculation (admin only)
  let daysToExpiry: number | null = null;
  if (property.expiryDate && isAdmin) {
    const expiry = new Date(property.expiryDate);
    if (!isNaN(expiry.getTime())) {
      daysToExpiry = Math.ceil((expiry.getTime() - Date.now()) / (1000 * 60 * 60 * 24));
    }
  }

  const handleContactClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (property.contact?.phone) {
      window.location.href = `tel:${property.contact.phone}`;
    } else {
      setLocation(`/agricultural/${property.id}`);
    }
  };

  const thumbnail = property.thumbnailUrl || property.images?.[0] || "/placeholder.jpg";

  return (
    <Card className="w-full bg-white shadow-lg overflow-hidden rounded-xl transition-all hover:shadow-2xl cursor-pointer">
      {/* Image */}
      <div className="relative h-72 w-full overflow-hidden rounded-t-xl">
        <img
          src={thumbnail}
          alt={property.title}
          className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
        />

        {/* Labels */}
        <div className="absolute top-3 left-3 flex flex-col gap-1">
          {isAdmin && daysToExpiry !== null && daysToExpiry <= 7 ? (
            <Badge className="bg-red-600 text-white text-xs">
              Expiring in {daysToExpiry} {daysToExpiry === 1 ? "day" : "days"}
            </Badge>
          ) : (
            <Badge className="bg-green-700 text-white text-xs">{transactionLabel}</Badge>
          )}

          {property.propertyType && (
            <Badge className="bg-green-100 text-green-800 text-xs">{property.propertyType}</Badge>
          )}
        </div>

        {/* Save Button */}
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

        {/* Show only city */}
        {property.city && (
          <div className="mb-3 flex items-center text-sm text-gray-600">
            <MapPin className="mr-1 h-4 w-4 text-gray-500" />
            {property.city}
          </div>
        )}

        <div className="mb-4">
          <div className="text-2xl font-bold text-black">{displayPrice}</div>
          {property.area && (
            <div className="text-sm text-gray-500 mt-1">{property.area.toLocaleString()} acres</div>
          )}
        </div>

        {/* Quick Stats */}
        <div className="mb-4 grid grid-cols-2 md:grid-cols-4 gap-2 border-b border-gray-200 pb-3 text-sm text-gray-700">
          {/* Land Type */}
          {property.landType && LAND_TYPES.includes(property.landType) && (
            <div className="flex items-center gap-1">
              <Leaf className="h-4 w-4 text-gray-500" />
              {property.landType}
            </div>
          )}

          {/* Irrigation Type */}
          {property.irrigationType && IRRIGATION_TYPES.includes(property.irrigationType) && (
            <div className="flex items-center gap-1">
              <Droplet className="h-4 w-4 text-gray-500" />
              {property.irrigationType}
            </div>
          )}

          {/* Listed By */}
          <div className="flex items-center gap-1">
            <User className="h-4 w-4 text-gray-500" />
            {property.listedBy}
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between text-xs text-gray-600 mt-2">
          <div className="flex items-center gap-1">
            <Calendar className="h-3 w-3" />
            {daysAgo === 0 ? "Today" : `${daysAgo} days ago`}
            {isAdmin && property.expiryDate && (
              <span className="ml-1">
                • Expiry: {new Date(property.expiryDate).toLocaleDateString("en-IN")}
              </span>
            )}
          </div>

          <div className="flex gap-2">
            <Button size="sm" variant="outline" onClick={handleContactClick}>
              <Phone className="mr-1 h-3 w-3" /> Contact
            </Button>

            <Link href={`/agricultural/${property.id}`}>
              <Button size="sm" onClick={(e) => e.stopPropagation()}>
                <Eye className="mr-1 h-3 w-3" /> View
              </Button>
            </Link>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default AgriculturalPropertyCard;
