import React, { useState } from "react";
import { useRoute, useLocation } from "wouter";
import {
  ChevronLeft,
  Phone,
  Mail,
  Edit,
  Trash2,
  Check,
  Star,
  MapPin,
  Calendar,
  Facebook,
  Instagram,
  Copy,
  MessageCircle,
  User,
} from "lucide-react";

import { useProperty } from "@/context/PropertyContext";
import { BaseProperty, LISTED_BY_LABELS } from "@/types/BaseProperty";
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

const IndustrialPropertyDetails = () => {
  const [, params] = useRoute("/industrial/:id");
  const [, setLocation] = useLocation();
  const { properties, deleteProperty, isAdmin } = useProperty();

  const propertyId = params?.id;
  const property: BaseProperty | undefined = properties.find(
    (p) => p.id.toString() === propertyId
  );

  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  if (!property) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <Card className="max-w-md w-full mx-4 text-center bg-white border border-gray-300 shadow-lg">
          <CardContent className="pt-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Property Not Found</h2>
            <p className="text-gray-700 mb-6">The property you're looking for doesn't exist.</p>
            <Button
              onClick={() => setLocation("/industrial")}
              className="bg-green-700 hover:bg-green-800 text-white"
            >
              <ChevronLeft className="h-4 w-4 mr-2" /> Back to Listings
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const formatPrice = (price?: number) => {
    if (!price) return "-";
    if (price >= 1e7) return `₹${(price / 1e7).toFixed(2)} Cr`;
    if (price >= 1e5) return `₹${(price / 1e5).toFixed(2)} Lac`;
    return `₹${price.toLocaleString()}`;
  };

  const displayPrice = property.rent ? `${formatPrice(property.rent)}/month` : "-";
  const postedDate = property.postedDate ? new Date(property.postedDate) : new Date();

  const handleDelete = () => {
    if (!propertyId) return;
    deleteProperty(parseInt(propertyId));
    toast.success("Property deleted successfully");
    setLocation("/industrial");
  };

  const handleShare = (platform: string) => {
    const url = window.location.href;
    const transactionLabel = property.transactionType ?? "For Rent";

    const text = `${property.title} (${transactionLabel})
Property Type: ${property.propertyType ?? "Industrial"}
Category: Industrial
Listed By: ${property.listedBy ? LISTED_BY_LABELS[property.listedBy] : "-"}
Location: ${property.location}
Area: ${property.area?.toLocaleString() ?? "-"} sq.ft
Price: ${displayPrice}

${url}`;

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
  };

  return (
    <div className="min-h-screen bg-gray-100 text-gray-900">
      {/* HEADER */}
      <header className="bg-white border-b border-gray-300 sticky top-0 z-50 shadow-md h-20">
        <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
          <Button
            variant="ghost"
            onClick={() => setLocation("/industrial")}
            className="text-gray-900 h-12 px-4 hover:bg-gray-100"
          >
            <ChevronLeft className="h-5 w-5 mr-2" /> Back
          </Button>

          {isAdmin && (
            <div className="flex gap-3">
              <Button
                variant="ghost"
                className="border border-gray-300 text-gray-700 hover:bg-gray-50"
                onClick={() => setLocation(`/admin?edit=${property.id}`)}
              >
                <Edit className="h-4 w-4 mr-2" /> Edit
              </Button>
              <Button
                variant="ghost"
                className="border border-red-400 text-red-600 hover:bg-red-50"
                onClick={() => setShowDeleteDialog(true)}
              >
                <Trash2 className="h-4 w-4 mr-2" /> Delete
              </Button>
            </div>
          )}
        </div>
      </header>

      {/* MAIN GRID */}
      <div className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* LEFT COLUMN */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          {/* IMAGES */}
          <Card className="border border-gray-300 shadow-md bg-white overflow-hidden rounded-md">
            <div className="relative h-96">
              <img
                src={property.images?.[currentImageIndex] ?? "/placeholder.jpg"}
                alt={property.title}
                className="w-full h-full object-cover rounded-md border border-gray-200 shadow-sm"
              />
              <Badge className="absolute top-4 left-4 bg-green-700 text-white font-medium">
                {property.transactionType ?? "For Rent"}
              </Badge>

              {property.images && property.images.length > 1 && (
                <div className="absolute bottom-4 right-4 bg-green-100 text-green-900 px-3 py-1 rounded-full text-sm font-medium">
                  {currentImageIndex + 1} / {property.images.length}
                </div>
              )}
            </div>

            {/* THUMBNAILS */}
            {property.images && property.images.length > 0 && (
              <div className="flex gap-2 p-4 overflow-x-auto bg-green-50">
                {property.images.map((img: string, i: number) => (
                  <button
                    key={i}
                    onClick={() => setCurrentImageIndex(i)}
                    className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${
                      currentImageIndex === i
                        ? "border-green-700 shadow-md scale-105"
                        : "border-gray-300 hover:border-green-500 opacity-80 hover:opacity-100"
                    }`}
                  >
                    <img src={img} alt={`View ${i + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </Card>

          {/* OVERVIEW */}
          <Card className="border border-gray-300 bg-white shadow-md rounded-md">
            <CardHeader className="bg-green-100 p-4 rounded-t-md">
              <div className="flex justify-between">
                <div>
                  <CardTitle className="text-2xl font-bold text-green-900">{property.title}</CardTitle>
                  <div className="flex items-center text-green-800 mt-1">
                    <MapPin className="h-4 w-4 mr-2" /> {property.location}
                  </div>
                </div>
              </div>
            </CardHeader>

            <CardContent className="p-6">
              {/* QUICK STATS */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <Stat icon={Check} label="Transaction" value={property.transactionType ?? "-"} />
                <Stat icon={Star} label="Category" value="Industrial" />
                <Stat icon={User} label="Listed By" value={property.listedBy ? LISTED_BY_LABELS[property.listedBy] : "-"} />
                <Stat icon={Calendar} label="Posted" value={postedDate.toLocaleDateString("en-IN")} />
              </div>

              {/* DESCRIPTION */}
              {property.description && (
                <>
                  <h3 className="font-semibold mb-2 text-gray-800">Description</h3>
                  <p className="text-gray-700">{property.description}</p>
                </>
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
              <div className="text-xl font-bold text-black text-center">{property.contact?.name ?? "-"}</div>

              <Button
                className="w-full bg-blue-600 text-white"
                onClick={() =>
                  property.contact?.phone && (window.location.href = `tel:${property.contact.phone}`)
                }
              >
                <Phone className="h-4 w-4 mr-2" /> {property.contact?.phone ?? "Call"}
              </Button>

              <Button
                variant="outline"
                className="w-full text-black border-blue-300 hover:text-black"
                onClick={() =>
                  property.contact?.email && (window.location.href = `mailto:${property.contact.email}`)
                }
              >
                <Mail className="h-4 w-4 mr-2 text-black" /> {property.contact?.email ?? "Email"}
              </Button>
            </CardContent>
          </Card>

          {/* SHARE CARD */}
          <Card className="bg-white border border-blue-200">
            <CardHeader className="bg-blue-100">
              <CardTitle className="text-black">Share this property</CardTitle>
            </CardHeader>
            <CardContent className="p-6 grid grid-cols-2 gap-3">
              <Button variant="outline" className="text-black hover:text-black" onClick={() => handleShare("whatsapp")}>
                <MessageCircle className="h-4 w-4 mr-2 text-black" /> WhatsApp
              </Button>
              <Button variant="outline" className="text-black hover:text-black" onClick={() => handleShare("facebook")}>
                <Facebook className="h-4 w-4 mr-2 text-black" /> Facebook
              </Button>
              <Button variant="outline" className="text-black hover:text-black" onClick={() => handleShare("instagram")}>
                <Instagram className="h-4 w-4 mr-2 text-black" /> Instagram
              </Button>
              <Button variant="outline" className="text-black hover:text-black" onClick={() => handleShare("copy")}>
                <Copy className="h-4 w-4 mr-2 text-black" /> Copy
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* DELETE DIALOG */}
      <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Property</DialogTitle>
            <DialogDescription>This action cannot be undone.</DialogDescription>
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

export default IndustrialPropertyDetails;

// Helper Component for Stats
const Stat = ({ icon: Icon, label, value }: { icon: any; label: string; value?: string }) => (
  <div className="text-center p-3 bg-gray-50 rounded border border-gray-200 shadow-sm">
    <Icon className="h-5 w-5 mx-auto mb-1 text-green-700" />
    <div className="text-xs text-gray-600">{label}</div>
    <div className="font-semibold text-gray-800">{value ?? "-"}</div>
  </div>
);
