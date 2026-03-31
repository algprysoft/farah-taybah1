import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";

const navLinks = [
  { label: "الرئيسية", path: "/" },
  { label: "من نحن", path: "/about" },
  { label: "المنتجات", path: "/products" },
  { label: "العلامات التجارية", path: "/brands" },
  { label: "خدماتنا", path: "/services" },
  { label: "تواصل معنا", path: "/contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  return (
    <nav className="fixed top-0 right-0 left-0 z-50 bg-card/95 backdrop-blur-md border-b border-border/80 shadow-sm">
      <div className="container mx-auto flex items-center justify-between h-24 lg:h-28 px-4">
        <Link to="/" className="flex items-center">
          <BrandLogo context="header" bg="light" imgClassName="drop-shadow-md" />
        </Link>

        <div className="hidden lg:flex items-center gap-7 xl:gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`font-body text-sm font-bold transition-colors hover:text-primary ${
                location.pathname === link.path ? "text-primary" : "text-foreground"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <a
          href="tel:0533148575"
          className="hidden lg:flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2.5 rounded-lg font-body font-bold text-sm hover:bg-secondary hover:text-secondary-foreground transition-colors shadow-md"
        >
          <Phone className="w-4 h-4" />
          <span>0533148575</span>
        </a>

        <button onClick={() => setOpen(!open)} className="lg:hidden text-foreground">
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden bg-card border-t border-border ">
          <div className="container mx-auto px-4 py-4 flex flex-col gap-3 ">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setOpen(false)}
                className={`font-body text-base font-bold py-2 transition-colors hover:text-primary ${
                  location.pathname === link.path ? "text-primary" : "text-foreground"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <a
              href="tel:0533148575"
              className="flex items-center justify-center gap-2 bg-primary text-primary-foreground px-5 py-3 rounded-lg font-body font-bold text-sm mt-2"
            >
              <Phone className="w-4 h-4" />
              <span>0533148575</span>
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
