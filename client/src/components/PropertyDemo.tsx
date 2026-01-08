import React, { useEffect } from "react";
import { addProperty, updateProperty, deleteProperty, getAllProperties } from "../firebaseService";
import { Property } from "../types/Properties";

const PropertyDemo: React.FC = () => {

  useEffect(() => {
    const testProperty: Property = {
      id: Date.now(),
      title: "Demo Property",
      location: "Demo Location",
      city: "Demo City",
      category: "residential",
      propertyType: "Apartment",
      readinessStatus: "Ready",
      area: 1200,
      price: 5000000,
      description: "This is a demo property for testing Firebase integration.",
      keyFeatures: ["Feature 1", "Feature 2"],
      images: [],
      contact: { name: "John Doe", phone: "1234567890", email: "john@example.com" },
      listedBy: "developer",
      published: true,
      transactionType: "buy",
      saleType: "new",
    };

    // Add a property
    addProperty(testProperty)
      .then(() => console.log("Property added"))
      .catch((err) => console.error("Add error:", err));

    // Fetch all properties
    getAllProperties()
      .then((props) => console.log("All properties:", props))
      .catch((err) => console.error("Fetch error:", err));

    // Update the property
    updateProperty(testProperty.id, { title: "Updated Demo Property" })
      .then(() => console.log("Property updated"))
      .catch((err) => console.error("Update error:", err));

    // Delete the property after 5 seconds (optional)
    setTimeout(() => {
      deleteProperty(testProperty.id)
        .then(() => console.log("Property deleted"))
        .catch((err) => console.error("Delete error:", err));
    }, 5000);

  }, []);

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Firebase Property Demo</h1>
      <p>Check the console to see the property CRUD operations in action.</p>
    </div>
  );
};

export default PropertyDemo;
