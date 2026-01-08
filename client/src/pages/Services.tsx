// src/pages/Services.tsx
import { motion } from "framer-motion";
import { Link } from "wouter";
import {
  Building2,
  Home,
  Factory,
  Leaf,
  Briefcase,
  Key,
  Hammer,
  Paintbrush,
  Users,
  Zap,
  Wind,
  Shield,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { useServices } from "@/context/ServicesContext";

interface Subcategory {
  title: string;
  icon?: React.ComponentType<any>;
  description?: string;
  subcategories?: Subcategory[];
}

interface Category {
  title: string;
  icon?: React.ComponentType<any>;
  description?: string;
  subcategories?: Subcategory[];
}

export default function Services() {
  const { services, loading } = useServices();

  // Show loading state while fetching services
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-xl">
        Loading services...
      </div>
    );
  }

  const categories: Category[] = [
    {
      title: "Property Management",
      subcategories: [
        {
          title: "Facility Management",
          icon: Building2,
          description:
            "We deliver professional facility management services designed to enhance operational efficiency, safety, and sustainability.",
          subcategories: [
            { title: "Physical Security", icon: Shield },
            { title: "Maintenance", icon: Hammer },
            { title: "Soft Services", icon: Users },
          ],
        },
        {
          title: "Real Estate",
          description:
            "Offering end-to-end real estate solutions — from property identification and leasing to investment advisory and ongoing management.",
          subcategories: [
            { title: "Commercial Properties", icon: Briefcase },
            { title: "Residential Properties", icon: Home },
            { title: "Industrial Properties", icon: Factory },
            { title: "Agricultural Lands & Development", icon: Leaf },
            { title: "Rental & Leasing Services", icon: Key },
          ],
        },
      ],
    },
    {
      title: "Project Management",
      subcategories: [
        { title: "Interior Projects", icon: Paintbrush },
        { title: "Civil Projects", icon: Hammer },
        { title: "Electrical Works", icon: Zap },
        { title: "HVAC Solutions", icon: Wind },
        { title: "Fire and Safety", icon: Shield },
      ],
    },
    {
      title: "Manpower Management",
      icon: Users,
    },
  ];

  const getListingPath = (title: string) => {
    const lower = title.toLowerCase();
    if (lower.includes("commercial")) return "/commercial";
    if (lower.includes("residential")) return "/residential";
    if (lower.includes("industrial")) return "/industrial";
    if (lower.includes("agricultural")) return "/agricultural";
    if (lower.includes("rental") || lower.includes("leasing")) return "/rental-leasing";
    return "/";
  };

  const getPropertiesBySubcategory = (subTitle: string) => {
    if (!services || !Array.isArray(services)) return [];
    return services.filter((p) => {
      if (!p.property_type) return false;
      const lower = subTitle.toLowerCase();
      if (lower.includes("residential")) return p.property_type.toLowerCase() === "residential";
      if (lower.includes("commercial")) return p.property_type.toLowerCase() === "commercial";
      if (lower.includes("industrial")) return p.property_type.toLowerCase() === "industrial";
      if (lower.includes("agricultural")) return p.property_type.toLowerCase() === "agricultural";
      if (lower.includes("rental") || lower.includes("leasing"))
        return p.property_type.toLowerCase().includes("rental");
      return false;
    });
  };

  return (
    <div className="min-h-screen pt-32 bg-background">
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl sm:text-6xl font-bold mb-6 text-gradient">Our Services</h1>
            <p className="text-xl text-muted-foreground max-w-4xl mx-auto">
              We provide comprehensive solutions across{" "}
              <span className="font-semibold text-primary">
                Property Management, Project Management, and Manpower Management
              </span>
              .
            </p>
          </motion.div>

          <div className="space-y-16">
            {categories.map((category, index) => (
              <motion.div key={index}>
                <h2 className="text-4xl font-bold mb-8 text-primary text-center">{category.title}</h2>

                {category.subcategories && (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {category.subcategories.map((sub, idx) => (
                      <Card key={idx} className="hover:shadow-xl transition-shadow duration-300">
                        <CardContent className="p-6">
                          <div className="flex items-center gap-3 mb-4">
                            {sub.icon && <sub.icon className="w-6 h-6 text-primary" />}
                            <h3 className="font-bold text-lg">{sub.title}</h3>
                          </div>

                          {sub.description && <p className="text-muted-foreground mb-4">{sub.description}</p>}

                          {sub.subcategories && (
                            <div className="mt-4 space-y-2">
                              {sub.subcategories.map((subsub, subIdx) => {
                                const filteredProps = getPropertiesBySubcategory(subsub.title);
                                return (
                                  <div key={subIdx}>
                                    <Link
                                      href={`${getListingPath(subsub.title)}?type=${encodeURIComponent(
                                        subsub.title
                                      )}`}
                                      className="block"
                                    >
                                      <div className="p-3 border rounded-md flex items-center gap-3 hover:bg-primary/10 transition">
                                        {subsub.icon && <subsub.icon className="w-5 h-5 text-primary" />}
                                        <span>{subsub.title}</span>
                                      </div>
                                    </Link>

                                    {filteredProps.length > 0 && (
                                      <div className="mt-2 ml-6 space-y-2">
                                        {filteredProps.map((prop: any) => (
                                          <Link
                                            key={prop.id}
                                            href={`${getListingPath(subsub.title)}/${prop.id}`}
                                          >
                                            <div className="p-2 border rounded-md hover:bg-primary/5">
                                              {prop.title} — {prop.city}
                                            </div>
                                          </Link>
                                        ))}
                                      </div>
                                    )}
                                  </div>
                                );
                              })}
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
