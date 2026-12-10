import type { ReactNode } from "react";
import { Plus, Pencil, Eye, Trash2, Search } from "lucide-react";

export function AdminHeader({ title, sub, action }: { title: string; sub?: string; action?: string }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div><h1 className="text-4xl font-medium">{title}</h1>{sub && <p className="mt-2 text-sm text-muted-foreground">{sub}</p>}</div>
      {action && <button className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-bold text-primary-foreground shadow-card"><Plus className="h-4 w-4" />{action}</button>}
    </div>
  );
}

const tone: Record<string, string> = {
  Publié: "bg-success/15 text-success", Actif: "bg-success/15 text-success", Traité: "bg-success/15 text-success",
  Brouillon: "bg-muted text-muted-foreground", Archivé: "bg-muted text-muted-foreground", Inactif: "bg-muted text-muted-foreground",
  Nouveau: "bg-secondary text-primary", "En cours": "bg-accent text-accent-foreground",
};
export function Badge({ v }: { v: string }) {
  return <span className={`rounded-full px-3 py-1.5 text-xs font-bold ${tone[v] ?? "bg-secondary"}`}>{v}</span>;
}

export function DataTable({ cols, rows }: { cols: string[]; rows: ReactNode[][] }) {
  return (
    <div className="overflow-hidden rounded-3xl border bg-card shadow-card">
      <div className="flex items-center gap-3 border-b px-5 py-4"><Search className="h-4 w-4 text-muted-foreground" /><input placeholder="Rechercher…" className="flex-1 bg-transparent text-sm outline-none" /></div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-muted/60 text-left text-xs uppercase tracking-wider text-muted-foreground">
            <tr>{cols.map((c) => <th key={c} className="px-5 py-4 font-bold">{c}</th>)}<th className="px-5 py-4 text-right">Actions</th></tr>
          </thead>
          <tbody className="divide-y">
            {rows.map((r, i) => (
              <tr key={i} className="hover:bg-secondary/30">
                {r.map((c, j) => <td key={j} className="px-5 py-4">{c}</td>)}
                <td className="px-5 py-4"><div className="flex justify-end gap-1 text-muted-foreground">{[Eye, Pencil, Trash2].map((I, k) => <button key={k} aria-label={["Voir", "Modifier", "Supprimer"][k]} className="rounded-full p-2 hover:bg-secondary hover:text-primary"><I className="h-4 w-4" /></button>)}</div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export const adminMeta = (t: string) => ({ meta: [{ title: `${t} — Administration Rayal` }, { name: "description", content: `Administration : ${t}` }, { property: "og:title", content: `${t} — Administration Rayal` }, { property: "og:description", content: `Administration : ${t}` }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }, { name: "robots", content: "noindex" }] });
