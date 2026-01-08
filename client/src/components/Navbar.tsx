// src/components/Navbar.tsx
import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Lock, LogOut, Plus } from "lucide-react";
import logoImage from "@assets/logo1_1762750767596.jpg";
import { Button } from "@/components/ui/button";
import { useProperty } from "@/context/PropertyContext";

interface NavbarProps {
  onAdminLogin?: () => void;
}

const navItems = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "Careers", path: "/careers" },
  { name: "Contact", path: "/contact" },
];

export default function Navbar({ onAdminLogin }: NavbarProps) {
  const [location] = useLocation();
  const [, setLocation] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { isAdmin, logout } = useProperty();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setIsMobileMenuOpen(false);
  }, [location]);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className="fixed top-0 left-0 right-0 z-50 glassmorphism border-b border-border"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <Link href="/">
              <img src={logoImage} alt="Logo" className="h-12 w-auto cursor-pointer" />
            </Link>

            <div className="hidden lg:flex items-center gap-4">
              {navItems.map((item) => (
                <Link key={item.path} href={item.path}>
                  <span
                    className={`text-sm font-medium transition-colors cursor-pointer ${
                      location === item.path
                        ? "text-primary"
                        : "text-foreground hover:text-primary"
                    }`}
                  >
                    {item.name}
                  </span>
                </Link>
              ))}

              <div className="flex items-center gap-2">
                {isAdmin ? (
                  <>
                    {/* Add Property Button */}
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => setLocation("/admin")}
                    >
                      <Plus className="w-5 h-5" />
                    </Button>

                    {/* Logout Button */}
                    <Button
                      variant="outline"
                      size="icon"
                      className="border-destructive/30 hover:bg-destructive/10 hover:text-destructive"
                      onClick={logout}
                    >
                      <LogOut className="w-5 h-5" />
                    </Button>
                  </>
                ) : (
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={onAdminLogin} // open login modal
                  >
                    <Lock className="w-5 h-5" />
                  </Button>
                )}
              </div>
            </div>

            {/* Mobile Menu Button */}
            <Button
              size="icon"
              variant="ghost"
              className="lg:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X /> : <Menu />}
            </Button>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 lg:hidden bg-black/95 backdrop-blur-lg pt-24"
          >
            <div className="flex flex-col gap-6 p-8">
              {navItems.map((item, index) => (
                <motion.div
                  key={item.path}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link href={item.path}>
                    <span
                      className={`text-2xl font-semibold cursor-pointer ${
                        location === item.path
                          ? "text-primary"
                          : "text-foreground hover:text-primary"
                      }`}
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {item.name}
                    </span>
                  </Link>
                </motion.div>
              ))}

              <motion.div className="flex items-center gap-2">
                {isAdmin ? (
                  <>
                    {/* Add Property Mobile */}
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => {
                        setLocation("/admin");
                        setIsMobileMenuOpen(false);
                      }}
                    >
                      <Plus className="w-5 h-5" />
                    </Button>

                    {/* Logout Mobile */}
                    <Button
                      variant="outline"
                      size="icon"
                      className="border-destructive/30 hover:bg-destructive/10 hover:text-destructive"
                      onClick={() => {
                        logout();
                        setIsMobileMenuOpen(false);
                      }}
                    >
                      <LogOut className="w-5 h-5" />
                    </Button>
                  </>
                ) : (
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => {
                      onAdminLogin?.(); // modal
                      setIsMobileMenuOpen(false);
                    }}
                  >
                    <Lock className="w-5 h-5" />
                  </Button>
                )}
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
