
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowLeft,
  LockKeyhole,
  Eye,
  EyeOff,
  ShieldCheck,
  Mail,
} from "lucide-react";
import { Logo } from "@/components/site/SiteLayout";
import { adminMeta } from "@/components/admin/AdminUI";
import { images } from "@/lib/images";

export const Route = createFileRoute("/connexion")({
  head: () => adminMeta("Connexion"),
  component: Login,
});

function Login() {
  const nav = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [loading, setLoading] = useState(false);
const [errorMessage, setErrorMessage] = useState("");

  const field =
    "w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm text-[#0A1649] outline-none transition-all placeholder:text-slate-400 focus:border-[#13226E] focus:ring-2 focus:ring-[#13226E]/10";

  return (
    <div className="grid min-h-screen bg-slate-50 lg:grid-cols-[1.05fr_0.95fr]">
      {/* Partie visuelle */}
      <div className="relative hidden overflow-hidden lg:block">
        <img
          src={images.architecture}
          alt="Architecture contemporaine"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-[#0A1649]/85" />

        <div className="relative flex h-full flex-col justify-between p-12 text-white xl:p-16">
          <Logo light />

          <div className="max-w-xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#E4A10A]">
              <ShieldCheck className="h-4 w-4" />
              Espace administration
            </span>

            <h1 className="mt-7 text-5xl font-bold leading-tight xl:text-6xl">
              Vos contenus,
              <span className="block text-[#E4A10A]">
                gérés simplement.
              </span>
            </h1>

            <p className="mt-6 max-w-lg text-base leading-8 text-white/75">
              Pilotez les pages, les actualités et les demandes reçues
              depuis un espace unique.
            </p>

            <div className="mt-10 h-1 w-20 rounded-full bg-[#E4A10A]" />
          </div>

          <p className="text-xs text-white/60">
            Accès réservé aux utilisateurs autorisés.
          </p>
        </div>
      </div>

      {/* Formulaire */}
      <div className="grid place-items-center p-6 md:p-12">
        <form
         onSubmit={async (e) => {
  e.preventDefault();

  if (loading) return;

  setLoading(true);
  setErrorMessage("");

  const formData = new FormData(e.currentTarget);

  const email = formData.get("email");
  const password = formData.get("password");

  try {
    const response = await fetch(
      "http://localhost:5000/api/auth/login",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          email,
          password,
          remember,
        }),
      }
    );

    const result = await response.json();

    if (!response.ok) {
      setErrorMessage(
        result.message || "Identifiants incorrects."
      );
      return;
    }

    nav({ to: "/admin" });
  } catch {
    setErrorMessage(
      "Impossible de contacter le serveur. Vérifiez votre connexion."
    );
  } finally {
    setLoading(false);
  }
}}
          className="w-full max-w-md rounded-[2rem] border border-slate-200 bg-white p-7 shadow-xl shadow-slate-200/50 md:p-10"
        >
          <div className="mb-9 lg:hidden">
            <Logo />
          </div>

          <div className="grid h-14 w-14 place-items-center rounded-2xl bg-[#13226E] text-[#E4A10A]">
            <LockKeyhole className="h-6 w-6" />
          </div>

          <span className="mt-7 block text-xs font-bold uppercase tracking-[0.2em] text-[#E4A10A]">
            Accès sécurisé
          </span>

          <h2 className="mt-3 text-4xl font-bold text-[#13226E]">
            Bienvenue
          </h2>

          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            Connectez-vous à votre espace d'administration RAYAL CONSULTING GROUP.
            {errorMessage && (
  <div
    role="alert"
    className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
  >
    {errorMessage}
  </div>
)}
          </p>

          <div className="mt-8 space-y-5">
            <label className="block space-y-2 text-sm font-semibold text-[#0A1649]">
              <span>Adresse e-mail</span>

              <div className="relative">
                <Mail className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

                <input
                  required
                  type="email"
                  name="email"
                  placeholder="votre@entreprise.com"
                  autoComplete="username"
                  className={`${field} pl-11`}
                />
              </div>
            </label>

            <label className="block space-y-2 text-sm font-semibold text-[#0A1649]">
              <span>Mot de passe</span>

              <div className="relative">
                <input
                  required
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Votre mot de passe"
                  autoComplete="current-password"
                  className={`${field} pr-12`}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={
                    showPassword
                      ? "Masquer le mot de passe"
                      : "Afficher le mot de passe"
                  }
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition-colors hover:text-[#13226E]"
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5" />
                  ) : (
                    <Eye className="h-5 w-5" />
                  )}
                </button>
              </div>
            </label>

            <div className="flex items-center justify-between gap-3">
              <label className="flex items-center gap-2 text-xs text-muted-foreground">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="accent-[#13226E]"
                />
                Se souvenir de moi
              </label>
            </div>

            <button
              type="submit" disabled={loading}
              className="w-full rounded-full bg-[#13226E] py-4 text-sm font-bold text-white shadow-lg shadow-[#13226E]/15 transition-all hover:bg-[#0A1649]"
            >
              {loading ? "Connexion en cours..." : "Se connecter"}
            </button>
          </div>

          <div className="mt-8 border-t border-slate-100 pt-6">
            <Link
              to="/"
              className="flex items-center justify-center gap-2 text-sm font-semibold text-slate-500 transition-colors hover:text-[#13226E]"
            >
              <ArrowLeft className="h-4 w-4" />
              Retour au site
            </Link>
          </div>

          <p className="mt-6 text-center text-[11px] text-slate-400">
            RAYAL CONSULTING GROUP · Espace réservé
          </p>
        </form>
      </div>
    </div>
  );
}
