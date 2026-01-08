import React, { useState } from "react";
import { Router as WouterRouter, Switch, Route } from "wouter";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";

import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/toaster";
import Preloader from "@/components/Preloader";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

import { PropertyProvider, useProperty } from "@/context/PropertyContext";
import { ServicesProvider } from "@/context/ServicesContext"; // ✅ new

import Home from "@/pages/Home";
import About from "@/pages/About";
import Services from "@/pages/Services";
import Careers from "@/pages/Careers";
import Contact from "@/pages/Contact";

import CommercialListingPage from "@/pages/CommercialListingPage";
import ResidentialListingPage from "@/pages/ResidentialListingPage";
import IndustrialListingPage from "@/pages/IndustrialListingPage";
import AgriculturalListingPage from "@/pages/AgriculturalListingPage";
import RentalAndLeasingListing from "@/pages/RentalAndLeasingListing";

import PropertyDetailsPage from "@/pages/PropertyDetailsPage";
import ResidentialPropertyDetails from "@/pages/ResidentialPropertyDetails";
import IndustrialPropertyDetails from "@/pages/IndustrialPropertyDetails";
import AgriculturalPropertyDetails from "@/pages/AgriculturalPropertyDetails";

import AdminPanel from "@/admin/AdminPanel";
import LoginModal from "@/admin/LoginModal";
import NotFound from "@/pages/not-found";

function AppRouter() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/about" component={About} />
      <Route path="/services" component={Services} />
      <Route path="/careers" component={Careers} />
      <Route path="/contact" component={Contact} />

      <Route path="/commercial" component={CommercialListingPage} />
      <Route path="/commercial/:id" component={PropertyDetailsPage} />

      <Route path="/residential" component={ResidentialListingPage} />
      <Route path="/residential/:id" component={ResidentialPropertyDetails} />

      <Route path="/industrial" component={IndustrialListingPage} />
      <Route path="/industrial/:id" component={IndustrialPropertyDetails} />

      <Route path="/agricultural" component={AgriculturalListingPage} />
      <Route path="/agricultural/:id" component={AgriculturalPropertyDetails} />

      <Route path="/rental-leasing" component={RentalAndLeasingListing} />
      <Route path="/rental-leasing/:id" component={PropertyDetailsPage} />

      <Route path="/admin" component={AdminPanel} />

      <Route component={NotFound} />
    </Switch>
  );
}

function AppContent() {
  const [showLogin, setShowLogin] = useState(false);
  const { login } = useProperty();

  const handleLoginSuccess = () => {
    login();
    setShowLogin(false);
  };

  return (
    <>
      <Preloader />
      <Navbar onAdminLogin={() => setShowLogin(true)} />
      <AppRouter />
      {showLogin && (
        <LoginModal
          onClose={() => setShowLogin(false)}
          onSuccess={handleLoginSuccess}
        />
      )}
      <Footer />
      <Toaster />
    </>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <PropertyProvider>
          <ServicesProvider> {/* ✅ wrap with ServicesProvider */}
            <WouterRouter>
              <AppContent />
            </WouterRouter>
          </ServicesProvider>
        </PropertyProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}
