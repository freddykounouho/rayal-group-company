
import { createFileRoute, Link, Outlet } from "@tanstack/react-router";
import {
  LayoutDashboard,
  Layers,
  Grid3x3,
  Briefcase,
  Newspaper,
  Handshake,
  FolderKanban,
  Inbox,
  Users,
  Settings,
  LogOut,
  ExternalLink,
  Menu,
  X,
  ShieldCheck,
} from "lucide-react";
import { useState } from "react";
import { Logo } from "@/components/site/SiteLayout";

const items = [
  { to: "/admin", label: "Tableau de bord", icon: LayoutDashboard },
  { to: "/admin/poles", label: "Pôles", icon: Layers },
  { to: "/admin/domaines", label: "Domaines", icon: Grid3x3 },
  { to: "/admin/services", label: "Services", icon: Briefcase },
  { to: "/admin/actualites", label: "Actualités", icon: Newspaper },
  { to: "/admin/partenaires", label: "Partenaires", icon: Handshake },
  { to: "/admin/realisations", label: "Réalisations", icon: FolderKanban },
  { to: "/admin/messages", label: "Demandes de contact", icon: Inbox },
  { to: "/admin/utilisateurs", label: "Utilisateurs & rôles", icon: Users },
  { to: "/admin/parametres", label: "Paramètres", icon: Settings },
] as const;

export const Route = createFileRoute("/admin")({
  component: AdminLayout,
});

function AdminLayout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Barre latérale desktop */}
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-slate-200 bg-white p-5 md:flex">
        <Logo />

        <div className="mt-9 flex items-center gap-2 px-3">
          <ShieldCheck className="h-4 w-4 text-[#E4A10A]" />
          <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">
            Administration
          </span>
        </div>

        <nav className="mt-4 flex-1 space-y-1 overflow-y-auto">
          {items.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.to}
                to={item.to}
                activeOptions={{ exact: item.to === "/admin" }}
                className="group flex items-center gap-3 rounded-xl border-l-[3px] border-transparent px-3 py-3 text-sm font-medium text-slate-500 transition-all hover:bg-slate-50 hover:text-[#13226E] data-[status=active]:border-[#E4A10A] data-[status=active]:bg-[#13226E]/5 data-[status=active]:font-bold data-[status=active]:text-[#13226E]"
              >
                <Icon className="h-[18px] w-[18px] shrink-0 transition-colors group-hover:text-[#E4A10A] group-data-[status=active]:text-[#E4A10A]" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <Link
          to="/connexion"
          className="mt-4 flex items-center gap-3 rounded-xl border-t border-slate-100 px-3 py-4 text-sm font-semibold text-slate-500 transition-colors hover:bg-red-50 hover:text-red-600"
        >
          <LogOut className="h-4 w-4" />
          Déconnexion
        </Link>
      </aside>

      {/* Contenu principal */}
      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-30 flex min-h-[76px] items-center justify-between gap-4 border-b border-slate-200 bg-white/95 px-5 py-3 backdrop-blur-md md:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={
                mobileMenuOpen
                  ? "Fermer le menu"
                  : "Ouvrir le menu"
              }
              aria-expanded={mobileMenuOpen}
              className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 text-[#13226E] md:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>

            <div className="md:hidden">
              <Logo />
            </div>

            <Link
              to="/"
              className="hidden items-center gap-2 text-sm font-semibold text-slate-500 transition-colors hover:text-[#13226E] md:flex"
            >
              <ExternalLink className="h-4 w-4" />
              Voir le site
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden text-right text-sm sm:block">
              <p className="font-bold text-[#0A1649]">Fred Golden</p>
              <p className="text-xs text-slate-500">
                Super-administrateur
              </p>
            </div>

            <div className="grid h-10 w-10 place-items-center rounded-full bg-[#13226E] text-sm font-bold text-[#E4A10A]">
              FG
            </div>
          </div>
        </header>

        {/* Navigation mobile */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 top-[76px] z-20 bg-white p-5 md:hidden">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.16em] text-slate-400">
              Menu administration
            </p>

            <nav className="space-y-1">
              {items.map((item) => {
                const Icon = item.icon;

                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    activeOptions={{ exact: item.to === "/admin" }}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-slate-600 transition-colors hover:bg-slate-50 hover:text-[#13226E] data-[status=active]:bg-[#13226E]/5 data-[status=active]:text-[#13226E]"
                  >
                    <Icon className="h-5 w-5 text-[#E4A10A]" />
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <Link
              to="/connexion"
              className="mt-5 flex items-center gap-3 border-t border-slate-100 px-4 py-5 text-sm font-semibold text-red-600"
            >
              <LogOut className="h-5 w-5" />
              Déconnexion
            </Link>
          </div>
        )}

        <main className="p-5 md:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
