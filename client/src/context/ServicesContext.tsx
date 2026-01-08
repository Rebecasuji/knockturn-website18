import React, { createContext, useContext, useEffect, useState, ReactNode } from "react";

export interface Service {
  id: number;
  title: string;
  description: string;
  property_type: string;
  city: string;
  location?: string;
  category?: string;
  readiness_status?: string;
  area?: number;
  key_features?: string[];
  images?: string[];
  contact?: { name: string; phone: string; email: string };
  listed_by?: string;
  published?: boolean;
  transaction_type?: string;
  sale_type?: string;
  price?: number;
  rent?: number;
  expiry_date?: string;
  land_type?: string;
  irrigation_type?: string;
  created_at?: string;
}

interface ServicesContextType {
  services: Service[];
  loading: boolean;              // ✅ add loading
  refreshServices: () => void;
}

const ServicesContext = createContext<ServicesContextType | undefined>(undefined);

export const ServicesProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState<boolean>(true);  // ✅ track loading

  const fetchServices = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/services");
      const data = await res.json();
      setServices(data);
    } catch (err) {
      console.error("Failed to fetch services:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  return (
    <ServicesContext.Provider value={{ services, loading, refreshServices: fetchServices }}>
      {children}
    </ServicesContext.Provider>
  );
};

export const useServices = () => {
  const context = useContext(ServicesContext);
  if (!context) throw new Error("useServices must be used within ServicesProvider");
  return context;
};
