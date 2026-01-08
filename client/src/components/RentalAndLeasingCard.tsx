import React from "react";
import { useLocation } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, Phone, Eye } from "lucide-react";
import { BaseProperty } from "@/types/BaseProperty";

interface RentalAndLeasingCardProps {
  property: BaseProperty;
}

const RentalAndLeasingCard: React.FC<RentalAndLeasingCardProps> = ({ property }) => {
  const [, setLocation] = useLocation();

  /* ---------------- NAVIGATION ---------------- */
  const handleView = () => {
    setLocation(`/${property.category}/${property.id}`);
  };

  /* ---------------- PRICE FORMAT ---------------- */
  const formatPrice = (price?: number) => {
    if (!price) return "N/A";
    if (price >= 1e7) return `₹${(price / 1e7).toFixed(2)} Cr`;
    if (price >= 1e5) return `₹${(price / 1e5).toFixed(2)} Lac`;
    return `₹${price.toLocaleString()}`;
  };

  const displayPrice =
    property.transactionType === "rent" || property.transactionType === "lease"
      ? `${formatPrice(property.rent)} / month`
      : formatPrice(property.price);

  return (
    <Card
      onClick={handleView}
      className="group cursor-pointer overflow-hidden rounded-xl bg-white border border-blue-200 shadow-md hover:shadow-2xl transition"
    >
      {/* ---------------- IMAGE ---------------- */}
      <div className="relative h-56 w-full">
        <img
          src={property.images?.[0] || property.thumbnailUrl || "/placeholder.jpg"}
          alt={property.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* TYPE + SUBTYPE */}
        <div className="absolute top-3 left-3 flex gap-2">
          {property.propertyType && (
            <Badge className="bg-blue-600 text-white text-xs">{property.propertyType}</Badge>
          )}
          {property.subType && (
            <Badge className="bg-white/90 text-gray-800 text-xs">{property.subType}</Badge>
          )}
        </div>
      </div>

      {/* ---------------- CONTENT ---------------- */}
      <CardContent className="p-5 space-y-4">
        {/* CITY */}
        <div className="flex items-center text-sm text-gray-600">
          <MapPin className="h-4 w-4 mr-1 text-gray-500" />
          {property.city || property.location || "Location not specified"}
        </div>

        {/* PRICE / RENT */}
        <div className="text-2xl font-bold text-black">{displayPrice}</div>

        {/* ACTIONS */}
        <div className="flex gap-2 pt-2">
          <Button
            size="sm"
            variant="default"
            onClick={handleView} // Contact button also navigates to details
            className="flex-1 bg-blue-900 text-white hover:bg-blue-800"
          >
            <Phone className="h-4 w-4 mr-1" /> Contact
          </Button>

          <Button
            size="sm"
            className="flex-1"
            onClick={handleView}
          >
            <Eye className="h-4 w-4 mr-1" /> View
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default RentalAndLeasingCard;
