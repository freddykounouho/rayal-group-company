import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { Menu, X, Mail, Phone, MapPin, ArrowUpRight, Linkedin, Facebook, Instagram } from "lucide-react";
import { contact } from "@/lib/data";
import { images } from "@/lib/images";

const nav = [
  { to: "/", label: "Accueil" },
  { to: "/a-propos", label: "À propos" },
  { to: "/poles", label: "Nos pôles" },
  { to: "/domaines", label: "Domaines" },
  { to: "/services", label: "Services" },
  { to: "/realisations", label: "Réalisations" },
  { to: "/actualites", label: "Actualités" },
] as const;

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-3" aria-label="Rayal Group Company — Accueil">
      <span className={`grid h-10 w-10 place-items-center rounded-xl font-display text-xl font-semibold shadow-card ${light ? "bg-card text-primary" : "bg-primary text-primary-foreground"}`}>R</span>
      <span className={`leading-none ${light ? "text-primary-foreground" : "text-foreground"}`}>
        <span className="block font-display text-xl font-semibold tracking-tight">RAYAL</span>
        <span className="mt-1 block text-[0.56rem] font-bold tracking-[0.24em] opacity-65">GROUP COMPANY</span>
      </span>
    </Link>
  );
}

export function SiteLayout({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="flex min-h-screen flex-col overflow-hidden">
      <div className="bg-primary px-5 py-2 text-center text-xs font-medium text-primary-foreground">
        Conseil, ingénierie et développement économique — Bénin · Togo · International
      </div>
      <header className="sticky top-0 z-40 border-b border-border/70 bg-background/95 backdrop-blur-xl">
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 lg:px-8">
          <Logo />
          <nav className="hidden items-center gap-5 xl:flex" aria-label="Navigation principale">
            {nav.map((n) => (
              <Link key={n.to} to={n.to} activeOptions={{ exact: n.to === "/" }} className="relative py-2 text-[0.82rem] font-semibold text-muted-foreground transition-colors after:absolute after:inset-x-0 after:bottom-0 after:mx-auto after:h-0.5 after:w-0 after:rounded-full after:bg-primary after:transition-all hover:text-primary hover:after:w-full data-[status=active]:text-primary data-[status=active]:after:w-full">
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <Link to="/partenaires" className="hidden text-sm font-semibold text-muted-foreground hover:text-primary lg:inline xl:hidden 2xl:inline">Partenaires</Link>
            <Link to="/contact" className="hidden items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground shadow-card transition-transform hover:-translate-y-0.5 sm:inline-flex">Nous contacter <ArrowUpRight className="h-4 w-4" /></Link>
            <button className="grid h-10 w-10 place-items-center rounded-full bg-secondary text-secondary-foreground xl:hidden" onClick={() => setOpen(!open)} aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}>{open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}</button>
          </div>
        </div>
        {open && (
          <nav className="border-t bg-card px-5 py-4 shadow-soft xl:hidden" aria-label="Navigation mobile">
            <div className="mx-auto grid max-w-7xl gap-1 sm:grid-cols-2">
              {[...nav, { to: "/partenaires", label: "Partenaires" } as const, { to: "/contact", label: "Contact" } as const].map((n) => (
                <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="rounded-xl px-4 py-3 text-sm font-semibold hover:bg-secondary">{n.label}</Link>
              ))}
            </div>
          </nav>
        )}
      </header>
      <main className="flex-1">{children}</main>
      <footer className="mt-10 bg-secondary/70">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_0.8fr_1.2fr] lg:px-8">
          <div>
            <Logo />
            <p className="mt-5 max-w-sm text-sm leading-7 text-muted-foreground">Un groupe multisectoriel qui transforme les idées en projets concrets, au service du développement économique régional.</p>
            <div className="mt-6 flex gap-2">
              {[Linkedin, Facebook, Instagram].map((Icon, i) => <span key={i} className="grid h-9 w-9 place-items-center rounded-full border bg-card text-primary"><Icon className="h-4 w-4" /></span>)}
            </div>
          </div>
          <div>
            <p className="eyebrow mb-5">Le groupe</p>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><Link className="hover:text-primary" to="/a-propos">À propos</Link></li><li><Link className="hover:text-primary" to="/poles">Nos pôles</Link></li><li><Link className="hover:text-primary" to="/realisations">Réalisations</Link></li><li><Link className="hover:text-primary" to="/actualites">Actualités</Link></li>
            </ul>
          </div>
          <div>
            <p className="eyebrow mb-5">Informations</p>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><Link className="hover:text-primary" to="/services">Services</Link></li><li><Link className="hover:text-primary" to="/partenaires">Partenaires</Link></li><li><Link className="hover:text-primary" to="/mentions-legales">Mentions & confidentialité</Link></li><li><Link className="hover:text-primary" to="/connexion">Espace administration</Link></li>
            </ul>
          </div>
          <div>
            <p className="eyebrow mb-5">Nous trouver</p>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li className="flex gap-3"><MapPin className="h-4 w-4 shrink-0 text-primary" />{contact.address}</li>
              <li className="flex gap-3"><Mail className="h-4 w-4 shrink-0 text-primary" />{contact.email}</li>
              <li className="flex gap-3"><Phone className="h-4 w-4 shrink-0 text-primary" />WhatsApp {contact.whatsapp}</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-primary/10 py-5 text-center text-xs text-muted-foreground">© 2026 Rayal Group Company — Tous droits réservés</div>
      </footer>
    </div>
  );
}

export function PageHero({ eyebrow, title, intro, image = images.architecture, imageAlt = "Architecture d'entreprise contemporaine" }: { eyebrow: string; title: string; intro?: string; image?: string; imageAlt?: string }) {
  return (
    <section className="bg-hero">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-14 md:grid-cols-[1.15fr_0.85fr] md:py-20 lg:px-8">
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="mt-5 max-w-3xl text-balance text-4xl font-medium leading-[1.08] md:text-5xl lg:text-6xl">{title}</h1>
          {intro && <p className="mt-6 max-w-xl text-base leading-8 text-muted-foreground md:text-lg">{intro}</p>}
        </div>
        <div className="relative">
          <div className="absolute -inset-3 rounded-[2rem] border border-primary/10" />
          <img src={image} alt={imageAlt} className="relative aspect-[4/3] w-full rounded-[1.75rem] object-cover shadow-soft md:aspect-[5/4]" />
          <div className="absolute -bottom-4 -left-4 rounded-2xl bg-card px-5 py-4 shadow-card">
            <p className="font-display text-2xl text-primary">Rayal</p><p className="text-xs font-semibold text-muted-foreground">L'expertise en action</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Section({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`mx-auto max-w-7xl px-5 py-16 md:py-20 lg:px-8 ${className}`}>{children}</section>;
}

export const meta = (title: string, description: string) => ({
  meta: [
    { title: `${title} — Rayal Group Company` },
    { name: "description", content: description },
    { property: "og:title", content: `${title} — Rayal Group Company` },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ],
});
