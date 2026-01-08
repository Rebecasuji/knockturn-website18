import React from "react";
import { useLocation } from "wouter";
import {
  MapPin,
  Maximize2,
  Calendar,
  User,
  Bookmark,
  Eye,
  Phone,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { useProperty } from "@/context/PropertyContext";
import { BaseProperty } from "@/types/BaseProperty";
import { toast } from "sonner";

interface Props {
  property: BaseProperty;
}

const formatRent = (rent?: number) => {
  if (!rent) return "-";
  if (rent >= 1e7) return `₹${(rent / 1e7).toFixed(2)} Cr`;
  if (rent >= 1e5) return `₹${(rent / 1e5).toFixed(2)} Lac`;
  return `₹${rent.toLocaleString()}`;
};

const IndustrialPropertyCard: React.FC<Props> = ({ property }) => {
  const [, setLocation] = useLocation();
  const { savedProperties, toggleSaveProperty, isAdmin } = useProperty();
  const isSaved = savedProperties.includes(property.id);

  /* ---------------- HANDLERS ---------------- */

  const goToDetails = () => {
    setLocation(`/industrial/${property.id}`);
  };

  const handleSave = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleSaveProperty(property.id);
    toast.success(
      isSaved ? "Property removed from saved" : "Property saved successfully"
    );
  };

  const handleView = (e: React.MouseEvent) => {
    e.stopPropagation();
    goToDetails();
  };

  /* ---------------- HELPERS ---------------- */

  const daysAgo = property.postedDate
    ? Math.floor(
        (Date.now() - new Date(property.postedDate).getTime()) /
          (1000 * 60 * 60 * 24)
      )
    : 0;

  let daysToExpiry: number | null = null;
  if (property.expiryDate && isAdmin) {
    const expiry = new Date(property.expiryDate);
    if (!isNaN(expiry.getTime())) {
      daysToExpiry = Math.ceil(
        (expiry.getTime() - Date.now()) / (1000 * 60 * 60 * 24)
      );
    }
  }

  const thumbnail =
    property.thumbnailUrl || property.images?.[0] || "/placeholder.jpg";

  /* ---------------- UI ---------------- */

  return (
    <Card
      onClick={goToDetails}
      className="w-full cursor-pointer bg-white shadow-lg overflow-hidden rounded-xl transition-all hover:shadow-2xl"
    >
      {/* IMAGE */}
      <div className="relative h-72 w-full overflow-hidden rounded-t-xl bg-gray-100">
        <img
          src={thumbnail}
          alt={property.title}
          className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
        />

        {/* BADGES */}
        <div className="absolute top-3 left-3 flex flex-col gap-1">
          {isAdmin && daysToExpiry !== null && daysToExpiry <= 7 ? (
            <Badge className="bg-red-600 text-white text-xs">
              Expiring in {daysToExpiry}{" "}
              {daysToExpiry === 1 ? "day" : "days"}
            </Badge>
          ) : (
            <Badge className="bg-green-600 text-white text-xs">
              For Lease
            </Badge>
          )}

          {property.readinessStatus && (
            <Badge className="bg-gray-100 text-gray-800 text-xs">
              {property.readinessStatus}
            </Badge>
          )}
        </div>

        {/* SAVE */}
        <Button
          size="icon"
          variant="ghost"
          className="absolute top-3 right-3 bg-white/90"
          onClick={handleSave}
        >
          <Bookmark
            className={`h-4 w-4 ${
              isSaved ? "fill-current text-primary" : ""
            }`}
          />
        </Button>
      </div>

      {/* CONTENT */}
      <CardContent className="p-6">
        <h3 className="mb-2 text-lg font-semibold text-black line-clamp-2">
          {property.title}
        </h3>

        {/* LOCATION */}
        <div className="mb-3 flex items-center text-sm text-gray-600">
          <MapPin className="mr-1 h-4 w-4 text-gray-500" />
          {property.location}, {property.city}
        </div>

        {/* RENT */}
        <div className="mb-4">
          <div className="text-2xl font-bold text-black">
            {formatRent(property.rent)}/month
          </div>
          {property.area && (
            <div className="text-sm text-gray-500 mt-1">
              {property.area.toLocaleString()} sq.ft
            </div>
          )}
        </div>

        {/* STATS */}
        <div className="mb-4 grid grid-cols-2 md:grid-cols-4 gap-2 border-b border-gray-200 pb-3 text-sm text-gray-700">
          {property.propertyType && (
            <div className="flex items-center gap-1">
              <Maximize2 className="h-4 w-4 text-gray-500" />
              {property.propertyType}
            </div>
          )}
          {property.listedBy && (
            <div className="flex items-center gap-1">
              <User className="h-4 w-4 text-gray-500" />
              {property.listedBy}
            </div>
          )}
        </div>

        {/* FOOTER */}
        <div className="flex items-center justify-between text-xs text-gray-600 mt-2">
          <div className="flex items-center gap-1">
            <Calendar className="h-3 w-3" />
            {daysAgo === 0 ? "Today" : `${daysAgo} days ago`}
            {isAdmin && property.expiryDate && (
              <span className="ml-1">
                • Expiry:{" "}
                {new Date(property.expiryDate).toLocaleDateString("en-IN")}
              </span>
            )}
          </div>

          <div className="flex gap-2">
            {property.contact?.phone && (
              <a
                href={`tel:${property.contact.phone}`}
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1 border border-gray-300 px-2 py-1 rounded text-xs hover:bg-gray-100"
              >
                <Phone className="h-3 w-3" />
                Contact
              </a>
            )}

            <Button size="sm" onClick={handleView}>
              <Eye className="mr-1 h-3 w-3" />
              View
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default IndustrialPropertyCard;
