import React, { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { Building2, Save, X, Trash2, Plus } from "lucide-react";
import { toast } from "sonner";

import { useProperty } from "@/context/PropertyContext";
import { PropertyCategory, ListedByType } from "@/types/BaseProperty";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const CATEGORY_OPTIONS: PropertyCategory[] = [
  "residential",
  "commercial",
  "industrial",
  "agricultural",
];

const RENT_ONLY: PropertyCategory[] = ["industrial", "agricultural"];

const propertyTypesMap: Record<PropertyCategory, string[]> = {
  residential: ["Apartment", "Villa", "Individual House", "Gated Community"],
  commercial: ["Office", "Shop", "Warehouse", "Showroom"],
  industrial: ["Factory", "Warehouse", "Manufacturing Unit"],
  agricultural: ["Farm Land", "Plantation", "Orchard", "Crop Land"],
};

const STATUS_OPTIONS: Record<PropertyCategory, string[]> = {
  residential: ["Ready", "Under Construction", "Resale"],
  commercial: ["Ready", "Under Construction", "Pre-Lease"],
  industrial: ["Ready", "Under Construction", "Planned"],
  agricultural: ["Fallow", "Cultivated", "Under Preparation"],
};

const toBase64 = (file: File): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

const AdminPanel: React.FC = () => {
  const [, navigate] = useLocation();
  const { properties, isAdmin, refreshProperties } = useProperty();

  const params = new URLSearchParams(window.location.search);
  const editId = params.get("edit");
  const initialCategory = (params.get("category") as PropertyCategory) || "residential";

  const [category, setCategory] = useState<PropertyCategory>(initialCategory);

  const getRedirectPage = () => params.get("from") || `/${category}`;

  const [formData, setFormData] = useState({
    title: "",
    location: "",
    city: "",
    propertyType: "",
    readinessStatus: "",
    area: "",
    rent: "",
    description: "",
    listedBy: "developer" as ListedByType,
    published: true,
    transactionType: "buy",
    saleType: "new",
    landType: "",
    irrigationType: "",
    expiryDate: "",
    images: [] as string[],
    keyFeatures: [""] as string[],
    contactName: "",
    contactPhone: "",
    contactEmail: "",
  });

  const isExpiryNear = (date?: string) => {
    if (!date) return false;
    const diff = new Date(date).getTime() - Date.now();
    return diff / (1000 * 60 * 60 * 24) <= 7;
  };

  useEffect(() => {
    if (!isAdmin) {
      toast.error("Admin access required");
      navigate("/");
      return;
    }

    if (!editId) return;

    const property = properties.find((p) => String(p.id) === editId);
    if (!property) return;

    setCategory(property.category);

    setFormData({
      title: property.title ?? "",
      location: property.location ?? "",
      city: property.city ?? "",
      propertyType: property.propertyType ?? "",
      readinessStatus: property.readinessStatus ?? "",
      area: property.area?.toString() ?? "",
      rent: property.rent?.toString() || property.price?.toString() || "",
      description: property.description ?? "",
      listedBy: (property.listedBy as ListedByType) ?? "developer",
      published: property.published ?? true,
      transactionType: property.transactionType ?? "buy",
      saleType: property.saleType ?? "new",
      landType: property.landType ?? "",
      irrigationType: property.irrigationType ?? "",
      expiryDate: property.expiryDate ?? "",
      images: property.images ?? [],
      keyFeatures: property.keyFeatures?.length ? property.keyFeatures : [""],
      contactName: property.contact?.name ?? "",
      contactPhone: property.contact?.phone ?? "",
      contactEmail: property.contact?.email ?? "",
    });
  }, [editId, isAdmin, properties, navigate]);

  const handleChange = (key: string, value: string) =>
    setFormData((prev) => ({ ...prev, [key]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title || !formData.city || !formData.location || !formData.area) {
      toast.error("Fill required fields");
      return;
    }

    const payload = {
      title: formData.title,
      city: formData.city,
      location: formData.location,
      category,
      property_type: formData.propertyType,
      readiness_status: formData.readinessStatus,
      area: Number(formData.area),
      description: formData.description,
      images: formData.images,
      key_features: formData.keyFeatures.filter(Boolean),
      listed_by: formData.listedBy,
      published: formData.published,
      transaction_type: formData.transactionType,
      sale_type: formData.saleType,
      expiry_date: formData.expiryDate || null,
      contact: {
        name: formData.contactName,
        phone: formData.contactPhone,
        email: formData.contactEmail,
      },
      rent: RENT_ONLY.includes(category) ? Number(formData.rent) : null,
      price: !RENT_ONLY.includes(category) ? Number(formData.rent) : null,
      land_type: category === "agricultural" ? formData.landType : null,
      irrigation_type: category === "agricultural" ? formData.irrigationType : null,
    };

    try {
      const res = await fetch(editId ? `/api/services/${editId}` : "/api/services", {
        method: editId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error("Save failed");

      await refreshProperties();
      toast.success(editId ? "Property updated" : "Property added");
      navigate(getRedirectPage());
    } catch (err: any) {
      toast.error(err.message || "Save failed");
    }
  };

  const handleDelete = async () => {
    if (!editId) return;
    try {
      const res = await fetch(`/api/services/${editId}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Delete failed");
      await refreshProperties();
      toast.success("Property deleted");
      navigate(getRedirectPage());
    } catch (err: any) {
      toast.error(err.message || "Delete failed");
    }
  };

  return (
    <div className="min-h-screen pt-24 bg-white">
      <header className="sticky top-0 z-40 border-b bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center gap-3">
          <Building2 className="h-6 w-6 text-black" />
          <h1 className="font-bold text-black text-xl">{editId ? "Edit Property" : "Add Property"}</h1>
        </div>
      </header>

      <form className="max-w-4xl mx-auto p-6 space-y-6" onSubmit={handleSubmit}>
        {/* BASIC INFO */}
        <Card className="bg-white border rounded-lg shadow-md text-black">
          <CardHeader>
            <CardTitle>Basic Info</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* CATEGORY */}
            <Label className="text-black">Category</Label>
            <select
              className="w-full border rounded px-3 py-2 bg-white text-black"
              value={category}
              onChange={(e) => {
                const newCategory = e.target.value as PropertyCategory;
                setCategory(newCategory);

                // reset dependent fields
                setFormData((prev) => ({
                  ...prev,
                  propertyType: "",
                  readinessStatus: "",
                  rent: "",
                }));
              }}
            >
              {CATEGORY_OPTIONS.map((cat) => (
                <option key={cat} value={cat}>
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </option>
              ))}
            </select>

            <Label className="text-black">Title</Label>
            <Input className="bg-white text-black" value={formData.title} onChange={(e) => handleChange("title", e.target.value)} />

            <Label className="text-black">City</Label>
            <Input className="bg-white text-black" value={formData.city} onChange={(e) => handleChange("city", e.target.value)} />

            <Label className="text-black">Location</Label>
            <Input className="bg-white text-black" value={formData.location} onChange={(e) => handleChange("location", e.target.value)} />

            <Label className="text-black">Property Type</Label>
            <select
              className="w-full border rounded px-3 py-2 bg-white text-black"
              value={formData.propertyType}
              onChange={(e) => handleChange("propertyType", e.target.value)}
            >
              <option value="">Select Type</option>
              {propertyTypesMap[category].map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>

            <Label className="text-black">Status</Label>
            <select
              className="w-full border rounded px-3 py-2 bg-white text-black"
              value={formData.readinessStatus}
              onChange={(e) => handleChange("readinessStatus", e.target.value)}
            >
              <option value="">Select Status</option>
              {STATUS_OPTIONS[category].map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </CardContent>
        </Card>

        {/* PRICING */}
        <Card className="bg-white border rounded-lg shadow-md text-black">
          <CardHeader>
            <CardTitle>Pricing</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Label className="text-black">Price / Rent</Label>
            <Input
              type="number"
              className="bg-white text-black"
              value={formData.rent}
              onChange={(e) => handleChange("rent", e.target.value)}
            />

            <Label className="text-black">Area</Label>
            <Input
              type="number"
              className="bg-white text-black"
              value={formData.area}
              onChange={(e) => handleChange("area", e.target.value)}
            />
          </CardContent>
        </Card>

        {/* --- IMAGES CARD (updated) --- */}
        <Card className="bg-white border text-black">
          <CardHeader>
            <CardTitle className="text-black">Images</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-4 gap-4">
              {formData.images.map((img, i) => (
                <div key={i} className="relative h-32 border">
                  <img src={img} className="h-full w-full object-cover" />
                  <button
                    type="button"
                    className="absolute top-1 right-1 bg-white p-1"
                    onClick={() =>
                      setFormData((p) => ({
                        ...p,
                        images: p.images.filter((_, idx) => idx !== i),
                      }))
                    }
                  >
                    <X className="h-4 w-4 text-red-600" />
                  </button>
                </div>
              ))}
            </div>

            <Input
              type="file"
              multiple
              accept="image/*"
              className="bg-white text-black"
              onChange={async (e) => {
                const files = Array.from(e.target.files || []);
                const imgs = await Promise.all(files.map(toBase64));

                // Append new images, but limit total to 20
                setFormData((p) => ({
                  ...p,
                  images: [...p.images, ...imgs].slice(0, 20),
                }));
              }}
            />
            {formData.images.length >= 20 && (
              <p className="text-sm text-red-600 mt-2">Maximum 20 images allowed</p>
            )}
          </CardContent>
        </Card>

        {/* KEY FEATURES */}
        <Card className="bg-white border text-black">
          <CardHeader>
            <CardTitle className="text-black">Key Features & Advantages</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {formData.keyFeatures.map((feature, index) => (
              <div key={index} className="flex gap-2">
                <Input
                  className="bg-white text-black"
                  placeholder={`Feature ${index + 1}`}
                  value={feature}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      keyFeatures: prev.keyFeatures.map((f, i) => (i === index ? e.target.value : f)),
                    }))
                  }
                />
                <Button
                  type="button"
                  variant="outline"
                  onClick={() =>
                    setFormData((prev) => ({ ...prev, keyFeatures: prev.keyFeatures.filter((_, i) => i !== index) }))
                  }
                >
                  <Trash2 className="h-4 w-4 text-red-500" />
                </Button>
              </div>
            ))}
            <Button
              type="button"
              variant="outline"
              onClick={() => setFormData((prev) => ({ ...prev, keyFeatures: [...prev.keyFeatures, ""] }))}
            >
              <Plus className="h-4 w-4 mr-2" /> Add Feature
            </Button>
          </CardContent>
        </Card>

        {/* CONTACT DETAILS */}
        <Card className="bg-white border text-black">
          <CardHeader>
            <CardTitle className="text-black">Contact Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Label className="text-black">Name</Label>
            <Input className="bg-white text-black" value={formData.contactName} onChange={(e) => handleChange("contactName", e.target.value)} />
            <Label className="text-black">Phone</Label>
            <Input className="bg-white text-black" value={formData.contactPhone} onChange={(e) => handleChange("contactPhone", e.target.value)} />
            <Label className="text-black">Email</Label>
            <Input className="bg-white text-black" value={formData.contactEmail} onChange={(e) => handleChange("contactEmail", e.target.value)} />
          </CardContent>
        </Card>

        {/* EXPIRY DATE */}
        <Card className={`bg-white border ${isExpiryNear(formData.expiryDate) ? "border-red-700" : "border-black"}`}>
          <CardHeader>
            <CardTitle className={`${isExpiryNear(formData.expiryDate) ? "text-red-700" : "text-black"}`}>Property Expiry</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Label className={`${isExpiryNear(formData.expiryDate) ? "text-red-700 font-semibold" : "text-black"}`}>Expiry Date</Label>
            <Input type="date" className="bg-white text-black" value={formData.expiryDate} onChange={(e) => handleChange("expiryDate", e.target.value)} />
            {isExpiryNear(formData.expiryDate) && <p className="text-sm text-red-700 font-medium">⚠ This property will expire within 7 days</p>}
          </CardContent>
        </Card>

        {/* ACTIONS */}
        <div className="flex justify-end gap-4">
          {editId && (
            <Button type="button" variant="destructive" onClick={handleDelete}>
              <Trash2 className="mr-2 h-4 w-4" /> Delete
            </Button>
          )}
          <Button
            type="button"
            style={{
              border: "1px solid black",
              color: "black",
              backgroundColor: "white",
            }}
            onClick={() => navigate(getRedirectPage())}
          >
            Cancel
          </Button>

          <Button type="submit">
            <Save className="mr-2 h-4 w-4" /> Save
          </Button>
        </div>
      </form>
    </div>
  );
};

export default AdminPanel;
