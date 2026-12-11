
import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import {
  Menu,
  X,
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
  Linkedin,
  Facebook,
  Instagram,
} from "lucide-react";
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
    <Link
      to="/"
      className="group flex items-center gap-3"
      aria-label="RAYAL CONSULTING GROUP — Accueil"
    >
      <span
        className={`grid h-11 w-11 place-items-center rounded-xl border-2 border-[#E4A10A] font-display text-2xl font-extrabold shadow-md transition-transform group-hover:scale-105 ${
          light
            ? "bg-white text-[#13226E]"
            : "bg-[#13226E] text-white"
        }`}
      >
        R
      </span>

      <span
        className={`leading-none ${
          light ? "text-white" : "text-[#13226E]"
        }`}
      >
        <span className="block font-display text-xl font-extrabold tracking-tight">
          RAYAL
        </span>

        <span className="mt-1 block text-[0.56rem] font-bold tracking-[0.22em] opacity-70">
          CONSULTING GROUP
        </span>
      </span>
    </Link>
  );
}

export function SiteLayout({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col overflow-hidden bg-white">
      {/* Bandeau supérieur */}
      <div className="bg-[#0A1649] px-5 py-2.5 text-center text-xs font-medium tracking-wide text-white">
        Conseil, ingénierie et développement économique
        <span className="mx-2 text-[#E4A10A]">|</span>
        Bénin · Togo · International
      </div>

      {/* Navigation principale */}
      <header className="sticky top-0 z-40 border-b border-[#13226E]/10 bg-white/95 shadow-sm backdrop-blur-xl">
        <div className="mx-auto flex h-[82px] max-w-7xl items-center justify-between px-5 lg:px-8">
          <Logo />

          <nav
            className="hidden items-center gap-5 xl:flex"
            aria-label="Navigation principale"
          >
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                activeOptions={{ exact: item.to === "/" }}
                className="relative py-3 text-[0.82rem] font-bold text-[#0A1649]/75 transition-colors after:absolute after:bottom-0 after:left-0 after:h-[3px] after:w-0 after:rounded-full after:bg-[#E4A10A] after:transition-all hover:text-[#13226E] hover:after:w-full data-[status=active]:text-[#13226E] data-[status=active]:after:w-full"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              to="/partenaires"
              className="hidden text-sm font-bold text-[#13226E] transition-colors hover:text-[#E4A10A] lg:inline xl:hidden 2xl:inline"
            >
              Partenaires
            </Link>

            <Link
              to="/contact"
              className="hidden items-center gap-2 rounded-full bg-[#E4A10A] px-5 py-3 text-sm font-extrabold text-[#0A1649] shadow-md transition-all hover:-translate-y-0.5 hover:bg-[#F0B52E] hover:shadow-lg sm:inline-flex"
            >
              Nous contacter
              <ArrowUpRight className="h-4 w-4" />
            </Link>

            <button
              type="button"
              className="grid h-11 w-11 place-items-center rounded-xl border border-[#13226E]/10 bg-[#13226E] text-white transition-colors hover:bg-[#0A1649] xl:hidden"
              onClick={() => setOpen(!open)}
              aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
              aria-expanded={open}
            >
              {open ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Navigation mobile */}
        {open && (
          <nav
            className="border-t border-[#E4A10A]/30 bg-white px-5 py-5 shadow-lg xl:hidden"
            aria-label="Navigation mobile"
          >
            <div className="mx-auto grid max-w-7xl gap-1 sm:grid-cols-2">
              {[
                ...nav,
                { to: "/partenaires", label: "Partenaires" } as const,
                { to: "/contact", label: "Contact" } as const,
              ].map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  activeOptions={{ exact: item.to === "/" }}
                  className="rounded-xl border-b border-[#13226E]/5 px-4 py-3 text-sm font-bold text-[#13226E] transition-colors hover:bg-[#EEF0F8] hover:text-[#E4A10A] data-[status=active]:bg-[#EEF0F8] data-[status=active]:text-[#13226E]"
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <div className="mx-auto mt-4 max-w-7xl">
              <Link
                to="/contact"
                onClick={() => setOpen(false)}
                className="flex items-center justify-center gap-2 rounded-full bg-[#E4A10A] px-5 py-3 text-sm font-extrabold text-[#0A1649]"
              >
                Nous contacter
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </nav>
        )}
      </header>

      {/* Contenu principal */}
      <main className="flex-1">{children}</main>

      {/* Pied de page */}
      <footer className="mt-10 bg-[#0A1649] text-white">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_0.8fr_1.2fr] lg:px-8">
          {/* Présentation */}
          <div>
            <Logo light />

            <div className="mt-6 h-1 w-14 rounded-full bg-[#E4A10A]" />

            <p className="mt-5 max-w-sm text-sm leading-7 text-white/70">
              Un groupe multisectoriel qui transforme les idées en projets
              concrets, au service du développement économique régional.
            </p>

            <div className="mt-6 flex gap-3">
              {[Linkedin, Facebook, Instagram].map((Icon, index) => (
                <span
                  key={index}
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-white/5 text-[#E4A10A] transition-colors hover:border-[#E4A10A] hover:bg-[#E4A10A] hover:text-[#0A1649]"
                >
                  <Icon className="h-4 w-4" />
                </span>
              ))}
            </div>
          </div>

          {/* Groupe */}
          <div>
            <p className="mb-6 text-sm font-extrabold uppercase tracking-[0.16em] text-[#E4A10A]">
              Le groupe
            </p>

            <ul className="space-y-4 text-sm text-white/70">
              <li>
                <Link className="transition-colors hover:text-[#E4A10A]" to="/a-propos">
                  À propos
                </Link>
              </li>
              <li>
                <Link className="transition-colors hover:text-[#E4A10A]" to="/poles">
                  Nos pôles
                </Link>
              </li>
              <li>
                <Link className="transition-colors hover:text-[#E4A10A]" to="/realisations">
                  Réalisations
                </Link>
              </li>
              <li>
                <Link className="transition-colors hover:text-[#E4A10A]" to="/actualites">
                  Actualités
                </Link>
              </li>
            </ul>
          </div>

          {/* Informations */}
          <div>
            <p className="mb-6 text-sm font-extrabold uppercase tracking-[0.16em] text-[#E4A10A]">
              Informations
            </p>

            <ul className="space-y-4 text-sm text-white/70">
              <li>
                <Link className="transition-colors hover:text-[#E4A10A]" to="/services">
                  Services
                </Link>
              </li>
              <li>
                <Link className="transition-colors hover:text-[#E4A10A]" to="/partenaires">
                  Partenaires
                </Link>
              </li>
              <li>
                <Link className="transition-colors hover:text-[#E4A10A]" to="/mentions-legales">
                  Mentions & confidentialité
                </Link>
              </li>
              <li>
                <Link className="transition-colors hover:text-[#E4A10A]" to="/connexion">
                  Espace administration
                </Link>
              </li>
            </ul>
          </div>

          {/* Coordonnées */}
          <div>
            <p className="mb-6 text-sm font-extrabold uppercase tracking-[0.16em] text-[#E4A10A]">
              Nous trouver
            </p>

            <ul className="space-y-5 text-sm text-white/70">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#E4A10A]" />
                <span>{contact.address}</span>
              </li>

              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 shrink-0 text-[#E4A10A]" />
                <span>{contact.email}</span>
              </li>

              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 shrink-0 text-[#E4A10A]" />
                <span>WhatsApp {contact.whatsapp}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-white/10 px-5 py-6 text-center text-xs text-white/50">
          © 2026 RAYAL CONSULTING GROUP — Tous droits réservés
          <span className="mx-2 text-[#E4A10A]">•</span>
          Vos projets, notre expertise.
        </div>
      </footer>
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  intro,
  image = images.architecture,
  imageAlt = "Architecture d'entreprise contemporaine",
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  image?: string;
  imageAlt?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-[#0A1649]">
      {/* Motif graphique discret */}
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(228,161,10,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(228,161,10,0.12) 1px, transparent 1px)",
          backgroundSize: "54px 54px",
        }}
      />

      <div className="pointer-events-none absolute -right-32 -top-40 h-96 w-96 rounded-full border border-[#E4A10A]/20" />
      <div className="pointer-events-none absolute -right-20 -top-28 h-72 w-72 rounded-full border border-[#E4A10A]/20" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 md:grid-cols-[1.15fr_0.85fr] md:py-24 lg:px-8">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#E4A10A]">
            {eyebrow}
          </p>

          <div className="mt-5 h-1 w-16 rounded-full bg-[#E4A10A]" />

          <h1 className="mt-6 max-w-3xl text-balance font-display text-4xl font-extrabold leading-[1.08] text-white md:text-5xl lg:text-6xl">
            {title}
          </h1>

          {intro && (
            <p className="mt-7 max-w-xl text-base leading-8 text-white/75 md:text-lg">
              {intro}
            </p>
          )}
        </div>

        <div className="relative">
          <div className="absolute -inset-3 rounded-[2rem] border border-[#E4A10A]/40" />

          <img
            src={image}
            alt={imageAlt}
            className="relative aspect-[4/3] w-full rounded-[1.75rem] object-cover shadow-2xl md:aspect-[5/4]"
          />

          <div className="absolute -bottom-5 -left-5 rounded-2xl border-b-4 border-[#E4A10A] bg-white px-6 py-4 shadow-xl">
            <p className="font-display text-2xl font-extrabold text-[#13226E]">
              Rayal
            </p>
            <p className="text-xs font-semibold text-slate-500">
              L'expertise en action
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Section({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      className={`mx-auto max-w-7xl px-5 py-16 md:py-20 lg:px-8 ${className}`}
    >
      {children}
    </section>
  );
}

export const meta = (title: string, description: string) => ({
  meta: [
    { title: `${title} — RAYAL CONSULTING GROUP` },
    { name: "description", content: description },
    { property: "og:title", content: `${title} — RAYAL CONSULTING GROUP` },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ],
});
