import { Menu, X, ChevronDown } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useState } from "react";

const serviceLinks = [
  { label: "SEO", to: "/seo-consultant-ahmedabad" },
  { label: "Google Ads", to: "/google-ads-consultant-ahmedabad" },
  { label: "AI SEO and GEO", to: "/ai-seo-geo-consultant-ahmedabad" },
];

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  // Hitesh asked for the Top 8 post to stay exactly as it is, so its menu doesn't change either.
  const showServiceLinks = !useLocation().pathname.startsWith("/blog/top-8-digital-marketing-agencies-in-ahmedabad");

  const navItems = [
    { label: "About", href: "/#about" },
    { label: "Services", href: "/#services" },
    { label: "Results", href: "/#results" },
  ];

  const extraLinks = [{ label: "Blog", to: "/blog" }];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
      <div className="container-custom">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link to="/" className="text-xl md:text-2xl font-bold text-foreground tracking-tight" aria-label="Hitesh Jaganiya home">
            Hitesh Jaganiya<span className="text-primary">.</span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => item.label === "Services" && showServiceLinks ? (
              <div key={item.label} className="relative group">
                <a href={item.href} className="inline-flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-200">
                  {item.label} <ChevronDown className="h-4 w-4" aria-hidden="true" />
                </a>
                <div className="invisible absolute left-0 top-full z-50 min-w-56 translate-y-2 rounded-xl border border-border bg-background p-2 opacity-0 shadow-lg transition-all duration-150 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                  {serviceLinks.map((service) => (
                    <Link key={service.to} to={service.to} className="block rounded-lg px-4 py-3 text-sm font-medium text-foreground hover:bg-muted transition-colors">{service.label}</Link>
                  ))}
                </div>
              </div>
            ) : (
              <a key={item.label} href={item.href} className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-200">
                {item.label}
              </a>
            ))}
            {extraLinks.map((item) => (
              <Link key={item.label} to={item.to} className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-200">
                {item.label}
              </Link>
            ))}
            <div className="relative group">
              <button type="button" className="inline-flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-200" aria-haspopup="true">
                Resources <ChevronDown className="h-4 w-4" />
              </button>
              <div className="invisible absolute left-0 top-full z-50 min-w-56 translate-y-2 rounded-xl border border-border bg-background p-2 opacity-0 shadow-lg transition-all duration-150 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                <Link to="/seo-ai-checklist" className="block rounded-lg px-4 py-3 text-sm font-medium text-foreground hover:bg-muted transition-colors">
                  SEO + AI Checklist
                </Link>
              </div>
            </div>
          </nav>

          <div className="hidden md:block">
            <Button asChild size="default">
              <a href="tel:9998311492">Book a Call</a>
            </Button>
          </div>

          <button className="md:hidden p-2 text-foreground" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label="Toggle menu">
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-border animate-fade-in">
            <nav className="flex flex-col gap-4">
              {navItems.map((item) => (
                <a key={item.label} href={item.href} className="text-base font-medium text-muted-foreground hover:text-foreground transition-colors duration-200" onClick={() => setMobileMenuOpen(false)}>
                  {item.label}
                </a>
              ))}
              {extraLinks.map((item) => (
                <Link key={item.label} to={item.to} className="text-base font-medium text-muted-foreground hover:text-foreground transition-colors duration-200" onClick={() => setMobileMenuOpen(false)}>
                  {item.label}
                </Link>
              ))}
              {showServiceLinks && (
                <div className="space-y-2">
                  <p className="text-base font-semibold text-foreground">Services in detail</p>
                  {serviceLinks.map((service) => (
                    <Link key={service.to} to={service.to} className="block pl-4 text-base font-medium text-muted-foreground hover:text-foreground transition-colors duration-200" onClick={() => setMobileMenuOpen(false)}>
                      {service.label}
                    </Link>
                  ))}
                </div>
              )}
              <div className="space-y-2">
                <p className="text-base font-semibold text-foreground">Resources</p>
                <Link to="/seo-ai-checklist" className="block pl-4 text-base font-medium text-muted-foreground hover:text-foreground transition-colors duration-200" onClick={() => setMobileMenuOpen(false)}>
                  SEO + AI Checklist
                </Link>
              </div>
              <Button asChild className="mt-2" size="lg">
                <a href="tel:9998311492" onClick={() => setMobileMenuOpen(false)}>Book a Call</a>
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
