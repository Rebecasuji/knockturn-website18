import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { BaseProperty } from "@/types/BaseProperty";

const MAX_IMAGES = 20;

export interface PropertyContextType {
  properties: BaseProperty[];
  addProperty: (property: BaseProperty) => Promise<void>;
  updateProperty: (id: number | string, property: Partial<BaseProperty>) => Promise<void>;
  deleteProperty: (id: number | string) => Promise<void>;
  savedProperties: (number | string)[];
  toggleSaveProperty: (id: number | string) => void;
  isAdmin: boolean;
  login: () => void;
  logout: () => void;
  loading: boolean;
  refreshProperties: () => Promise<void>;
}

const PropertyContext = createContext<PropertyContextType | undefined>(undefined);

export const PropertyProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isAdmin, setIsAdmin] = useState<boolean>(() => localStorage.getItem("isAdmin") === "true");
  const [properties, setProperties] = useState<BaseProperty[]>([]);
  const [savedProperties, setSavedProperties] = useState<(number | string)[]>(() => {
    const stored = localStorage.getItem("savedProperties");
    return stored ? JSON.parse(stored) : [];
  });
  const [loading, setLoading] = useState<boolean>(true);

  // Persist admin & saved properties
  useEffect(() => { localStorage.setItem("isAdmin", isAdmin.toString()); }, [isAdmin]);
  useEffect(() => { localStorage.setItem("savedProperties", JSON.stringify(savedProperties)); }, [savedProperties]);

  // Fetch all properties from backend
  const fetchPropertiesFromServices = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/services");
      if (!res.ok) throw new Error("Failed to fetch properties");
      const data = await res.json();
      const mapped: BaseProperty[] = data.map((s: any) => ({
        id: s.id,
        title: s.title,
        description: s.description,
        city: s.city,
        location: s.location,
        category: s.category || "commercial",
        readinessStatus: s.readiness_status,
        area: s.area,
        images: Array.isArray(s.images)
          ? s.images.slice(0, MAX_IMAGES)
          : s.images
          ? JSON.parse(s.images).slice(0, MAX_IMAGES)
          : [],
        listedBy: s.listed_by,
        transactionType: s.transaction_type,
        price: s.price,
        rent: s.rent,
        expiryDate: s.expiry_date,
        keyFeatures: s.key_features ?? [],
        advantages: s.advantages ?? [],
        contact: s.contact,
        published: s.published,
        postedDate: s.created_at,
        landType: s.land_type,
        irrigationType: s.irrigation_type,
        saleType: s.sale_type,
      }));
      setProperties(mapped);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchPropertiesFromServices(); }, []);

  const toggleSaveProperty = (id: number | string) => {
    setSavedProperties(prev =>
      prev.includes(id) ? prev.filter(pid => pid !== id) : [...prev, id]
    );
  };

  // Add property to backend and state
  const addProperty = async (property: BaseProperty) => {
    try {
      const safeImages = property.images?.slice(0, MAX_IMAGES) || [];
      const res = await fetch("/api/services", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...property, images: safeImages }),
      });
      if (!res.ok) throw new Error("Failed to add property");
      const newProperty = await res.json();
      setProperties(prev => [...prev, newProperty]);
    } catch (err) {
      console.error(err);
    }
  };

  // Update property in backend and state
  const updateProperty = async (id: number | string, updated: Partial<BaseProperty>) => {
    try {
      const safeImages = updated.images?.slice(0, MAX_IMAGES) || undefined;
      const res = await fetch(`/api/services/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...updated, images: safeImages }),
      });
      if (!res.ok) throw new Error("Failed to update property");
      const updatedProperty = await res.json();
      setProperties(prev =>
        prev.map(p => (p.id.toString() === id.toString() ? updatedProperty : p))
      );
    } catch (err) {
      console.error(err);
    }
  };

  // Delete property from backend and state
  const deleteProperty = async (id: number | string) => {
    try {
      const res = await fetch(`/api/services/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete property");
      setProperties(prev => prev.filter(p => p.id.toString() !== id.toString()));
    } catch (err) {
      console.error(err);
    }
  };

  const login = () => setIsAdmin(true);
  const logout = () => setIsAdmin(false);

  return (
    <PropertyContext.Provider
      value={{
        properties,
        addProperty,
        updateProperty,
        deleteProperty,
        savedProperties,
        toggleSaveProperty,
        isAdmin,
        login,
        logout,
        loading,
        refreshProperties: fetchPropertiesFromServices,
      }}
    >
      {children}
    </PropertyContext.Provider>
  );
};

export const useProperty = (): PropertyContextType => {
  const context = useContext(PropertyContext);
  if (!context) throw new Error("useProperty must be used within a PropertyProvider");
  return context;
};
