import { Link } from "@tanstack/react-router";
import { MessageCircle, Phone } from "lucide-react";
import { site } from "@/data/site";

export function CtaBand() {
  return (
    <section className="container-wide my-20">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[oklch(0.28_0.09_258)] via-primary to-primary-glow p-10 md:p-14 shadow-elegant">
        <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-white/5 blur-3xl" />
        <div className="relative grid gap-6 md:grid-cols-2 md:items-center">
          <div>
            <h3 className="text-3xl md:text-4xl font-bold text-white leading-tight">
              Need cooling help right now?
            </h3>
            <p className="mt-3 text-white/85 max-w-lg">
              24/7 emergency response across Pakistan. Talk to a certified technician in minutes.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 md:justify-end">
            <a href={site.phoneHref} className="btn-outline">
              <Phone className="w-4 h-4" /> {site.phone}
            </a>
            <Link to="/contact" className="btn-primary !bg-white !bg-none !text-primary">
              <MessageCircle className="w-4 h-4" /> Book a Service
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
