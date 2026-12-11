
import { createFileRoute } from "@tanstack/react-router";
import {
  Grid3x3,
  CheckCircle2,
  FileEdit,
} from "lucide-react";
import {
  AdminHeader,
  Badge,
  DataTable,
  adminMeta,
} from "@/components/admin/AdminUI";
import { domains } from "@/lib/data";

export const Route = createFileRoute("/admin/domaines")({
  head: () => adminMeta("Domaines"),
  component: DomainesPage,
});

function DomainesPage() {
  const publishedDomains = domains.filter((domain) => domain.n % 7 !== 0);
  const draftDomains = domains.filter((domain) => domain.n % 7 === 0);

  const rows = domains.map((domain) => [
    <span className="font-display text-lg font-bold text-primary">
      {String(domain.n).padStart(2, "0")}
    </span>,
    <span className="font-semibold text-foreground">{domain.name}</span>,
    <span className="text-sm text-muted-foreground">{domain.pole.name}</span>,
    <Badge v={domain.n % 7 === 0 ? "Brouillon" : "Publié"} />,
  ]);

  return (
    <>
      <AdminHeader
        title="Gestion des domaines"
        sub="Consultez et organisez les domaines d'activité de chaque pôle."
        action="Nouveau domaine"
      />

      <div className="mb-7 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-secondary text-primary">
              <Grid3x3 className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm text-muted-foreground">Total des domaines</p>
              <p className="mt-1 font-display text-2xl font-bold">
                {domains.length}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-secondary text-primary">
              <CheckCircle2 className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm text-muted-foreground">Domaines publiés</p>
              <p className="mt-1 font-display text-2xl font-bold">
                {publishedDomains.length}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-secondary text-primary">
              <FileEdit className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm text-muted-foreground">Brouillons</p>
              <p className="mt-1 font-display text-2xl font-bold">
                {draftDomains.length}
              </p>
            </div>
          </div>
        </div>
      </div>

      <section className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
        <div className="border-b border-border p-5">
          <h2 className="font-display text-lg font-bold text-foreground">
            Liste des domaines
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Chaque domaine est associé à son pôle de rattachement.
          </p>
        </div>

        <DataTable
          cols={["N°", "Nom du domaine", "Pôle de rattachement", "Statut"]}
          rows={rows}
        />
      </section>

      <p className="mt-4 text-xs text-muted-foreground">
        La création, la modification, la suppression et la publication des
        domaines seront connectées au backend.
      </p>
    </>
  );
}
