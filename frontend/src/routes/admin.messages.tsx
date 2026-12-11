
import { createFileRoute } from "@tanstack/react-router";
import {
  Inbox,
  MailCheck,
  Clock3,
} from "lucide-react";
import {
  AdminHeader,
  Badge,
  DataTable,
  adminMeta,
} from "@/components/admin/AdminUI";
import { messages } from "@/lib/data";

export const Route = createFileRoute("/admin/messages")({
  head: () => adminMeta("Demandes de contact"),
  component: MessagesPage,
});

function MessagesPage() {
  const pendingMessages = messages.filter(
    (message) => message.status !== "Traité"
  );

  const processedMessages = messages.filter(
    (message) => message.status === "Traité"
  );

  const rows = messages.map((message) => [
    <div className="min-w-0">
      <p className="font-semibold text-foreground">{message.name}</p>
      <p className="mt-1 text-xs text-muted-foreground">
        {message.email}
      </p>
    </div>,
    <span className="text-sm text-foreground">{message.subject}</span>,
    <span className="whitespace-nowrap text-sm text-muted-foreground">
      {message.date}
    </span>,
    <Badge v={message.status} />,
  ]);

  return (
    <>
      <AdminHeader
        title="Demandes de contact"
        sub="Consultez les messages envoyés depuis le formulaire de contact."
        action=""
      />

      <div className="mb-7 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-secondary text-primary">
              <Inbox className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm text-muted-foreground">Total des demandes</p>
              <p className="mt-1 font-display text-2xl font-bold">
                {messages.length}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-secondary text-primary">
              <Clock3 className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm text-muted-foreground">À traiter</p>
              <p className="mt-1 font-display text-2xl font-bold">
                {pendingMessages.length}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-secondary text-primary">
              <MailCheck className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm text-muted-foreground">Traitées</p>
              <p className="mt-1 font-display text-2xl font-bold">
                {processedMessages.length}
              </p>
            </div>
          </div>
        </div>
      </div>

      <section className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
        <div className="border-b border-border p-5">
          <h2 className="font-display text-lg font-bold text-foreground">
            Liste des demandes
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Historique des messages reçus depuis le site.
          </p>
        </div>

        <DataTable
          cols={["Expéditeur", "Objet", "Date de réception", "Statut"]}
          rows={rows}
        />
      </section>

      <p className="mt-4 text-xs text-muted-foreground">
        La consultation détaillée, le changement de statut et l'archivage
        des messages seront connectés au backend.
      </p>
    </>
  );
}
