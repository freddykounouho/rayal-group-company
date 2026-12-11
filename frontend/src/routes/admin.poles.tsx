
import { createFileRoute } from "@tanstack/react-router";
import {
  Layers3,
  Grid3x3,
  ArrowUpDown,
} from "lucide-react";
import {
  AdminHeader,
  Badge,
  DataTable,
  adminMeta,
} from "@/components/admin/AdminUI";
import { poles } from "@/lib/data";

export const Route = createFileRoute("/admin/poles")({
  head: () => adminMeta("Pôles"),
  component: PolesPage,
});

function PolesPage() {
  const totalDomains = poles.reduce(
    (total, pole) => total + pole.domains.length,
    0
  );

  const rows = poles.map((pole) => [
    <span className="font-display text-lg font-bold text-primary">
      {String(pole.n).padStart(2, "0")}
    </span>,
    <div>
      <p className="font-semibold text-foreground">{pole.name}</p>
      <p className="mt-1 text-xs text-muted-foreground">
        Pôle de RAYAL CONSULTING GROUP
      </p>
    </div>,
    <span className="font-semibold">{pole.domains.length}</span>,
    <Badge v="Publié" />,
  ]);

  return (
    <>
      <AdminHeader
        title="Gestion des pôles"
        sub="Organisez les six pôles stratégiques de RAYAL CONSULTING GROUP."
        action="Nouveau pôle"
      />

      <div className="mb-7 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-secondary text-primary">
              <Layers3 className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm text-muted-foreground">Pôles enregistrés</p>
              <p className="mt-1 font-display text-2xl font-bold">
                {poles.length}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-secondary text-primary">
              <Grid3x3 className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm text-muted-foreground">Domaines associés</p>
              <p className="mt-1 font-display text-2xl font-bold">
                {totalDomains}
              </p>
            </div>
          </div>
        </div>
      </div>

      <section className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border p-5">
          <div>
            <h2 className="font-display text-lg font-bold text-foreground">
              Liste des pôles
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Les pôles actuellement enregistrés sur le site.
            </p>
          </div>

          <span className="flex items-center gap-2 text-xs text-muted-foreground">
            <ArrowUpDown className="h-4 w-4" />
            Ordre d'affichage
          </span>
        </div>

        <DataTable
          cols={["Ordre", "Nom du pôle", "Domaines", "Statut"]}
          rows={rows}
        />
      </section>

      <p className="mt-4 text-xs text-muted-foreground">
        La création, la modification, la suppression et le réordonnancement
        des pôles nécessiteront leur connexion au backend.
      </p>
    </>
  );
}
