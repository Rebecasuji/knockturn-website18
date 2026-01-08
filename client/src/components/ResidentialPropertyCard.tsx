import React from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  MapPin,
  Maximize2,
  Calendar,
  User,
  Bookmark,
  Eye,
  Phone,
} from "lucide-react";
import { useProperty } from "@/context/PropertyContext";
import { BaseProperty } from "@/types/BaseProperty";

interface ResidentialPropertyCardProps {
  property: BaseProperty;
}

const ResidentialPropertyCard: React.FC<ResidentialPropertyCardProps> = ({
  property,
}) => {
  const { savedProperties, toggleSaveProperty, isAdmin } = useProperty();
  const [, setLocation] = useLocation();

  const isSaved = savedProperties.includes(property.id);

  /* ---------------- SAVE ---------------- */
  const handleSave = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleSaveProperty(property.id);
  };

  /* ---------------- VIEW ---------------- */
  const handleView = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setLocation(`/residential/${property.id}`);
  };

  /* ---------------- CONTACT ---------------- */
  const handleContactClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (property.contact?.phone) {
      window.location.href = `tel:${property.contact.phone}`;
    }
  };

  /* ---------------- PRICE FORMAT ---------------- */
  const formatPrice = (price?: number) => {
    if (!price) return "-";
    if (price >= 1e7) return `₹${(price / 1e7).toFixed(2)} Cr`;
    if (price >= 1e5) return `₹${(price / 1e5).toFixed(2)} Lac`;
    return `₹${price.toLocaleString()}`;
  };

  const displayPrice =
    property.transactionType === "lease" || property.transactionType === "rent"
      ? `${formatPrice(property.rent)}/month`
      : formatPrice(property.price);

  const transactionLabel =
    property.transactionType === "buy"
      ? "For Sale"
      : property.transactionType === "lease" || property.transactionType === "rent"
      ? "For Rent"
      : "Investment";

  const daysAgo = property.postedDate
    ? Math.floor(
        (new Date().setHours(0, 0, 0, 0) - new Date(property.postedDate).setHours(0, 0, 0, 0)) /
          (1000 * 60 * 60 * 24)
      )
    : 0;

  // Expiry Date calculation (admin only)
  let daysToExpiry: number | null = null;
  if (property.expiryDate && isAdmin) {
    const expiry = new Date(property.expiryDate);
    if (!isNaN(expiry.getTime())) {
      daysToExpiry = Math.ceil((expiry.getTime() - Date.now()) / (1000 * 60 * 60 * 24));
    }
  }

  return (
    <Card
      className="w-full bg-white shadow-lg rounded-xl overflow-hidden transition-all hover:shadow-2xl cursor-pointer"
      onClick={handleView}
    >
      {/* ---------------- IMAGE ---------------- */}
      <div className="relative h-72 w-full">
        <img
          src={property.images?.[0] || "/placeholder.jpg"}
          alt={property.title}
          className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
        />

        {/* Tags */}
        <div className="absolute top-3 left-3 flex gap-2 flex-col">
          {isAdmin && daysToExpiry !== null && daysToExpiry <= 7 ? (
            <Badge className="bg-red-600 text-white text-xs">
              Expiring in {daysToExpiry} {daysToExpiry === 1 ? "day" : "days"}
            </Badge>
          ) : (
            <Badge className="bg-blue-600 text-white text-xs">{transactionLabel}</Badge>
          )}

          {property.readinessStatus && (
            <Badge className="bg-white/90 text-gray-800 text-xs">
              {property.readinessStatus}
            </Badge>
          )}
        </div>

        {/* Save */}
        <Button
          size="icon"
          variant="ghost"
          className="absolute top-3 right-3 bg-white/90"
          onClick={handleSave}
        >
          <Bookmark className={`h-4 w-4 ${isSaved ? "fill-current text-blue-600" : ""}`} />
        </Button>
      </div>

      {/* ---------------- CONTENT ---------------- */}
      <CardContent className="p-6">
        <h3 className="text-lg font-semibold text-black line-clamp-2 mb-2">{property.title}</h3>

        <div className="flex items-center text-sm text-gray-600 mb-3">
          <MapPin className="h-4 w-4 mr-1 text-gray-500" />
          {property.location}
        </div>

        <div className="mb-4">
          <div className="text-2xl font-bold text-black">{displayPrice}</div>
          {property.area && (
            <div className="text-sm text-gray-500 mt-1">{property.area.toLocaleString()} sq.ft</div>
          )}
        </div>

        {/* ---------------- DETAILS ---------------- */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 border-t border-b border-gray-200 py-3 mb-4 text-sm text-gray-700">
          {property.propertyType && (
            <div className="flex items-center gap-1">
              <Maximize2 className="h-4 w-4 text-gray-500" />
              {property.propertyType}
            </div>
          )}
          {property.bedrooms !== undefined && (
            <div className="flex items-center gap-1">🛏 {property.bedrooms === 0 ? "1RK" : property.bedrooms}</div>
          )}
          {property.bathrooms !== undefined && (
            <div className="flex items-center gap-1">🛁 {property.bathrooms}</div>
          )}
          {property.furnishing && <div className="flex items-center gap-1">{property.furnishing}</div>}
          {property.listedBy && (
            <div className="flex items-center gap-1">
              <User className="h-4 w-4 text-gray-500" />
              {property.listedBy}
            </div>
          )}
        </div>

        {/* ---------------- ACTIONS ---------------- */}
        <div className="flex items-center justify-between text-xs text-gray-600">
          <div className="flex items-center gap-1">
            <Calendar className="h-3 w-3" />
            {daysAgo === 0 ? "Today" : `${daysAgo} days ago`}
            {isAdmin && property.expiryDate && (
              <span className="ml-1">• Expiry: {new Date(property.expiryDate).toLocaleDateString("en-IN")}</span>
            )}
          </div>

          <div className="flex gap-2">
            <Button
              size="sm"
              variant="outline"
              onClick={handleContactClick}
              disabled={!property.contact?.phone}
            >
              <Phone className="h-3 w-3 mr-1" />
              Contact
            </Button>

            <Button size="sm" onClick={handleView}>
              <Eye className="h-3 w-3 mr-1" />
              View
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ResidentialPropertyCard;
