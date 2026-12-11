
import { createFileRoute } from "@tanstack/react-router";
import {
  BriefcaseBusiness,
  CheckCircle2,
  FileEdit,
} from "lucide-react";
import {
  AdminHeader,
  Badge,
  DataTable,
  adminMeta,
} from "@/components/admin/AdminUI";
import { services } from "@/lib/data";

export const Route = createFileRoute("/admin/services")({
  head: () => adminMeta("Services"),
  component: ServicesPage,
});

function ServicesPage() {
  const publishedServices = services.filter((_, index) => index !== 7);
  const draftServices = services.filter((_, index) => index === 7);

  const rows = services.map((service, index) => [
    <span className="font-semibold text-foreground">
      {service.title}
    </span>,
    <span className="text-sm text-muted-foreground">
      {service.pole}
    </span>,
    <Badge v={index === 7 ? "Brouillon" : "Publié"} />,
  ]);

  return (
    <>
      <AdminHeader
        title="Gestion des services"
        sub="Consultez et organisez les offres et prestations de Rayal Group Company."
        action="Nouveau service"
      />

      <div className="mb-7 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-secondary text-primary">
              <BriefcaseBusiness className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm text-muted-foreground">Total des services</p>
              <p className="mt-1 font-display text-2xl font-bold">
                {services.length}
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
              <p className="text-sm text-muted-foreground">Services publiés</p>
              <p className="mt-1 font-display text-2xl font-bold">
                {publishedServices.length}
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
                {draftServices.length}
              </p>
            </div>
          </div>
        </div>
      </div>

      <section className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
        <div className="border-b border-border p-5">
          <h2 className="font-display text-lg font-bold text-foreground">
            Liste des services
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Les prestations proposées par les différents pôles.
          </p>
        </div>

        <DataTable
          cols={["Nom du service", "Pôle de rattachement", "Statut"]}
          rows={rows}
        />
      </section>

      <p className="mt-4 text-xs text-muted-foreground">
        La création, la modification, la suppression et la publication des
        services seront connectées au backend.
      </p>
    </>
  );
}
