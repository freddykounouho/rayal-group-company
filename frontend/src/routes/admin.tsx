import { createFileRoute, Link, Outlet } from "@tanstack/react-router";
import { LayoutDashboard, Layers, Grid3x3, Briefcase, Newspaper, Handshake, FolderKanban, Inbox, Users, Settings, LogOut, ExternalLink } from "lucide-react";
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

export const Route = createFileRoute("/admin")({ component: AdminLayout });

function AdminLayout() {
  return (
    <div className="flex min-h-screen bg-muted/45">
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r bg-card p-5 md:flex">
        <Logo />
        <nav className="mt-10 flex-1 space-y-1 overflow-y-auto">
          {items.map((i) => (
            <Link key={i.to} to={i.to} activeOptions={{ exact: i.to === "/admin" }} className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-muted-foreground hover:bg-secondary hover:text-primary data-[status=active]:bg-secondary data-[status=active]:font-bold data-[status=active]:text-primary">
              <i.icon className="h-4 w-4" />{i.label}
            </Link>
          ))}
        </nav>
        <Link to="/connexion" className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-muted-foreground hover:bg-muted"><LogOut className="h-4 w-4" />Déconnexion</Link>
      </aside>
      <div className="min-w-0 flex-1">
        <header className="flex min-h-20 items-center justify-between gap-4 border-b bg-card px-5 py-3 md:px-8">
          <div className="md:hidden"><Logo /></div>
          <Link to="/" className="hidden items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-primary md:flex"><ExternalLink className="h-4 w-4" /> Voir le site</Link>
          <div className="flex items-center gap-3"><div className="hidden text-right text-sm sm:block"><p className="font-bold">Fred Golden</p><p className="text-xs text-muted-foreground">Super-administrateur</p></div><div className="grid h-10 w-10 place-items-center rounded-full bg-primary text-sm font-bold text-primary-foreground">FG</div></div>
        </header>
        <nav className="flex gap-2 overflow-x-auto border-b bg-card px-5 py-3 md:hidden">{items.map((i) => <Link key={i.to} to={i.to} activeOptions={{ exact: i.to === "/admin" }} className="whitespace-nowrap rounded-full bg-muted px-4 py-2 text-xs font-semibold data-[status=active]:bg-primary data-[status=active]:text-primary-foreground">{i.label}</Link>)}</nav>
        <main className="p-5 md:p-8"><Outlet /></main>
      </div>
    </div>
  );
}
