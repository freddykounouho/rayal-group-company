import { createFileRoute } from "@tanstack/react-router";
import { AdminHeader, Badge, DataTable, adminMeta } from "@/components/admin/AdminUI";
import { messages } from "@/lib/data";

export const Route = createFileRoute("/admin/messages")({
  head: () => adminMeta("Demandes de contact"),
  component: () => (
    <>
      <AdminHeader title="Demandes de contact" sub="Consulter, traiter et archiver les messages" action="" />
      <DataTable cols={["Expéditeur", "Objet", "Date", "Statut"]} rows={messages.map((m) => [<div><p className="font-semibold">{m.name}</p><p className="text-xs text-muted-foreground">{m.email}</p></div>, m.subject, m.date, <Badge v={m.status} />])} />
    </>
  ),
});
