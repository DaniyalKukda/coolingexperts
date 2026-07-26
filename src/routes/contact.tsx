import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { Mail, MapPin, MessageCircle, Phone, Send, Facebook, Navigation } from "lucide-react";
import { site, serviceCategories } from "@/data/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Cooling Expert — Book HVAC Service in Pakistan" },
      { name: "description", content: "Book professional AC repair, HVAC service, or maintenance in Pakistan. Call, WhatsApp, or send us a message — 24/7 emergency support available." },
      { property: "og:title", content: "Contact Cooling Expert" },
      { property: "og:description", content: "Call, WhatsApp, or email to book your service." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: Contact,
});

const schema = z.object({
  name: z.string().trim().min(2, "Name is too short").max(80),
  phone: z.string().trim().min(7, "Enter a valid phone").max(20),
  email: z.string().trim().email("Enter a valid email").max(120),
  service: z.string().min(1, "Please choose a service"),
  message: z.string().trim().min(10, "Please share a few details").max(1000),
});

function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", service: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const r = schema.safeParse(form);
    if (!r.success) {
      const errs: Record<string, string> = {};
      r.error.issues.forEach((i) => { errs[i.path[0] as string] = i.message; });
      setErrors(errs);
      return;
    }
    setErrors({});
    const text = `Hello Cooling Expert,%0A%0AName: ${encodeURIComponent(form.name)}%0APhone: ${encodeURIComponent(form.phone)}%0AEmail: ${encodeURIComponent(form.email)}%0AService: ${encodeURIComponent(form.service)}%0A%0A${encodeURIComponent(form.message)}`;
    window.open(`${site.whatsappHref}?text=${text}`, "_blank");
    setSent(true);
  };

  return (
    <>
      <section className="py-20 bg-gradient-to-br from-primary to-primary-glow text-white">
        <div className="container-wide">
          <p className="text-xs font-semibold tracking-[0.25em] uppercase text-white/80">Contact</p>
          <h1 className="mt-3 text-4xl md:text-5xl font-bold max-w-3xl">Book a service or request a free quote.</h1>
          <p className="mt-4 max-w-2xl text-white/85">We respond within minutes — 24/7 for emergencies.</p>
        </div>
      </section>

      <section className="container-wide py-16 grid gap-10 lg:grid-cols-5">
        <div className="lg:col-span-2 space-y-4">
          <a href={site.phoneHref} className="flex items-start gap-4 p-5 rounded-2xl border border-border bg-card hover:shadow-[var(--shadow-card)] transition-shadow">
            <div className="w-11 h-11 rounded-lg bg-primary/10 text-primary flex items-center justify-center"><Phone className="w-5 h-5" /></div>
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Call us</div>
              <div className="font-semibold text-ink text-lg">{site.phone}</div>
            </div>
          </a>
          <a href={site.whatsappHref} target="_blank" rel="noopener noreferrer" className="flex items-start gap-4 p-5 rounded-2xl border border-border bg-card hover:shadow-[var(--shadow-card)] transition-shadow">
            <div className="w-11 h-11 rounded-lg bg-whatsapp/15 text-whatsapp flex items-center justify-center"><MessageCircle className="w-5 h-5" /></div>
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">WhatsApp</div>
              <div className="font-semibold text-ink text-lg">{site.whatsapp}</div>
            </div>
          </a>
          {site.emails.map((e) => (
            <a key={e} href={`mailto:${e}`} className="flex items-start gap-4 p-5 rounded-2xl border border-border bg-card hover:shadow-[var(--shadow-card)] transition-shadow">
              <div className="w-11 h-11 rounded-lg bg-primary/10 text-primary flex items-center justify-center"><Mail className="w-5 h-5" /></div>
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Email</div>
                <div className="font-semibold text-ink break-all">{e}</div>
              </div>
            </a>
          ))}
          <div className="flex items-start gap-4 p-5 rounded-2xl border border-border bg-card">
            <div className="w-11 h-11 rounded-lg bg-primary/10 text-primary flex items-center justify-center"><MapPin className="w-5 h-5" /></div>
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Address</div>
              <div className="font-medium text-ink">{site.address}</div>
              <a href={site.mapDirections} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 mt-2 text-sm font-semibold text-primary">
                <Navigation className="w-4 h-4" /> Get Directions
              </a>
            </div>
          </div>
          <a href={site.facebook} target="_blank" rel="noopener noreferrer" className="flex items-start gap-4 p-5 rounded-2xl border border-border bg-card hover:shadow-[var(--shadow-card)] transition-shadow">
            <div className="w-11 h-11 rounded-lg bg-primary/10 text-primary flex items-center justify-center"><Facebook className="w-5 h-5" /></div>
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Follow us</div>
              <div className="font-semibold text-ink">Facebook</div>
            </div>
          </a>
        </div>

        <form onSubmit={submit} noValidate className="lg:col-span-3 rounded-3xl bg-card border border-border p-8 md:p-10 shadow-[var(--shadow-card)]">
          <h2 className="text-2xl font-bold text-ink">Send us a message</h2>
          <p className="mt-1 text-sm text-muted-foreground">We'll reply promptly via WhatsApp or email.</p>

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <Field label="Name" name="name" value={form.name} error={errors.name} onChange={(v) => setForm({ ...form, name: v })} />
            <Field label="Phone" name="phone" type="tel" value={form.phone} error={errors.phone} onChange={(v) => setForm({ ...form, phone: v })} />
            <div className="sm:col-span-2">
              <Field label="Email" name="email" type="email" value={form.email} error={errors.email} onChange={(v) => setForm({ ...form, email: v })} />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-ink mb-1.5">Service</label>
              <select
                value={form.service}
                onChange={(e) => setForm({ ...form, service: e.target.value })}
                className="w-full px-4 py-3 rounded-lg border border-input bg-background focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
              >
                <option value="">Select a service…</option>
                {serviceCategories.map((c) => <option key={c.title} value={c.title}>{c.title}</option>)}
              </select>
              {errors.service && <p className="mt-1 text-xs text-destructive">{errors.service}</p>}
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-ink mb-1.5">Message</label>
              <textarea
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full px-4 py-3 rounded-lg border border-input bg-background focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none resize-y"
                placeholder="Tell us about the issue, address, and any preferred time…"
              />
              {errors.message && <p className="mt-1 text-xs text-destructive">{errors.message}</p>}
            </div>
          </div>

          <button type="submit" className="btn-primary mt-6 w-full sm:w-auto">
            <Send className="w-4 h-4" /> Send via WhatsApp
          </button>
          {sent && <p className="mt-4 text-sm text-primary font-medium">Opening WhatsApp with your message…</p>}
        </form>
      </section>

      <section className="container-wide pb-20">
        <div className="rounded-3xl overflow-hidden border border-border shadow-[var(--shadow-card)] aspect-[16/9]">
          <iframe
            src={site.mapEmbed}
            title="Cooling Expert location on Google Maps"
            className="w-full h-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </>
  );
}

function Field({
  label, name, value, error, onChange, type = "text",
}: { label: string; name: string; value: string; error?: string; onChange: (v: string) => void; type?: string }) {
  return (
    <div>
      <label htmlFor={name} className="block text-sm font-medium text-ink mb-1.5">{label}</label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-4 py-3 rounded-lg border border-input bg-background focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
      />
      {error && <p className="mt-1 text-xs text-destructive">{error}</p>}
    </div>
  );
}
