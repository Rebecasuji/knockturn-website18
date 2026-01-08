import React, { useState } from "react";
import { useRoute, useLocation } from "wouter";
import {
  ChevronLeft,
  Phone,
  Mail,
  Edit,
  Trash2,
  Building2,
  MapPin,
  Shield,
  Calendar,
  User,
  Facebook,
  Instagram,
  Copy,
  MessageCircle,
} from "lucide-react";

import { useProperty } from "@/context/PropertyContext";
import { BaseProperty } from "@/types/BaseProperty";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { toast } from "sonner";

const PropertyDetailsPage = () => {
  const [, params] = useRoute("/commercial/:id");
  const [, setLocation] = useLocation();
  const { properties, deleteProperty, isAdmin } = useProperty();

  const propertyId = params?.id;

  const property: BaseProperty | undefined = properties.find(
    (p) => p.id?.toString() === propertyId
  );

  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  if (!properties.length) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-blue-50 text-black">
        Loading property details...
      </div>
    );
  }

  if (!property) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-blue-50">
        <Card className="max-w-md w-full bg-white border border-blue-200 shadow-lg">
          <CardContent className="p-6 text-center">
            <h2 className="text-2xl font-bold text-black mb-4">
              Property Not Found
            </h2>
            <Button
              onClick={() => setLocation("/commercial")}
              className="bg-blue-600 text-white"
            >
              <ChevronLeft className="h-4 w-4 mr-2" />
              Back to Listings
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  /* ---------------- HELPERS ---------------- */
  const formatPrice = (price?: number) => {
    if (!price) return "-";
    if (price >= 1e7) return `₹${(price / 1e7).toFixed(2)} Cr`;
    if (price >= 1e5) return `₹${(price / 1e5).toFixed(2)} Lac`;
    return `₹${price.toLocaleString()}`;
  };

  const transactionLabel =
    property.transactionType === "lease"
      ? "For Lease"
      : property.transactionType === "buy"
        ? "For Sale"
        : "Investment";

  const displayPrice =
    property.transactionType === "lease"
      ? property.rent
        ? `₹${property.rent.toLocaleString()}/month`
        : "-"
      : property.price
        ? `₹${property.price.toLocaleString()}`
        : "-";

  const handleDelete = () => {
    if (!propertyId) return;
    deleteProperty(propertyId); // ⚠ must also delete in DB from admin panel
    toast.success("Property deleted");
    setLocation("/commercial");
  };

  const handleShare = async (type: string) => {
    const url = window.location.href;

    const text =
      `${property.title} (${transactionLabel})\n` +
      `Location: ${property.location}\n` +
      `Area: ${property.area ?? "-"} sq.ft\n` +
      `Price: ${displayPrice}\n\n${url}`;

    if (type === "whatsapp") {
      window.open(`https://wa.me/?text=${encodeURIComponent(text)}`);
    } else if (type === "facebook") {
      window.open(
        `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
          url
        )}`
      );
    } else {
      await navigator.clipboard.writeText(text);
      toast.success("Copied to clipboard");
    }
  };

  const postedDate = property.postedDate
    ? new Date(property.postedDate)
    : new Date();

  return (
    <div className="min-h-screen bg-blue-50 text-black">
      {/* HEADER */}
      <header className="bg-white border-b border-blue-200 sticky top-0 z-50 h-20">
        <div className="max-w-7xl mx-auto px-4 h-full flex justify-between items-center">
          <Button
            variant="ghost"
            onClick={() => setLocation("/commercial")}
            className="text-black"
          >
            <ChevronLeft className="h-5 w-5 mr-2" />
            Back
          </Button>

          {isAdmin && (
            <div className="flex gap-3">
              <Button
                variant="ghost"
                onClick={() => setLocation(`/admin?edit=${property.id}`)}
              >
                <Edit className="h-4 w-4 mr-2" />
                Edit
              </Button>
              <Button
                variant="ghost"
                className="text-red-600"
                onClick={() => setShowDeleteDialog(true)}
              >
                <Trash2 className="h-4 w-4 mr-2" />
                Delete
              </Button>
            </div>
          )}
        </div>
      </header>

      {/* BODY */}
      <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* LEFT */}
        <div className="lg:col-span-2 space-y-6">
          {/* IMAGE + GALLERY */}
          <Card className="bg-white border border-blue-200">
            <div className="relative h-96">
              <img
                src={property.images?.[currentImageIndex] ?? "/placeholder.jpg"}
                className="w-full h-full object-cover"
              />
              <Badge className="absolute top-4 left-4 bg-blue-600 text-white">
                {transactionLabel}
              </Badge>
            </div>

            {property.images && property.images.length > 1 && (
              <div className="p-4 grid grid-cols-4 sm:grid-cols-6 gap-3 border-t border-blue-200">
                {property.images.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`h-20 border rounded overflow-hidden ${currentImageIndex === index
                      ? "border-blue-600 ring-2 ring-blue-400"
                      : "border-blue-200"
                      }`}
                  >
                    <img src={img} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </Card>

          {/* DETAILS */}
          <Card className="bg-white border border-blue-200">
            <CardHeader className="bg-blue-100">
              <CardTitle className="text-2xl text-black">{property.title}</CardTitle>
              <div className="flex items-center text-black">
                <MapPin className="h-4 w-4 mr-2" />
                {property.location}
              </div>
            </CardHeader>

            <CardContent className="p-6 space-y-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Stat icon={Building2} label="Area" value={`${property.area ?? "-"} sq.ft`} />
                <Stat icon={Shield} label="Status" value={property.readinessStatus} />
                <Stat icon={User} label="Listed By" value={property.listedBy} />
                <Stat
                  icon={Calendar}
                  label="Posted"
                  value={postedDate.toLocaleDateString("en-IN")}
                />
              </div>

              {property.description && (
                <p className="text-black">{property.description}</p>
              )}
            </CardContent>
          </Card>
        </div>

        {/* RIGHT COLUMN */}
        <div className="lg:col-span-1 space-y-6">
          {/* CONTACT CARD */}
          <Card className="bg-white border border-blue-200">
            <CardHeader className="bg-blue-100">
              <CardTitle className="text-black">Contact</CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              {/* Contact Name */}
              <div className="text-xl font-bold text-black text-center">
                {property.contact?.name ?? "-"}
              </div>

              {/* Call Button */}
              <Button
                className="w-full bg-blue-600 text-white"
                onClick={() =>
                  property.contact?.phone &&
                  (window.location.href = `tel:${property.contact.phone}`)
                }
              >
                <Phone className="h-4 w-4 mr-2" />
                {property.contact?.phone ?? "Call"}
              </Button>

              {/* Email Button */}
              <Button
                variant="outline"
                className="w-full text-black border-blue-300 hover:text-black"
                onClick={() =>
                  property.contact?.email &&
                  (window.location.href = `mailto:${property.contact.email}`)
                }
              >
                <Mail className="h-4 w-4 mr-2 text-black" />
                {property.contact?.email ?? "Email"}
              </Button>
            </CardContent>
          </Card>

          {/* SHARE CARD */}
          <Card className="bg-white border border-blue-200">
            <CardHeader className="bg-blue-100">
              <CardTitle className="text-black">Share this property</CardTitle>
            </CardHeader>
            <CardContent className="p-6 grid grid-cols-2 gap-3">
              <Button
                variant="outline"
                className="text-black hover:text-black"
                onClick={() => handleShare("whatsapp")}
              >
                <MessageCircle className="h-4 w-4 mr-2 text-black" />
                WhatsApp
              </Button>
              <Button
                variant="outline"
                className="text-black hover:text-black"
                onClick={() => handleShare("facebook")}
              >
                <Facebook className="h-4 w-4 mr-2 text-black" />
                Facebook
              </Button>
              <Button
                variant="outline"
                className="text-black hover:text-black"
                onClick={() => handleShare("instagram")}
              >
                <Instagram className="h-4 w-4 mr-2 text-black" />
                Instagram
              </Button>
              <Button
                variant="outline"
                className="text-black hover:text-black"
                onClick={() => handleShare("copy")}
              >
                <Copy className="h-4 w-4 mr-2 text-black" />
                Copy
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* DELETE */}
      <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Property</DialogTitle>
            <DialogDescription>This action cannot be undone.</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDeleteDialog(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleDelete}>
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

const Stat = ({
  icon: Icon,
  label,
  value,
}: {
  icon: any;
  label: string;
  value?: string;
}) => (
  <div className="text-center p-4 bg-blue-50 border border-blue-200 rounded">
    <Icon className="h-6 w-6 mx-auto mb-2 text-blue-700" />
    <div className="text-sm text-black">{label}</div>
    <div className="font-semibold text-black">{value ?? "-"}</div>
  </div>
);

export default PropertyDetailsPage;
