import { Compass, Radio, Ship, Wheat, Building2, Truck, type LucideIcon } from "lucide-react";
import { images } from "@/lib/images";

export type Pole = { n: number; slug: string; name: string; icon: LucideIcon; tagline: string; description: string; domains: string[]; image: string };

export const poles: Pole[] = [
  { n: 1, slug: "ingenierie-conseil", name: "Ingénierie et conseil", icon: Compass, tagline: "Penser, structurer, financer les projets.", description: "Accompagnement stratégique, ingénierie financière et pilotage de projets pour les institutions, collectivités et entreprises.", domains: ["Ingénierie et conseil", "Finances et recherche de financement", "Développement local, rural et urbain", "Ressources humaines", "Projets et gestion de projets", "Recouvrement"], image: images.strategy },
  { n: 2, slug: "communication-numerique", name: "Communication audiovisuelle et digitale", icon: Radio, tagline: "Connecter et rendre visible.", description: "Stratégie de marque, réseaux de télécommunication et solutions logicielles sur mesure.", domains: ["Communication et marketing", "Télécommunications et réseaux", "Logiciels et solutions numériques"], image: images.digital },
  { n: 3, slug: "commerce-international", name: "Commerce international", icon: Ship, tagline: "Relier les marchés.", description: "Import-export et représentation commerciale entre l'Afrique de l'Ouest et le reste du monde.", domains: ["Import-export", "Représentation commerciale"], image: images.commerce },
  { n: 4, slug: "agriculture-industrie", name: "Agriculture et industrie", icon: Wheat, tagline: "Produire et transformer localement.", description: "Production agricole et transformation agro-industrielle pour valoriser les filières locales.", domains: ["Agriculture", "Agro-industrie"], image: images.agriculture },
  { n: 5, slug: "infrastructures-immobilier", name: "Infrastructures et immobilier", icon: Building2, tagline: "Bâtir durablement.", description: "Immobilier, travaux publics, génie civil et entretien des bâtiments et espaces verts.", domains: ["Immobilier", "Travaux publics", "Bâtiments et génie civil", "Entretien des bâtiments et espaces verts"], image: images.infrastructure },
  { n: 6, slug: "logistique-services", name: "Logistique et services", icon: Truck, tagline: "Faire circuler, accueillir, protéger.", description: "Transport, gestion de flottes, hôtellerie, location et sécurité incendie.", domains: ["Transport", "Gestion des parcs automobiles", "Hôtellerie et tourisme", "Location", "Sécurité incendie"], image: images.logistics },
];

export const domains = poles.flatMap((p) => p.domains.map((d) => ({ name: d, pole: p })))
  .map((d, i) => ({ ...d, n: i + 1 }));

export const services = [
  { title: "Étude de faisabilité", pole: "Ingénierie et conseil", desc: "Analyse technique, financière et réglementaire de votre projet avant engagement.", image: images.strategy },
  { title: "Montage de dossiers de financement", pole: "Ingénierie et conseil", desc: "Identification des bailleurs et préparation des dossiers de demande.", image: images.engineering },
  { title: "Identité visuelle & campagnes", pole: "Communication audiovisuelle et digitale", desc: "Création de marque, supports print et campagnes digitales.", image: images.heroTeam },
  { title: "Développement d'applications", pole: "Communication audiovisuelle et digitale", desc: "Sites web, plateformes métier et applications mobiles.", image: images.digital },
  { title: "Sourcing & import", pole: "Commerce international", desc: "Recherche de fournisseurs, négociation et suivi logistique.", image: images.commerce },
  { title: "Construction clé en main", pole: "Infrastructures et immobilier", desc: "De la conception à la livraison de vos bâtiments.", image: images.infrastructure },
  { title: "Gestion de flotte", pole: "Logistique et services", desc: "Suivi, maintenance et optimisation de vos véhicules.", image: images.logistics },
  { title: "Audit sécurité incendie", pole: "Logistique et services", desc: "Diagnostic et mise en conformité, avec partenaires agréés.", image: images.office },
];

export const news = [
  { slug: "lancement-site", title: "RAYAL CONSULTING GROUP lance sa nouvelle plateforme", date: "12 nov. 2026", cat: "Institutionnel", excerpt: "Une vitrine unique pour présenter nos six pôles et vingt-deux domaines d'activité.", image: images.office },
  { slug: "partenariat-agro", title: "Nouveau partenariat dans la filière agro-industrielle", date: "28 oct. 2026", cat: "Partenariat", excerpt: "Un accord pour accompagner la transformation locale des produits agricoles.", image: images.agroIndustry },
  { slug: "forum-lome", title: "Participation au forum économique de Lomé", date: "05 oct. 2026", cat: "Événement", excerpt: "Nos équipes ont présenté l'offre d'ingénierie et de conseil du groupe.", image: images.strategy },
  { slug: "chantier-agoe", title: "Démarrage d'un chantier à Agoè", date: "18 sept. 2026", cat: "Projet", excerpt: "Construction d'un bâtiment administratif de deux niveaux.", image: images.infrastructure },
];

export const partners = ["Partenaire Alpha", "Banque Ouest", "AgroSahel", "TechBénin", "Port Autonome", "BTP Plus", "Cabinet Juris", "FireSafe Afrique"];

export const projects = [
  { title: "Schéma de développement communal", place: "Région Maritime, Togo", year: "2025", pole: "Ingénierie et conseil", image: images.strategy },
  { title: "Plateforme de gestion RH", place: "Cotonou, Bénin", year: "2025", pole: "Communication audiovisuelle et digitale", image: images.digital },
  { title: "Bâtiment administratif R+1", place: "Agoè, Lomé", year: "2026", pole: "Infrastructures et immobilier", image: images.architecture },
  { title: "Unité de transformation de manioc", place: "Kpalimé, Togo", year: "2024", pole: "Agriculture et industrie", image: images.agroIndustry },
  { title: "Gestion de flotte de 40 véhicules", place: "Lomé, Togo", year: "2025", pole: "Logistique et services", image: images.logistics },
  { title: "Importation d'équipements agricoles", place: "Port de Lomé", year: "2024", pole: "Commerce international", image: images.commerce },
];

export const messages = [
  { name: "Koffi Mensah", email: "k.mensah@mail.tg", subject: "Demande de devis — construction", date: "24 nov. 2026", status: "Nouveau" },
  { name: "Aïcha Diallo", email: "a.diallo@mail.bj", subject: "Financement de projet agricole", date: "23 nov. 2026", status: "En cours" },
  { name: "Jean Agbodjan", email: "jean.a@mail.tg", subject: "Partenariat import-export", date: "21 nov. 2026", status: "Traité" },
  { name: "Mariam Sow", email: "m.sow@mail.com", subject: "Site web pour mon entreprise", date: "20 nov. 2026", status: "Nouveau" },
  { name: "Paul Houngbo", email: "p.houngbo@mail.bj", subject: "Audit sécurité incendie", date: "18 nov. 2026", status: "Archivé" },
];

export const contact = { email: "Rayal.GC@gmail.com", whatsapp: "+229 67 07 29 69", address: "Agoè Minamadou, Lomé — Togo" };
