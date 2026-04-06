import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo.png";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 bg-background/90 backdrop-blur-md border-b border-border/50">
      <div className="container mx-auto flex items-center justify-between h-16 px-4 lg:px-8">
        <Link to="/" className="flex items-center gap-2">
          <img src={logo} alt="Orchid Garden Nepal" className="h-10 w-auto object-contain" />
          <span className="font-display font-bold text-lg text-foreground hidden sm:block">
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-1">
          <NavItem to="/" label="Home" active={isActive("/")} />
          
          <div className="relative group">
            <button className={`flex items-center gap-1 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              ["/about", "/what-we-do", "/where-we-act", "/our-staff"].includes(location.pathname) 
                ? "text-primary bg-coral-light" 
                : "text-muted-foreground hover:text-foreground hover:bg-muted"
            }`}>
              About <ChevronDown size={14} />
            </button>
            <div className="absolute top-full left-0 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
              <div className="bg-card rounded-2xl shadow-soft border border-border/50 py-2 min-w-[180px]">
                <DropdownItem to="/about" label="About Us" />
                <DropdownItem to="/what-we-do" label="What We Do" />
                <DropdownItem to="/where-we-act" label="Where We Act" />
                <DropdownItem to="/our-staff" label="Our Staff" />
              </div>
            </div>
          </div>

          <NavItem to="/blog" label="Blog" active={isActive("/blog")} />
          <NavItem to="/support" label="Support Us" active={isActive("/support")} />
          <NavItem to="/volunteering" label="Volunteering" active={isActive("/volunteering")} />
          <NavItem to="/contact" label="Contact" active={isActive("/contact")} />
        </div>

        <div className="hidden lg:block">
          <Button variant="hero" size="default" asChild>
            <Link to="/support">Donate Now</Link>
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button className="lg:hidden p-2 rounded-lg hover:bg-muted" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden overflow-hidden bg-background border-b border-border"
          >
            <div className="flex flex-col p-4 gap-1">
              <MobileLink to="/" label="Home" onClick={() => setMobileOpen(false)} />
              <button 
                className="flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium text-muted-foreground hover:bg-muted"
                onClick={() => setAboutOpen(!aboutOpen)}
              >
                About <ChevronDown size={14} className={`transition-transform ${aboutOpen ? "rotate-180" : ""}`} />
              </button>
              {aboutOpen && (
                <div className="pl-4 flex flex-col gap-1">
                  <MobileLink to="/about" label="About Us" onClick={() => setMobileOpen(false)} />
                  <MobileLink to="/what-we-do" label="What We Do" onClick={() => setMobileOpen(false)} />
                  <MobileLink to="/where-we-act" label="Where We Act" onClick={() => setMobileOpen(false)} />
                  <MobileLink to="/our-staff" label="Our Staff" onClick={() => setMobileOpen(false)} />
                </div>
              )}
              <MobileLink to="/blog" label="Blog" onClick={() => setMobileOpen(false)} />
              <MobileLink to="/support" label="Support Us" onClick={() => setMobileOpen(false)} />
              <MobileLink to="/volunteering" label="Volunteering" onClick={() => setMobileOpen(false)} />
              <MobileLink to="/contact" label="Contact" onClick={() => setMobileOpen(false)} />
              <Button variant="hero" className="mt-2" asChild>
                <Link to="/support" onClick={() => setMobileOpen(false)}>Donate Now</Link>
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const NavItem = ({ to, label, active }: { to: string; label: string; active: boolean }) => (
  <Link
    to={to}
    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
      active ? "text-primary bg-coral-light" : "text-muted-foreground hover:text-foreground hover:bg-muted"
    }`}
  >
    {label}
  </Link>
);

const DropdownItem = ({ to, label }: { to: string; label: string }) => (
  <Link
    to={to}
    className="block px-4 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
  >
    {label}
  </Link>
);

const MobileLink = ({ to, label, onClick }: { to: string; label: string; onClick: () => void }) => (
  <Link
    to={to}
    onClick={onClick}
    className="px-4 py-3 rounded-xl text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
  >
    {label}
  </Link>
);

export default Navbar;
