import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

interface NavigationProps {
  onCommissionClick?: () => void;
}

export function Navigation({ onCommissionClick }: NavigationProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", path: "/" },
    { label: "Manifesto", path: "/manifesto" },
    { label: "Deliverables", path: "/deliverables" },
    { label: "Archive", path: "/#archive" },
    { label: "Contact", path: "/#contact" },
  ];

  const isActive = (path: string) => {
    if (path.startsWith("/#")) return false;
    return location.pathname === path;
  };

  const handleLinkClick = (path: string) => {
    setMenuOpen(false);

    // Handle hash links
    if (path.includes("#")) {
      const id = path.split("#")[1];
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-40 flex justify-between items-center px-4 md:px-6 py-4 md:py-6 transition-all duration-300 ${scrolled ? "bg-void/90 backdrop-blur-md" : "mix-blend-difference"}`}>
        <Link to="/" className="font-gothic text-xl md:text-2xl text-bone tracking-wide hover:text-crimson transition-colors">
          VOID ARCHIVE
        </Link>

        <div className="flex items-center gap-4">
          {/* Menu Button */}
          <button onClick={() => setMenuOpen(true)} className="text-bone hover:text-crimson transition-colors">
            <Menu size={24} />
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-50 bg-void flex flex-col items-center justify-center transition-transform duration-500 ${menuOpen ? "translate-y-0" : "-translate-y-full"}`}
        style={{ transitionTimingFunction: "cubic-bezier(0.76, 0, 0.24, 1)" }}
      >
        <button onClick={() => setMenuOpen(false)} className="absolute top-4 right-4 text-bone hover:text-crimson transition-colors">
          <X size={28} />
        </button>

        <div className="flex flex-col items-center gap-6">
          {navLinks.map((link) => (
            <Link key={link.label} to={link.path} onClick={() => handleLinkClick(link.path)} className={`font-gothic text-3xl md:text-5xl transition-colors ${isActive(link.path) ? "text-crimson" : "text-bone hover:text-crimson"}`}>
              {link.label}
            </Link>
          ))}
          {onCommissionClick && (
            <button
              onClick={() => {
                setMenuOpen(false);
                onCommissionClick();
              }}
              className="btn-sharp mt-4"
            >
              Commission Work
            </button>
          )}
        </div>
      </div>
    </>
  );
}
