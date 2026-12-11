
import { createFileRoute } from "@tanstack/react-router";
import {
  Users,
  UserCheck,
  UserX,
  ShieldCheck,
  Check,
  X,
} from "lucide-react";
import {
  AdminHeader,
  Badge,
  DataTable,
  adminMeta,
} from "@/components/admin/AdminUI";

const users = [
  ["Fred Golden", "fred@rayal.com", "Super-administrateur", "Actif"],
  ["Awa Kossi", "awa@rayal.com", "Administrateur", "Actif"],
  ["Serge Dossou", "serge@rayal.com", "Responsable de contenu", "Actif"],
  ["Nadia Ahouansou", "nadia@rayal.com", "Responsable de contenu", "Inactif"],
];

const perms = [
  "Gérer les contenus",
  "Publier",
  "Supprimer",
  "Gérer les demandes",
  "Gérer les comptes",
  "Paramètres",
];

const roles = [
  ["Super-administrateur", [1, 1, 1, 1, 1, 1]],
  ["Administrateur", [1, 1, 1, 1, 0, 0]],
  ["Responsable de contenu", [1, 0, 0, 0, 0, 0]],
] as const;

export const Route = createFileRoute("/admin/utilisateurs")({
  head: () => adminMeta("Utilisateurs et rôles"),
  component: UtilisateursPage,
});

function UtilisateursPage() {
  const activeUsers = users.filter((user) => user[3] === "Actif");
  const inactiveUsers = users.filter((user) => user[3] === "Inactif");

  const rows = users.map((user) => [
    <div>
      <p className="font-semibold text-foreground">{user[0]}</p>
      <p className="mt-1 text-xs text-muted-foreground">{user[1]}</p>
    </div>,
    <span className="text-sm text-muted-foreground">{user[2]}</span>,
    <Badge v={user[3]} />,
  ]);

  return (
    <>
      <AdminHeader
        title="Utilisateurs & rôles"
        sub="Gérez les comptes et définissez les niveaux d'accès à l'administration."
        action="Nouvel utilisateur"
      />

      <div className="mb-7 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-secondary text-primary">
              <Users className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm text-muted-foreground">Total utilisateurs</p>
              <p className="mt-1 font-display text-2xl font-bold">{users.length}</p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-secondary text-primary">
              <UserCheck className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm text-muted-foreground">Comptes actifs</p>
              <p className="mt-1 font-display text-2xl font-bold">
                {activeUsers.length}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-secondary text-primary">
              <UserX className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm text-muted-foreground">Comptes inactifs</p>
              <p className="mt-1 font-display text-2xl font-bold">
                {inactiveUsers.length}
              </p>
            </div>
          </div>
        </div>
      </div>

      <section className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
        <div className="border-b border-border p-5">
          <h2 className="font-display text-lg font-bold text-foreground">
            Liste des utilisateurs
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Comptes ayant accès à l'espace d'administration.
          </p>
        </div>

        <DataTable
          cols={["Utilisateur", "Rôle attribué", "Statut"]}
          rows={rows}
        />
      </section>

      <section className="mt-9">
        <div className="mb-5">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-secondary text-primary">
              <ShieldCheck className="h-5 w-5" />
            </span>
            <div>
              <h2 className="font-display text-xl font-bold text-foreground">
                Matrice des permissions
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Autorisations associées à chaque rôle.
              </p>
            </div>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-sm">
              <thead className="bg-secondary/60 text-xs uppercase tracking-wide text-muted-foreground">
                <tr>
                  <th className="px-5 py-4 text-left">Rôle</th>
                  {perms.map((permission) => (
                    <th key={permission} className="px-4 py-4 text-center">
                      {permission}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody className="divide-y divide-border">
                {roles.map(([role, values]) => (
                  <tr key={role} className="transition-colors hover:bg-muted/30">
                    <td className="px-5 py-4 font-semibold text-foreground">
                      {role}
                    </td>

                    {values.map((value, index) => (
                      <td key={index} className="px-4 py-4 text-center">
                        <span
                          className={`mx-auto grid h-7 w-7 place-items-center rounded-full ${
                            value
                              ? "bg-secondary text-primary"
                              : "bg-muted text-muted-foreground"
                          }`}
                          title={value ? "Autorisé" : "Non autorisé"}
                        >
                          {value ? (
                            <Check className="h-4 w-4" />
                          ) : (
                            <X className="h-4 w-4" />
                          )}
                        </span>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <p className="mt-4 text-xs text-muted-foreground">
          Cette matrice présente les permissions prévues. Leur application
          réelle devra être assurée par le système d'authentification et le backend.
        </p>
      </section>
    </>
  );
}
