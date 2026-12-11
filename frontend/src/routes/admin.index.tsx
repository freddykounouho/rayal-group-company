
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Inbox,
  Newspaper,
  Grid3x3,
  Briefcase,
  ArrowUpRight,
  TrendingUp,
  Clock3,
  FileText,
} from "lucide-react";
import {
  AdminHeader,
  Badge,
  adminMeta,
} from "@/components/admin/AdminUI";
import { messages, news } from "@/lib/data";

export const Route = createFileRoute("/admin/")({
  head: () => adminMeta("Tableau de bord"),
  component: Dash,
});

function Dash() {
  const stats = [
    {
      icon: Inbox,
      label: "Demandes reçues",
      value: "48",
      detail: "+6 cette semaine",
    },
    {
      icon: Newspaper,
      label: "Actualités publiées",
      value: "12",
      detail: "2 brouillons",
    },
    {
      icon: Grid3x3,
      label: "Domaines publiés",
      value: "22 / 22",
      detail: "6 pôles",
    },
    {
      icon: Briefcase,
      label: "Services actifs",
      value: "8",
      detail: "1 en attente",
    },
  ] as const;

  return (
    <>
      <AdminHeader
        title="Tableau de bord"
        sub="Vue d'ensemble du site et de vos contenus"
      />

      {/* Indicateurs */}
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(({ icon: Icon, label, value, detail }) => (
          <div
            key={label}
            className="group rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#E4A10A]/50 hover:shadow-lg"
          >
            <div className="flex items-center justify-between">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#13226E]/5 text-[#13226E] transition-colors group-hover:bg-[#13226E] group-hover:text-[#E4A10A]">
                <Icon className="h-5 w-5" />
              </span>

              <TrendingUp className="h-4 w-4 text-[#E4A10A]" />
            </div>

            <p className="mt-6 text-3xl font-bold tracking-tight text-[#0A1649] md:text-4xl">
              {value}
            </p>

            <p className="mt-2 text-sm font-bold text-[#13226E]">
              {label}
            </p>

            <p className="mt-2 text-xs text-slate-500">{detail}</p>
          </div>
        ))}
      </div>

      {/* Activité récente */}
      <div className="mt-9 grid gap-6 xl:grid-cols-2">
        {/* Demandes */}
        <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.15em] text-[#E4A10A]">
                Messages
              </span>
              <h2 className="mt-2 text-xl font-bold text-[#13226E]">
                Dernières demandes
              </h2>
            </div>

            <Link
              to="/admin/messages"
              className="inline-flex items-center gap-1 text-sm font-bold text-[#13226E] transition-colors hover:text-[#E4A10A]"
            >
              Tout voir
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <ul className="divide-y divide-slate-100 px-6">
            {messages.slice(0, 4).map((message) => (
              <li
                key={message.email}
                className="flex items-center justify-between gap-3 py-5"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#13226E]/5 text-sm font-bold text-[#13226E]">
                    {message.name[0]}
                  </span>

                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-[#0A1649]">
                      {message.name}
                    </p>
                    <p className="mt-1 truncate text-xs text-slate-500">
                      {message.subject}
                    </p>
                  </div>
                </div>

                <Badge v={message.status} />
              </li>
            ))}
          </ul>

          {messages.length === 0 && (
            <div className="p-10 text-center">
              <Inbox className="mx-auto h-8 w-8 text-slate-300" />
              <p className="mt-3 text-sm text-slate-500">
                Aucune demande pour le moment.
              </p>
            </div>
          )}
        </section>

        {/* Actualités */}
        <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.15em] text-[#E4A10A]">
                Publications
              </span>
              <h2 className="mt-2 text-xl font-bold text-[#13226E]">
                Actualités récentes
              </h2>
            </div>

            <Link
              to="/admin/actualites"
              className="inline-flex items-center gap-1 text-sm font-bold text-[#13226E] transition-colors hover:text-[#E4A10A]"
            >
              Tout voir
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <ul className="divide-y divide-slate-100 px-6">
            {news.slice(0, 5).map((article) => (
              <li
                key={article.slug}
                className="flex items-center gap-4 py-4"
              >
                <img
                  src={article.image}
                  alt=""
                  className="h-14 w-16 shrink-0 rounded-xl object-cover"
                />

                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold text-[#0A1649]">
                    {article.title}
                  </p>
                  <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
                    <Clock3 className="h-3 w-3" />
                    {article.date}
                  </p>
                </div>

                <Badge v="Publié" />
              </li>
            ))}
          </ul>

          {news.length === 0 && (
            <div className="p-10 text-center">
              <FileText className="mx-auto h-8 w-8 text-slate-300" />
              <p className="mt-3 text-sm text-slate-500">
                Aucune actualité publiée.
              </p>
            </div>
          )}
        </section>
      </div>
    </>
  );
}
