import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { CtaBand } from "@/components/site/CtaBand";

export const Route = createFileRoute("/faqs")({
  head: () => ({
    meta: [
      { title: "FAQs — AC Repair, HVAC, AMC & CCTV | Cooling Expert" },
      { name: "description", content: "Answers to common questions about AC repair, HVAC servicing, annual maintenance contracts, refrigeration, CCTV installation, service areas, and payments." },
      { property: "og:title", content: "Frequently Asked Questions | Cooling Expert" },
      { property: "og:description", content: "Get quick answers about our HVAC services in Pakistan." },
      { property: "og:url", content: "/faqs" },
    ],
    links: [{ rel: "canonical", href: "/faqs" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }),
    }],
  }),
  component: Faqs,
});

const faqs = [
  { q: "Do you offer emergency AC repair?", a: "Yes — we provide 24/7 emergency AC repair across Pakistan. Call or WhatsApp us anytime and a technician will be dispatched." },
  { q: "How often should I service my AC?", a: "For residential ACs we recommend servicing every 3–6 months. Commercial units typically require monthly checks and full deep-cleaning quarterly." },
  { q: "What areas do you serve?", a: "We serve Karachi and major cities across Pakistan. Contact us with your location and we'll confirm the fastest technician available." },
  { q: "Do you install all AC types?", a: "Yes — split, window, floor standing, cassette, central, inverter, and VRF systems. We handle everything from single units to full commercial rollouts." },
  { q: "What does an Annual Maintenance Contract (AMC) include?", a: "Scheduled preventive service visits, priority emergency callouts, discounts on spare parts, chemical cleaning, gas top-up checks, and performance reports." },
  { q: "Do you repair refrigerators and deep freezers?", a: "Yes — residential and commercial refrigeration, cold rooms, ice machines, gas filling, and compressor replacement." },
  { q: "Do you install CCTV systems?", a: "Yes — CCTV, DVR/NVR installation, network cabling, and ongoing maintenance for homes, offices, and commercial premises." },
  { q: "What payment methods do you accept?", a: "We accept cash, bank transfer, and major digital wallets. Invoices are provided for all commercial jobs." },
  { q: "Do you provide warranty on installations?", a: "Yes — all installations carry a service warranty. Terms depend on equipment and scope; details are included in your quotation." },
];

function Faqs() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <>
      <section className="py-20 bg-gradient-to-br from-primary to-primary-glow text-white">
        <div className="container-wide">
          <p className="text-xs font-semibold tracking-[0.25em] uppercase text-white/80">FAQs</p>
          <h1 className="mt-3 text-4xl md:text-5xl font-bold max-w-3xl">Answers to what customers ask most.</h1>
        </div>
      </section>

      <section className="container-wide py-16 max-w-3xl">
        <div className="space-y-3">
          {faqs.map((f, i) => (
            <div key={f.q} className="rounded-xl border border-border bg-card overflow-hidden">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between text-left p-5 hover:bg-secondary/60 transition-colors"
              >
                <span className="font-semibold text-ink">{f.q}</span>
                <ChevronDown className={`w-5 h-5 text-primary transition-transform ${open === i ? "rotate-180" : ""}`} />
              </button>
              {open === i && (
                <div className="px-5 pb-5 text-muted-foreground leading-relaxed">{f.a}</div>
              )}
            </div>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
