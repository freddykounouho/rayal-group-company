import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, LockKeyhole } from "lucide-react";
import { Logo } from "@/components/site/SiteLayout";
import { adminMeta } from "@/components/admin/AdminUI";
import { images } from "@/lib/images";

export const Route = createFileRoute("/connexion")({ head: () => adminMeta("Connexion"), component: Login });

function Login() {
  const nav = useNavigate();
  const f = "w-full rounded-2xl border bg-background px-4 py-3.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/10";
  return (
    <div className="grid min-h-screen bg-background lg:grid-cols-[1.05fr_0.95fr]">
      <div className="relative hidden overflow-hidden lg:block">
        <img src={images.architecture} alt="Architecture contemporaine" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-primary/75" />
        <div className="relative flex h-full flex-col justify-between p-12 text-primary-foreground">
          <Logo light />
          <div className="max-w-xl rounded-[2rem] border border-primary-foreground/20 bg-primary/35 p-8 backdrop-blur-md"><p className="text-xs font-bold uppercase tracking-[0.2em] opacity-80">Espace administration</p><h1 className="mt-5 text-5xl font-medium leading-tight">Vos contenus, gérés simplement.</h1><p className="mt-5 leading-7 opacity-80">Pilotez les pages, les actualités et les demandes reçues depuis un espace unique.</p></div>
          <p className="text-xs opacity-70">Accès réservé aux utilisateurs autorisés.</p>
        </div>
      </div>
      <div className="grid place-items-center p-6 md:p-12">
        <form onSubmit={(e) => { e.preventDefault(); nav({ to: "/admin" }); }} className="w-full max-w-md rounded-[2rem] border bg-card p-7 shadow-soft md:p-10">
          <div className="mb-8 lg:hidden"><Logo /></div>
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-secondary text-primary"><LockKeyhole className="h-5 w-5" /></span>
          <h2 className="mt-6 text-4xl">Bienvenue</h2><p className="mt-3 text-sm leading-6 text-muted-foreground">Connectez-vous à votre espace d'administration.</p>
          <div className="mt-8 space-y-5">
            <label className="block space-y-2 text-sm font-semibold"><span>Adresse e-mail</span><input type="email" placeholder="Adresse e-mail" className={f} defaultValue="admin@rayal.com" /></label>
            <label className="block space-y-2 text-sm font-semibold"><span>Mot de passe</span><input type="password" placeholder="Mot de passe" className={f} defaultValue="motdepasse" /></label>
            <div className="flex justify-between gap-3 text-xs"><label className="flex items-center gap-2 text-muted-foreground"><input type="checkbox" className="accent-primary" /> Se souvenir de moi</label><button type="button" className="font-bold text-primary">Mot de passe oublié ?</button></div>
            <button className="w-full rounded-full bg-primary py-3.5 text-sm font-bold text-primary-foreground shadow-card">Se connecter</button>
          </div>
          <Link to="/" className="mt-7 flex items-center justify-center gap-2 text-sm font-semibold text-muted-foreground hover:text-primary"><ArrowLeft className="h-4 w-4" /> Retour au site</Link>
        </form>
      </div>
    </div>
  );
}
