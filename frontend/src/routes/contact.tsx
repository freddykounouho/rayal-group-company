
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  Mail,
  MapPin,
  Phone,
  CheckCircle2,
  Send,
  Clock3,
  MessageCircle,
} from "lucide-react";
import {
  SiteLayout,
  PageHero,
  Section,
  meta,
} from "@/components/site/SiteLayout";
import { contact } from "@/lib/data";
import { images } from "@/lib/images";

export const Route = createFileRoute("/contact")({
  head: () =>
    meta(
      "Contact",
      "Contactez Rayal Group Company pour toute demande d'information ou de prestation."
    ),
  component: Page,
});

const field =
  "w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm text-[#0A1649] outline-none transition-all placeholder:text-slate-400 focus:border-[#13226E] focus:ring-2 focus:ring-[#13226E]/10";

function Page() {
  const [sent, setSent] = useState(false);

  const contactItems = [
    { icon: MapPin, label: "Adresse", value: contact.address },
    { icon: Mail, label: "E-mail", value: contact.email },
    { icon: Phone, label: "WhatsApp", value: contact.whatsapp },
  ];

  return (
    <SiteLayout>
      <PageHero
        eyebrow="Contactez-nous"
        title="Donnons vie à votre prochain projet"
        intro="Une question, un besoin ou une idée à structurer ? Notre équipe vous répond et vous oriente vers les bonnes expertises."
        image={images.office}
        imageAlt="Bureaux professionnels lumineux"
      />

      <Section className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
        {/* Coordonnées */}
        <div className="space-y-6">
          <div className="rounded-[1.75rem] bg-[#0A1649] p-7 text-white md:p-8">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#E4A10A]">
              Restons en contact
            </span>

            <h2 className="mt-4 text-3xl font-bold">
              Parlons directement
            </h2>

            <p className="mt-3 text-sm leading-7 text-white/70">
              Notre équipe est disponible pour répondre à vos questions
              et vous accompagner dans vos projets.
            </p>

            <div className="mt-8 space-y-7">
              {contactItems.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white/10 text-[#E4A10A]">
                    <Icon className="h-5 w-5" />
                  </span>

                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-white/55">
                      {label}
                    </p>
                    <p className="mt-1 break-words text-sm font-bold text-white">
                      {value}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex items-center gap-3 border-t border-white/10 pt-6 text-xs text-white/65">
              <Clock3 className="h-4 w-4 shrink-0 text-[#E4A10A]" />
              Réponse sous 1 à 2 jours ouvrés
            </div>
          </div>

          {/* Localisation */}
          <div className="relative overflow-hidden rounded-[1.75rem]">
            <img
              src={images.architecture}
              alt="Quartier d'affaires contemporain"
              className="h-64 w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#0A1649]/65 to-transparent" />

            <div className="absolute inset-x-4 bottom-4 rounded-2xl bg-white p-4 shadow-lg">
              <p className="flex items-center gap-2 text-sm font-bold text-[#13226E]">
                <MapPin className="h-4 w-4 text-[#E4A10A]" />
                Agoè Minamadou, Lomé
              </p>
            </div>
          </div>
        </div>

        {/* Formulaire et confirmation */}
        {sent ? (
          <div className="grid min-h-[500px] place-items-center rounded-[1.75rem] border border-slate-200 bg-white p-8 text-center shadow-sm md:p-12">
            <div>
              <span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-[#E4A10A]/15 text-[#13226E]">
                <CheckCircle2 className="h-10 w-10" />
              </span>

              <h2 className="mt-6 text-3xl font-bold text-[#13226E] md:text-4xl">
                Merci pour votre message !
              </h2>

              <p className="mx-auto mt-4 max-w-md leading-7 text-muted-foreground">
                Votre demande a bien été prise en compte. Notre équipe
                reviendra vers vous rapidement.
              </p>

              <button
                onClick={() => setSent(false)}
                className="mt-8 rounded-full bg-[#13226E] px-7 py-3 text-sm font-bold text-white transition-colors hover:bg-[#0A1649]"
              >
                Envoyer un autre message
              </button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
            className="grid gap-5 rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm sm:grid-cols-2 md:p-9"
          >
            <div className="sm:col-span-2">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#E4A10A]">
                Votre demande
              </span>

              <h2 className="mt-3 text-3xl font-bold leading-tight text-[#13226E]">
                Comment pouvons-nous vous aider ?
              </h2>

              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                Remplissez le formulaire ci-dessous. Les champs marqués
                d'un astérisque sont obligatoires.
              </p>
            </div>

            <label className="space-y-2 text-sm font-semibold text-[#0A1649]">
              <span>Nom et prénom *</span>
              <input
                required
                name="name"
                placeholder="Votre nom complet"
                className={field}
              />
            </label>

            <label className="space-y-2 text-sm font-semibold text-[#0A1649]">
              <span>Adresse e-mail *</span>
              <input
                required
                name="email"
                type="email"
                placeholder="vous@entreprise.com"
                className={field}
              />
            </label>

            <label className="space-y-2 text-sm font-semibold text-[#0A1649]">
              <span>Téléphone</span>
              <input
                name="phone"
                type="tel"
                placeholder="Votre numéro"
                className={field}
              />
            </label>

            <label className="space-y-2 text-sm font-semibold text-[#0A1649]">
              <span>Type de demande</span>
              <select name="subject" className={field}>
                <option>Demande d'information</option>
                <option>Demande de devis</option>
                <option>Partenariat</option>
                <option>Autre</option>
              </select>
            </label>

            <label className="space-y-2 text-sm font-semibold text-[#0A1649] sm:col-span-2">
              <span>Votre message *</span>
              <textarea
                required
                name="message"
                rows={6}
                placeholder="Décrivez votre projet ou votre besoin…"
                className={field}
              />
            </label>

            <label className="flex gap-3 text-xs leading-5 text-muted-foreground sm:col-span-2">
              <input
                type="checkbox"
                required
                className="mt-1 accent-[#13226E]"
              />
              <span>
                J'accepte que mes données soient utilisées pour traiter
                ma demande.
              </span>
            </label>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-3 rounded-full bg-[#E4A10A] px-7 py-3.5 text-sm font-bold text-[#0A1649] transition-colors hover:bg-[#13226E] hover:text-white sm:col-span-2 sm:justify-self-start"
            >
              Envoyer le message
              <Send className="h-4 w-4" />
            </button>
          </form>
        )}
      </Section>
    </SiteLayout>
  );
}
