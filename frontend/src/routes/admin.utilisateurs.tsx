import { createFileRoute } from "@tanstack/react-router";
import { AdminHeader, Badge, DataTable, adminMeta } from "@/components/admin/AdminUI";

const users = [["Fred Golden", "fred@rayal.com", "Super-administrateur", "Actif"], ["Awa Kossi", "awa@rayal.com", "Administrateur", "Actif"], ["Serge Dossou", "serge@rayal.com", "Responsable de contenu", "Actif"], ["Nadia Ahouansou", "nadia@rayal.com", "Responsable de contenu", "Inactif"]];
const perms = ["Gérer les contenus", "Publier", "Supprimer", "Gérer les demandes", "Gérer les comptes", "Paramètres"];
const roles = [["Super-administrateur", [1, 1, 1, 1, 1, 1]], ["Administrateur", [1, 1, 1, 1, 0, 0]], ["Responsable de contenu", [1, 0, 0, 0, 0, 0]]] as const;

export const Route = createFileRoute("/admin/utilisateurs")({
  head: () => adminMeta("Utilisateurs et rôles"),
  component: () => (
    <>
      <AdminHeader title="Utilisateurs & rôles" sub="Créer, désactiver et attribuer des permissions" action="Nouvel utilisateur" />
      <DataTable cols={["Nom", "E-mail", "Rôle", "Statut"]} rows={users.map((u) => [<span className="font-semibold">{u[0]}</span>, u[1], u[2], <Badge v={u[3]!} />])} />
      <h2 className="mb-4 mt-10 text-2xl">Matrice des permissions</h2>
      <div className="overflow-x-auto rounded-md border bg-card">
        <table className="w-full text-sm"><thead className="bg-muted/60 text-xs uppercase tracking-wider text-muted-foreground"><tr><th className="px-4 py-3 text-left">Rôle</th>{perms.map((p) => <th key={p} className="px-4 py-3">{p}</th>)}</tr></thead>
          <tbody className="divide-y">{roles.map(([r, v]) => <tr key={r}><td className="px-4 py-3 font-semibold">{r}</td>{v.map((x, i) => <td key={i} className="px-4 py-3 text-center"><input type="checkbox" defaultChecked={!!x} /></td>)}</tr>)}</tbody></table>
      </div>
    </>
  ),
});
