import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import logo from "@/assets/logo.png";
import { nav, site } from "@/data/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all ${
        scrolled
          ? "bg-white/85 backdrop-blur-xl border-b border-border shadow-sm"
          : "bg-white/60 backdrop-blur-md"
      }`}
    >
      <div className="container-wide flex items-center justify-between h-20 md:h-24">
        <Link to="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
          <img src={logo} alt="Cooling Expert logo" className="h-14 md:h-20 w-auto" width={280} height={100} />
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === "/" }}
              className="px-3 py-2 text-sm font-medium text-foreground/80 rounded-md hover:text-primary hover:bg-accent transition-colors"
              activeProps={{ className: "text-primary bg-accent" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a href={site.phoneHref} className="flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-glow">
            <Phone className="w-4 h-4" /> {site.phone}
          </a>
          <Link to="/contact" className="btn-primary text-sm !py-2 !px-4">Book Service</Link>
        </div>

        <button
          className="lg:hidden p-2 rounded-md hover:bg-accent"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-border bg-white/95 backdrop-blur-xl">
          <div className="container-wide py-4 flex flex-col gap-1">
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                activeOptions={{ exact: item.to === "/" }}
                onClick={() => setOpen(false)}
                className="px-3 py-2.5 text-base font-medium rounded-md hover:bg-accent"
                activeProps={{ className: "text-primary bg-accent" }}
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-3 flex flex-col gap-2">
              <a href={site.phoneHref} className="btn-outline !text-primary !border-primary/30">
                <Phone className="w-4 h-4" /> Call {site.phone}
              </a>
              <Link to="/contact" onClick={() => setOpen(false)} className="btn-primary">
                Book a Service
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
