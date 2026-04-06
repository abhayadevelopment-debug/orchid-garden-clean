import { Link } from "react-router-dom";
import { Heart, Mail, Phone, MapPin, Facebook, Instagram, Twitter, Youtube } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo.png";

const Footer = () => {
  return (
    <footer className="bg-foreground text-primary-foreground">
      <div className="container mx-auto px-4 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <img src={logo} alt="Orchid Garden Nepal" className="h-10 w-10 object-contain" />
              <span className="font-display font-bold text-lg">Orchid Garden Nepal</span>
            </div>
            <p className="text-sm leading-relaxed opacity-70">
              Nurturing Nepal's future, one child at a time. Founded in 2005. 150+ smiles daily. 100% community funded.
            </p>
            <div className="flex gap-3">
              {[Facebook, Instagram, Twitter, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-full bg-primary-foreground/10 hover:bg-primary/80 flex items-center justify-center transition-colors">
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-semibold text-sm uppercase tracking-wider mb-4 opacity-50">Quick Links</h4>
            <div className="flex flex-col gap-2">
              {[
                { to: "/about", label: "About Us" },
                { to: "/blog", label: "Blog" },
                { to: "/support", label: "Support Us" },
                { to: "/volunteering", label: "Volunteering" },
                { to: "/contact", label: "Contact" },
              ].map(link => (
                <Link key={link.to} to={link.to} className="text-sm opacity-70 hover:opacity-100 transition-opacity">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-semibold text-sm uppercase tracking-wider mb-4 opacity-50">Contact</h4>
            <div className="flex flex-col gap-3 text-sm opacity-70">
              <div className="flex items-start gap-2"><MapPin size={16} className="mt-0.5 shrink-0" /> Kathmandu, Nepal</div>
              <div className="flex items-center gap-2"><Phone size={16} className="shrink-0" /> +977 1-4XXXXXX</div>
              <div className="flex items-center gap-2"><Mail size={16} className="shrink-0" /> info@orchidgardennepal.org</div>
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-display font-semibold text-sm uppercase tracking-wider mb-4 opacity-50">Newsletter</h4>
            <p className="text-sm opacity-70 mb-3">Stay updated on our mission and impact.</p>
            <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 bg-primary-foreground/10 border-0 rounded-full px-4 py-2 text-sm placeholder:opacity-40 focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <Button size="sm" className="rounded-full">
                <Heart size={14} />
              </Button>
            </form>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-primary-foreground/10 text-center text-sm opacity-50">
          © {new Date().getFullYear()} Orchid Garden Nepal. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
