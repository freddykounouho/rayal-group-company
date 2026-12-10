import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, MapPin, Phone, CheckCircle2, Send, Clock3 } from "lucide-react";
import { SiteLayout, PageHero, Section, meta } from "@/components/site/SiteLayout";
import { contact } from "@/lib/data";
import { images } from "@/lib/images";

export const Route = createFileRoute("/contact")({
  head: () => meta("Contact", "Contactez Rayal Group Company pour toute demande d'information ou de prestation."),
  component: Page,
});

const field = "w-full rounded-2xl border bg-background px-4 py-3.5 text-sm outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-primary focus:ring-2 focus:ring-primary/10";

function Page() {
  const [sent, setSent] = useState(false);
  return (
    <SiteLayout>
      <PageHero eyebrow="Contact" title="Donnons vie à votre prochain projet" intro="Une question, un besoin ou une idée à structurer ? Notre équipe vous répond et vous oriente vers les bonnes expertises." image={images.office} imageAlt="Bureaux professionnels lumineux" />
      <Section className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="space-y-5">
          <div className="rounded-[1.75rem] bg-secondary/65 p-7">
            <p className="eyebrow">Nos coordonnées</p><h2 className="mt-4 text-3xl">Parlons directement</h2>
            <div className="mt-7 space-y-6">
              {[[MapPin, "Adresse", contact.address], [Mail, "E-mail", contact.email], [Phone, "WhatsApp", contact.whatsapp]].map(([I, l, v]) => {
                const Icon = I as typeof Mail;
                return <div key={l as string} className="flex gap-4"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-card text-primary shadow-card"><Icon className="h-5 w-5" /></span><div><p className="text-xs font-semibold text-muted-foreground">{l as string}</p><p className="mt-1 text-sm font-bold">{v as string}</p></div></div>;
              })}
            </div>
            <div className="mt-7 flex items-center gap-3 border-t border-primary/10 pt-5 text-xs text-muted-foreground"><Clock3 className="h-4 w-4 text-primary" />Réponse sous 1 à 2 jours ouvrés</div>
          </div>
          <div className="relative overflow-hidden rounded-[1.75rem]"><img src={images.architecture} alt="Quartier d'affaires contemporain" className="h-56 w-full object-cover" /><div className="absolute inset-x-4 bottom-4 rounded-2xl bg-card/95 p-4 shadow-card backdrop-blur"><p className="flex items-center gap-2 text-sm font-bold"><MapPin className="h-4 w-4 text-primary" />Agoè Minamadou, Lomé</p></div></div>
        </div>
        {sent ? (
          <div className="grid min-h-[500px] place-items-center rounded-[1.75rem] border bg-card p-12 text-center shadow-card"><div><span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-secondary text-primary"><CheckCircle2 className="h-10 w-10" /></span><h2 className="mt-6 text-4xl">Merci pour votre message</h2><p className="mt-4 max-w-md leading-7 text-muted-foreground">Votre demande a bien été prise en compte. Notre équipe reviendra vers vous rapidement.</p><button onClick={() => setSent(false)} className="mt-7 rounded-full border px-5 py-2.5 text-sm font-bold text-primary">Envoyer un autre message</button></div></div>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="grid gap-5 rounded-[1.75rem] border bg-card p-6 shadow-card sm:grid-cols-2 md:p-9">
            <div className="sm:col-span-2"><p className="eyebrow">Votre demande</p><h2 className="mt-3 text-3xl">Comment pouvons-nous vous aider ?</h2></div>
            <label className="space-y-2 text-sm font-semibold"><span>Nom et prénom *</span><input required placeholder="Votre nom complet" className={field} /></label>
            <label className="space-y-2 text-sm font-semibold"><span>Adresse e-mail *</span><input required type="email" placeholder="vous@entreprise.com" className={field} /></label>
            <label className="space-y-2 text-sm font-semibold"><span>Téléphone</span><input placeholder="Votre numéro" className={field} /></label>
            <label className="space-y-2 text-sm font-semibold"><span>Type de demande</span><select className={field}><option>Demande d'information</option><option>Demande de devis</option><option>Partenariat</option><option>Autre</option></select></label>
            <label className="space-y-2 text-sm font-semibold sm:col-span-2"><span>Votre message *</span><textarea required rows={6} placeholder="Décrivez votre projet ou votre besoin…" className={field} /></label>
            <label className="flex gap-3 text-xs leading-5 text-muted-foreground sm:col-span-2"><input type="checkbox" required className="mt-1 accent-primary" /> J'accepte que mes données soient utilisées pour traiter ma demande.</label>
            <button className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-bold text-primary-foreground shadow-card sm:col-span-2 sm:justify-self-start">Envoyer le message <Send className="h-4 w-4" /></button>
          </form>
        )}
      </Section>
    </SiteLayout>
  );
}
