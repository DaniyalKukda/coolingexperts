import { Link } from "@tanstack/react-router";
import { Facebook, Mail, MapPin, Phone, Clock } from "lucide-react";
import { nav, serviceCategories, site } from "@/data/site";

export function Footer() {
  return (
    <footer className="mt-24 bg-gradient-to-b from-[oklch(0.22_0.05_258)] to-[oklch(0.15_0.04_258)] text-white/80">
      <div className="container-wide py-16 grid gap-12 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <h3 className="text-2xl font-bold text-white">Cooling Expert</h3>
          <p className="mt-3 text-sm leading-relaxed">
            Professional HVAC, refrigeration, electrical and maintenance solutions for homes,
            offices and industrial facilities across Pakistan.
          </p>
          <a
            href={site.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-4 text-sm hover:text-white"
          >
            <Facebook className="w-4 h-4" /> Facebook
          </a>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            {nav.map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="hover:text-white transition-colors">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Services</h4>
          <ul className="space-y-2 text-sm">
            {serviceCategories.map((s) => (
              <li key={s.title}>
                <Link to="/services" className="hover:text-white transition-colors">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Contact</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-2"><MapPin className="w-4 h-4 mt-0.5 shrink-0" /><span>{site.address}</span></li>
            <li className="flex gap-2"><Phone className="w-4 h-4 mt-0.5 shrink-0" /><a href={site.phoneHref} className="hover:text-white">{site.phone}</a></li>
            <li className="flex gap-2"><Phone className="w-4 h-4 mt-0.5 shrink-0" /><a href={site.whatsappHref} className="hover:text-white">WhatsApp {site.whatsapp}</a></li>
            {site.emails.map((e) => (
              <li key={e} className="flex gap-2"><Mail className="w-4 h-4 mt-0.5 shrink-0" /><a href={`mailto:${e}`} className="hover:text-white break-all">{e}</a></li>
            ))}
            <li className="flex gap-2"><Clock className="w-4 h-4 mt-0.5 shrink-0" /><span>{site.hours}</span></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-wide py-5 text-xs text-center text-white/60">
          © 2026 Cooling Expert. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
