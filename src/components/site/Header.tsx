import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, Phone, Snowflake, X } from "lucide-react";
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
      <div className="container-wide flex items-center justify-between gap-4 h-16 md:h-18">
        <Link to="/" className="flex items-center gap-2 group shrink-0" onClick={() => setOpen(false)}>
          <span className="w-9 h-9 md:w-10 md:h-10 shrink-0 rounded-lg bg-gradient-to-br from-primary to-primary-glow text-white flex items-center justify-center shadow-[var(--shadow-card)] group-hover:scale-105 transition-transform">
            <Snowflake className="w-5 h-5 md:w-5 md:h-5" strokeWidth={2.5} />
          </span>
          <span className="flex flex-col leading-none whitespace-nowrap">
            <span className="font-display font-extrabold text-lg md:text-lg tracking-tight text-ink">
              Cooling <span className="text-primary">Expert's</span>
            </span>
            <span className="text-[9px] md:text-[10px] font-semibold tracking-[0.18em] uppercase text-muted-foreground mt-0.5">
              HVAC · SYSTEM
            </span>
          </span>
        </Link>


        <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1 min-w-0">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === "/" }}
              className="px-2 xl:px-3 py-2 text-sm font-medium text-foreground/80 rounded-md hover:text-primary hover:bg-accent transition-colors whitespace-nowrap"
              activeProps={{ className: "text-primary bg-accent" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>


        <div className="hidden md:flex items-center gap-3 shrink-0">
          <a href={site.phoneHref} className="hidden xl:flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-glow whitespace-nowrap">
            <Phone className="w-4 h-4" /> {site.phone}
          </a>
          <Link to="/contact" className="btn-primary text-sm !py-2 !px-4 whitespace-nowrap">Book Service</Link>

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
