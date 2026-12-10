import { createFileRoute, Link } from "@tanstack/react-router";
import { Inbox, Newspaper, Grid3x3, Briefcase, ArrowUpRight } from "lucide-react";
import { AdminHeader, Badge, adminMeta } from "@/components/admin/AdminUI";
import { messages, news } from "@/lib/data";

export const Route = createFileRoute("/admin/")({ head: () => adminMeta("Tableau de bord"), component: Dash });

function Dash() {
  const stats = [[Inbox, "Demandes reçues", "48", "+6 cette semaine"], [Newspaper, "Actualités publiées", "12", "2 brouillons"], [Grid3x3, "Domaines publiés", "22 / 22", "6 pôles"], [Briefcase, "Services actifs", "8", "1 en attente"]] as const;
  return (
    <>
      <AdminHeader title="Tableau de bord" sub="Vue d'ensemble du site et de vos contenus" />
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(([I, l, v, s]) => (
          <div key={l} className="rounded-3xl border bg-card p-6 shadow-card"><span className="grid h-11 w-11 place-items-center rounded-2xl bg-secondary text-primary"><I className="h-5 w-5" /></span><p className="mt-5 font-display text-4xl">{v}</p><p className="mt-1 text-sm font-semibold">{l}</p><p className="mt-2 text-xs text-muted-foreground">{s}</p></div>
        ))}
      </div>
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border bg-card p-6 shadow-card">
          <div className="flex items-center justify-between"><h2 className="text-2xl">Dernières demandes</h2><Link to="/admin/messages" className="flex items-center gap-1 text-sm font-bold text-primary">Tout voir <ArrowUpRight className="h-4 w-4" /></Link></div>
          <ul className="mt-4 divide-y">{messages.slice(0, 4).map((m) => <li key={m.email} className="flex items-center justify-between gap-3 py-4"><div><p className="text-sm font-bold">{m.name}</p><p className="mt-1 text-xs text-muted-foreground">{m.subject}</p></div><Badge v={m.status} /></li>)}</ul>
        </div>
        <div className="rounded-3xl border bg-card p-6 shadow-card">
          <div className="flex items-center justify-between"><h2 className="text-2xl">Actualités récentes</h2><Link to="/admin/actualites" className="flex items-center gap-1 text-sm font-bold text-primary">Tout voir <ArrowUpRight className="h-4 w-4" /></Link></div>
          <ul className="mt-4 divide-y">{news.map((n) => <li key={n.slug} className="flex items-center gap-4 py-3"><img src={n.image} alt="" className="h-12 w-14 rounded-xl object-cover" /><div className="min-w-0 flex-1"><p className="truncate text-sm font-bold">{n.title}</p><p className="mt-1 text-xs text-muted-foreground">{n.date}</p></div><Badge v="Publié" /></li>)}</ul>
        </div>
      </div>
    </>
  );
}
