// pages/ResidentialPropertyDetails.tsx
import React, { useState, useEffect } from "react";
import { useRoute, useLocation } from "wouter";
import {
  ChevronLeft,
  Phone,
  Mail,
  Edit,
  Trash2,
  Check,
  Star,
  DollarSign,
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
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { toast } from "sonner";

const ResidentialPropertyDetails = () => {
  const [match, params] = useRoute("/residential/:id");
  const [, setLocation] = useLocation();
  const { properties, deleteProperty, isAdmin } = useProperty();

  const [property, setProperty] = useState<BaseProperty | undefined>(undefined);
  const [loading, setLoading] = useState(true);

  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [showShareDialog, setShowShareDialog] = useState(false);

  useEffect(() => {
    if (!properties) return;
    const propertyId = params?.id;
    const found = properties.find((p) => p.id.toString() === propertyId);
    setProperty(found);
    setLoading(false);
  }, [params?.id, properties]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-blue-50 text-blue-900">
        <p className="text-lg font-semibold">Loading property details...</p>
      </div>
    );
  }

  if (!property) {
    return (
      <div className="min-h-screen bg-blue-50 flex items-center justify-center">
        <Card className="max-w-md w-full mx-4 text-center bg-white border border-blue-200 shadow-lg">
          <CardContent className="pt-6">
            <h2 className="text-2xl font-bold text-blue-900 mb-4">Property Not Found</h2>
            <p className="text-blue-700 mb-6">
              The property you're looking for doesn't exist.
            </p>
            <Button
              onClick={() => setLocation("/residential")}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              <ChevronLeft className="h-4 w-4 mr-2" /> Back to Listings
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  // ================= Helper Functions =================
  const formatPrice = (price?: number) => {
    if (!price) return "-";
    if (price >= 1e7) return `₹${(price / 1e7).toFixed(2)} Cr`;
    if (price >= 1e5) return `₹${(price / 1e5).toFixed(2)} Lac`;
    return `₹${price.toLocaleString()}`;
  };

  const getTransactionLabel = () => {
    if (property.transactionType === "buy") return "For Sale";
    if (property.transactionType === "lease") return "For Lease";
    return "Investment Opportunity";
  };

  const displayPrice =
    property.transactionType === "lease"
      ? `${formatPrice(property.rent)}/month`
      : formatPrice(property.price);

  const postedDate = property.postedDate ? new Date(property.postedDate) : new Date();

  const handleDelete = () => {
    if (!property.id) return;
    deleteProperty(property.id);
    toast.success("Property deleted successfully");
    setLocation("/residential");
  };

  const handleShare = (platform: string) => {
    if (!property) return;
    const url = window.location.href;
    const transactionLabel =
      property.transactionType === "buy"
        ? "For Sale"
        : property.transactionType === "lease"
          ? "For Lease"
          : "Investment Opportunity";

    const text = `${property.title} (${transactionLabel})\n` +
      `Property Type: ${property.propertyType ?? "Residential Property"}\n` +
      `Category: Residential\n` +
      `Status: ${property.readinessStatus ?? "-"}\n` +
      `Listed By: ${property.listedBy ?? "-"}\n` +
      `Location: ${property.location}\n` +
      `Area: ${property.area?.toLocaleString() ?? "-"} sq.ft\n` +
      `Price: ${displayPrice}\n\n${url}`;

    switch (platform) {
      case "whatsapp":
        window.open(`https://wa.me/?text=${encodeURIComponent(text)}`);
        break;
      case "facebook":
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`);
        break;
      case "instagram":
        window.open("https://www.instagram.com/yourusername/", "_blank");
        break;
      case "copy":
        navigator.clipboard.writeText(text).then(() => toast.success("Property details copied!"));
        break;
    }
    setShowShareDialog(false);
  };

  // ================= Render =================
  return (
    <div className="min-h-screen bg-blue-50 text-blue-900">
      {/* HEADER */}
      <header className="bg-white border-b border-blue-200 sticky top-0 z-50 shadow-md h-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between">
          <Button
            variant="ghost"
            onClick={() => setLocation("/residential")}
            className="text-blue-900 font-medium h-12 px-4 flex items-center justify-center hover:bg-blue-50 transition-colors"
          >
            <ChevronLeft className="h-5 w-5 mr-2" /> Back
          </Button>

          {isAdmin && (
            <div className="flex items-center gap-3">
              <Button
                size="sm"
                variant="ghost"
                className="text-blue-900 h-12 px-4 flex items-center justify-center border border-blue-300 rounded hover:bg-blue-50 transition-colors"
                onClick={() => setLocation(`/admin?edit=${property.id}`)}
              >
                <Edit className="h-5 w-5 mr-2" /> Edit
              </Button>
              <Button
                size="sm"
                variant="ghost"
                className="text-red-600 h-12 px-4 flex items-center justify-center border border-red-400 rounded hover:bg-red-50 transition-colors"
                onClick={() => setShowDeleteDialog(true)}
              >
                <Trash2 className="h-5 w-5 mr-2" /> Delete
              </Button>
            </div>
          )}
        </div>
      </header>

      {/* MAIN CONTENT */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* LEFT COLUMN */}
          <div className="lg:col-span-2 space-y-6">
            {/* Image Gallery */}
            <Card className="overflow-hidden border border-blue-200 shadow-md bg-white">
              <div className="relative h-96">
                <img
                  src={property.images?.[currentImageIndex] ?? "/placeholder.jpg"}
                  alt={property.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/20" />
                <Badge className="absolute top-4 left-4 bg-blue-500 text-white font-semibold text-sm">
                  {getTransactionLabel()}
                </Badge>
                {property.images?.length && property.images.length > 1 && (
                  <div className="absolute bottom-4 right-4 bg-blue-100 text-blue-900 px-3 py-1 rounded-full text-sm font-medium">
                    {currentImageIndex + 1} / {property.images.length}
                  </div>
                )}
              </div>
              {/* Thumbnails */}
              {property.images?.length && property.images.length > 1 && (
                <div className="flex gap-2 p-4 overflow-x-auto bg-blue-50">
                  {property.images.map((img: string, i: number) => (
                    <button
                      key={i}
                      onClick={() => setCurrentImageIndex(i)}
                      className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${currentImageIndex === i
                          ? "border-blue-500 shadow-md scale-105"
                          : "border-blue-200 hover:border-blue-400 opacity-80 hover:opacity-100"
                        }`}
                    >
                      <img src={img} alt={`View ${i + 1}`} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </Card>

            {/* Property Overview + Description + Features + Advantages */}
            <Card className="border border-blue-200 shadow-md bg-white">
              <CardHeader className="bg-blue-100 p-4 flex justify-between items-start">
                <div>
                  <CardTitle className="text-2xl mb-2 text-blue-900">{property.title}</CardTitle>
                  <div className="flex items-center text-blue-700">
                    <MapPin className="h-4 w-4 mr-2" />
                    <span>{property.location}</span>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                {/* Quick Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {/* Status */}
                  <div className="text-center p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <Shield className="h-6 w-6 text-blue-700 mx-auto mb-2" />
                    <div className="text-sm text-blue-700">Status</div>
                    <div className="font-semibold text-blue-900">{property.readinessStatus || "-"}</div>
                  </div>

                  {/* Listed By */}
                  <div className="text-center p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <User className="h-6 w-6 text-blue-700 mx-auto mb-2" />
                    <div className="text-sm text-blue-700">Listed By</div>
                    <div className="font-semibold text-blue-900">{property.listedBy}</div>
                  </div>

                  {/* Posted */}
                  <div className="text-center p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <Calendar className="h-6 w-6 text-blue-700 mx-auto mb-2" />
                    <div className="text-sm text-blue-700">Posted</div>
                    <div className="font-semibold text-blue-900">
                      {postedDate.toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </div>
                  </div>

                  {/* Area */}
                  <div className="text-center p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <Building2 className="h-6 w-6 text-blue-700 mx-auto mb-2" />
                    <div className="text-sm text-blue-700">Area</div>
                    <div className="font-semibold text-blue-900">{property.area?.toLocaleString() ?? "-"}</div>
                  </div>
                </div>

                {/* Description */}
                {property.description && (
                  <div>
                    <h3 className="text-lg font-semibold text-blue-900 mb-2">Description</h3>
                    <p className="text-blue-700 leading-relaxed">{property.description}</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* RIGHT COLUMN */}
          <div className="lg:col-span-1 space-y-6 sticky top-24">
            {/* Contact Card */}
            <Card className="border border-blue-200 shadow-md bg-white">
              <CardHeader className="bg-blue-100 p-4">
                <CardTitle className="text-lg text-blue-900">Contact Details</CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <div>
                  <div className="text-sm text-blue-700 mb-1">Contact Person</div>
                  <div className="font-semibold text-blue-900">{property.contact?.name ?? "-"}</div>
                </div>
                <Button
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                  onClick={() =>
                    property.contact?.phone && (window.location.href = `tel:${property.contact.phone}`)
                  }
                >
                  <Phone className="h-4 w-4 mr-2" /> {property.contact?.phone ?? "-"}
                </Button>
                <Button
                  variant="outline"
                  className="w-full border-blue-300 hover:bg-blue-100 text-blue-900"
                  onClick={() =>
                    property.contact?.email && (window.location.href = `mailto:${property.contact.email}`)
                  }
                >
                  <Mail className="h-4 w-4 mr-2" /> Send Email
                </Button>
              </CardContent>
            </Card>

            {/* Share Card */}
            <Card className="border border-blue-200 shadow-md bg-white">
              <CardHeader className="bg-blue-100 p-4">
                <CardTitle className="text-lg text-blue-900">Share Property</CardTitle>
              </CardHeader>
              <CardContent className="p-6 grid grid-cols-2 gap-3">
                {[
                  { name: "WhatsApp", icon: MessageCircle, action: "whatsapp" },
                  { name: "Facebook", icon: Facebook, action: "facebook" },
                  { name: "Instagram", icon: Instagram, action: "instagram" },
                  { name: "Copy Link", icon: Copy, action: "copy" },
                ].map((s, idx) => (
                  <Button
                    key={idx}
                    variant="outline"
                    className="border-blue-300 hover:bg-blue-100 flex-col h-20 text-blue-900"
                    onClick={() => handleShare(s.action)}
                  >
                    <s.icon className="h-6 w-6 mb-2" /> {s.name}
                  </Button>
                ))}
              </CardContent>
            </Card>

            {/* Property ID Card */}
            <Card className="border border-blue-200 bg-white">
              <CardContent className="p-4 text-xs text-blue-900 text-center">
                Property ID:{" "}
                <span className="font-mono font-semibold text-blue-900">
                  RH{property.id.toString().padStart(6, "0")}
                </span>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* DELETE DIALOG */}
      <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <DialogContent className="bg-white text-blue-900">
          <DialogHeader>
            <DialogTitle>Delete Property</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this property? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setShowDeleteDialog(false)}>Cancel</Button>
            <Button variant="destructive" onClick={handleDelete}>Delete</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default ResidentialPropertyDetails;
