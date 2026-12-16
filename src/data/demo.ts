// Données fictives de la démo : état initial, modifiable ici. Rien n'est réel.
// L'état vivant (partagé entre les profils) est dans ./store.ts.

export type Profile = "ouvrier" | "chef" | "securite" | "conducteur";

export const profiles: Record<Profile, { name: string; role: string; home: string }> = {
  ouvrier: { name: "Ahmed", role: "Ouvrier", home: "/ouvrier" },
  chef: { name: "Sophie", role: "Chef de chantier", home: "/chef" },
  securite: { name: "Marc", role: "Responsable sécurité / RH", home: "/securite" },
  conducteur: { name: "Thomas", role: "Conducteur de travaux", home: "/conducteur" },
};

// Date du jour de la démo : sert à repérer les retards (échéances dépassées).
export const TODAY = "2026-12-16";
export const TODAY_BE = TODAY.split("-").reverse().join("/");

// Chantier de Sophie, Ahmed et Marc. Thomas supervise tous les chantiers.
export const MAIN_SITE = "s1";

export const site = {
  name: "Rénovation immeuble Bruxelles",
  address: "Rue de la Loi 42, 1000 Bruxelles",
  date: "Mardi 16 décembre 2026",
};

export type Team = { id: string; name: string; site: string; leader: string; specialty: string }; // leader : id ouvrier

const teams: Team[] = [
  { id: "go", name: "Gros œuvre", site: "s1", leader: "w2", specialty: "Maçonnerie, structure" },
  { id: "el", name: "Électricité", site: "s1", leader: "w5", specialty: "Électricité" },
  { id: "fi", name: "Finitions", site: "s1", leader: "w9", specialty: "Plâtrerie, peinture, carrelage" },
  { id: "g2", name: "Gros œuvre Liège", site: "s2", leader: "w13", specialty: "Fondations, béton" },
  { id: "to", name: "Toiture", site: "s2", leader: "w17", specialty: "Charpente, couverture" },
  { id: "ai", name: "Aménagement intérieur", site: "s3", leader: "w20", specialty: "Cloisons, faux plafonds" },
];

export type SiteStatus = "En préparation" | "En cours" | "En retard" | "Terminé";
export const siteStatuses: SiteStatus[] = ["En préparation", "En cours", "En retard", "Terminé"];

export type Site = {
  id: string; name: string; address: string; client: string;
  manager: string; // id contact (chef de chantier)
  start: string; end: string; status: SiteStatus;
  phases: string[];
};

const sites: Site[] = [
  { id: "s1", name: "Rénovation immeuble Bruxelles", address: "Rue de la Loi 42, 1000 Bruxelles", client: "Immo Loi SA", manager: "k1", start: "2026-10-05", end: "2027-03-26", status: "En cours", phases: ["Gros œuvre", "Techniques", "Finitions"] },
  { id: "s2", name: "Construction école Liège", address: "Rue Saint-Gilles 120, 4000 Liège", client: "Ville de Liège", manager: "k2", start: "2026-09-01", end: "2027-06-30", status: "En cours", phases: ["Fondations", "Structure", "Toiture"] },
  { id: "s3", name: "Extension bureaux Gand", address: "Kortrijksesteenweg 88, 9000 Gent", client: "Vandenberghe NV", manager: "k3", start: "2026-11-02", end: "2027-04-15", status: "En retard", phases: ["Démolition", "Cloisonnement", "Finitions"] },
  { id: "s4", name: "Maison passive Namur", address: "Chaussée de Louvain 15, 5000 Namur", client: "Famille Renard", manager: "k3", start: "2027-02-01", end: "2027-09-30", status: "En préparation", phases: ["Terrassement", "Fondations"] },
];

// Interlocuteurs de Thomas (fictifs).
export type Contact = { id: string; name: string; role: string; site?: string };
export const contacts: Contact[] = [
  { id: "k1", name: "Sophie Laurent", role: "Chef de chantier", site: "s1" },
  { id: "k2", name: "Karim Mansouri", role: "Chef de chantier", site: "s2" },
  { id: "k3", name: "Élise Martin", role: "Chef de chantier", site: "s3" },
  { id: "k4", name: "Laura Dupont", role: "Conductrice de travaux" },
  { id: "k5", name: "Pierre Lefèvre", role: "Responsable de projet" },
];

export const zones = [
  "Rez – entrée", "Rez – zone stockage", "Rez – local technique", "Rez – cour",
  "Étage 1 – aile nord", "Étage 1 – sanitaires", "Étage 2", "Étage 2 – cage d'escalier",
  "Étage 3", "Façade sud", "Cage d'escalier",
];

export type Lang = "fr" | "nl" | "en" | "ro" | "pl" | "ar";

export const languages: Record<Lang, { label: string; rtl?: boolean }> = {
  fr: { label: "Français" },
  nl: { label: "Nederlands" },
  en: { label: "English" },
  ro: { label: "Română" },
  pl: { label: "Polski" },
  ar: { label: "العربية", rtl: true },
};

export type Worker = {
  id: string;
  name: string;
  team: string;
  language: string;
  trade: string;
  checkIn?: string; // heure d'entrée du jour, absent = pas pointé
  checkOut?: string;
};

export const currentWorkerId = "w1"; // Ahmed

const workers: Worker[] = [
  // Ahmed n'est pas encore pointé : la démo commence par son scan d'arrivée.
  { id: "w1", name: "Ahmed Benali", team: "go", language: "Arabe", trade: "Maçon" },
  { id: "w2", name: "Jan Peeters", team: "go", language: "Néerlandais", trade: "Chef d'équipe", checkIn: "07:15" },
  { id: "w3", name: "Youssef El Amrani", team: "go", language: "Arabe", trade: "Manœuvre", checkIn: "07:31" },
  { id: "w4", name: "Lucas Dubois", team: "go", language: "Français", trade: "Coffreur" },
  { id: "w5", name: "Andrei Popescu", team: "el", language: "Roumain", trade: "Électricien", checkIn: "07:22" },
  { id: "w6", name: "Mihai Ionescu", team: "el", language: "Roumain", trade: "Électricien", checkIn: "07:40" },
  { id: "w7", name: "Tom Janssens", team: "el", language: "Néerlandais", trade: "Apprenti", checkIn: "07:35" },
  { id: "w8", name: "Karim Haddad", team: "el", language: "Arabe", trade: "Électricien" },
  { id: "w9", name: "Piotr Nowak", team: "fi", language: "Polonais", trade: "Chef d'équipe", checkIn: "07:18" },
  { id: "w10", name: "Marek Kowalski", team: "fi", language: "Polonais", trade: "Plaquiste", checkIn: "07:26" },
  { id: "w11", name: "Julie Lambert", team: "fi", language: "Français", trade: "Peintre", checkIn: "07:45" },
  { id: "w12", name: "Sam Verhoeven", team: "fi", language: "Néerlandais", trade: "Carreleur", checkIn: "07:29" },
  // Autres chantiers (supervisés par Thomas)
  { id: "w13", name: "Luc Dethier", team: "g2", language: "Français", trade: "Chef d'équipe", checkIn: "07:02" },
  { id: "w14", name: "Bogdan Rusu", team: "g2", language: "Roumain", trade: "Coffreur", checkIn: "07:10" },
  { id: "w15", name: "Nicolas Hardy", team: "g2", language: "Français", trade: "Ferrailleur", checkIn: "07:12" },
  { id: "w16", name: "Hamza Ouali", team: "g2", language: "Arabe", trade: "Manœuvre" },
  { id: "w17", name: "Kevin Jacobs", team: "to", language: "Néerlandais", trade: "Charpentier", checkIn: "07:20" },
  { id: "w18", name: "Adrian Lupu", team: "to", language: "Roumain", trade: "Couvreur", checkIn: "07:25" },
  { id: "w20", name: "Pieter De Smet", team: "ai", language: "Néerlandais", trade: "Chef d'équipe", checkIn: "07:30" },
  { id: "w21", name: "Tomasz Zielinski", team: "ai", language: "Polonais", trade: "Plaquiste" },
  // Disponibles, sans équipe
  { id: "w22", name: "Yassine Amrani", team: "", language: "Arabe", trade: "Maçon" },
  { id: "w23", name: "Florin Matei", team: "", language: "Roumain", trade: "Électricien" },
  { id: "w24", name: "Bart Claes", team: "", language: "Néerlandais", trade: "Plaquiste" },
];

export const taskStatuses = ["À faire", "En cours", "Terminé", "Bloqué"] as const;
export type TaskStatus = (typeof taskStatuses)[number];

export type Task = {
  id: string;
  title: string;
  description: string;
  team: string;
  assignee: string; // id ouvrier, "" = toute l'équipe
  zone: string;
  time: string;
  status: TaskStatus;
  blockedReason?: string;
  materials: string[]; // ids matériel
  priority?: Priority;
  deadline?: string; // AAAA-MM-JJ
};

export const priorities = ["Haute", "Normale", "Basse"] as const;
export type Priority = (typeof priorities)[number];

const baseTasks: Task[] = [
  { id: "t1", title: "Monter le mur porteur R+1", description: "Blocs de 20 cm, vérifier l'aplomb tous les 3 rangs.", team: "go", assignee: "w1", zone: "Étage 1 – aile nord", time: "07:45", status: "À faire", materials: ["m1", "m2"] },
  { id: "t2", title: "Préparer le mortier", description: "2 sacs de ciment pour la bétonnière, dosage habituel.", team: "go", assignee: "w1", zone: "Rez – zone stockage", time: "10:00", status: "À faire", materials: ["m2", "m3"] },
  { id: "t3", title: "Nettoyer la zone de travail", description: "Évacuer les déchets et ranger les outils avant 16h30.", team: "go", assignee: "w1", zone: "Étage 1 – aile nord", time: "16:00", status: "À faire", materials: [] },
  { id: "t4", title: "Décoffrer la dalle R+2", description: "Attendre la validation de Jan avant de commencer.", team: "go", assignee: "w4", zone: "Étage 2", time: "08:00", status: "À faire", materials: ["m4"] },
  { id: "t5", title: "Évacuer les gravats", description: "Benne dans la cour, côté rue.", team: "go", assignee: "w3", zone: "Rez – cour", time: "08:30", status: "Terminé", materials: [] },
  { id: "t6", title: "Tirer les câbles étage 1", description: "Circuits prises bureaux 1.01 à 1.06.", team: "el", assignee: "w5", zone: "Étage 1 – aile nord", time: "08:00", status: "En cours", materials: ["m5", "m6"] },
  { id: "t7", title: "Poser le tableau électrique", description: "Tableau 4 rangées dans le local technique.", team: "el", assignee: "w6", zone: "Rez – local technique", time: "09:00", status: "Bloqué", blockedReason: "Matériel manquant", materials: ["m7"] },
  { id: "t8", title: "Installer les prises bureau 1.04", description: "6 prises doubles, hauteur 30 cm.", team: "el", assignee: "w7", zone: "Étage 1 – aile nord", time: "13:00", status: "À faire", materials: ["m6"] },
  { id: "t9", title: "Contrôler le circuit éclairage", description: "Test de chaque point lumineux de l'étage 2.", team: "el", assignee: "w8", zone: "Étage 2", time: "14:00", status: "À faire", materials: [] },
  { id: "t10", title: "Poser les plaques de plâtre", description: "Cloisons des bureaux 3.01 à 3.04.", team: "fi", assignee: "w10", zone: "Étage 3", time: "08:00", status: "En cours", materials: ["m8"] },
  { id: "t11", title: "Enduire les joints", description: "Deux passes, ponçage demain.", team: "fi", assignee: "w9", zone: "Étage 3", time: "11:00", status: "À faire", materials: ["m9"] },
  { id: "t12", title: "Peinture cage d'escalier", description: "Deuxième couche, blanc mat.", team: "fi", assignee: "w11", zone: "Cage d'escalier", time: "08:00", status: "Terminé", materials: ["m10"] },
  { id: "t13", title: "Carrelage sanitaires R+1", description: "Format 30×60, joints gris clair.", team: "fi", assignee: "w12", zone: "Étage 1 – sanitaires", time: "09:30", status: "En cours", materials: ["m11"] },
  { id: "t14", title: "Réception livraison ciment", description: "Contrôler le bon de livraison.", team: "go", assignee: "w2", zone: "Rez – entrée", time: "07:30", status: "Terminé", materials: ["m3"] },
  { id: "t15", title: "Vérifier les échafaudages", description: "Contrôle visuel et fiche d'inspection.", team: "go", assignee: "w2", zone: "Façade sud", time: "15:00", status: "À faire", materials: ["m12"] },
  // Autres chantiers
  { id: "t20", title: "Couler la dalle du rez", description: "Béton C25/30, vibrer et talocher.", team: "g2", assignee: "", zone: "Rez", time: "07:30", status: "Bloqué", blockedReason: "Béton non livré", materials: ["m21"], priority: "Haute", deadline: "2026-12-15" },
  { id: "t21", title: "Ferrailler les poutres R+1", description: "Suivre le plan de ferraillage n°12.", team: "g2", assignee: "w15", zone: "Étage 1", time: "08:00", status: "En cours", materials: [], priority: "Normale", deadline: "2026-12-19" },
  { id: "t22", title: "Monter l'échafaudage façade nord", description: "Contrôle par Luc avant utilisation.", team: "g2", assignee: "w14", zone: "Façade nord", time: "13:00", status: "Terminé", materials: ["m23"], priority: "Normale", deadline: "2026-12-16" },
  { id: "t23", title: "Poser les fermettes", description: "Charpente préfabriquée, levage à la grue.", team: "to", assignee: "w17", zone: "Toiture", time: "08:00", status: "En cours", materials: [], priority: "Haute", deadline: "2026-12-18" },
  { id: "t24", title: "Pose des tuiles versant sud", description: "Après pose des liteaux.", team: "to", assignee: "w18", zone: "Toiture", time: "10:00", status: "À faire", materials: ["m22"], priority: "Normale", deadline: "2026-12-22" },
  { id: "t25", title: "Démonter les anciennes cloisons", description: "Tri des déchets par conteneur.", team: "ai", assignee: "w21", zone: "Plateau 2", time: "07:30", status: "Terminé", materials: [], priority: "Normale", deadline: "2026-12-10" },
  { id: "t26", title: "Monter les rails des nouvelles cloisons", description: "Selon plan d'aménagement v3.", team: "ai", assignee: "w20", zone: "Plateau 2", time: "08:00", status: "À faire", materials: ["m31"], priority: "Haute", deadline: "2026-12-14" },
  { id: "t27", title: "Faux plafonds salle de réunion", description: "Dalles 60×60, intégrer les spots.", team: "ai", assignee: "", zone: "Plateau 1", time: "13:00", status: "À faire", materials: ["m32"], priority: "Basse", deadline: "2026-12-23" },
];

// Échéances et priorités du chantier de Bruxelles (vues par Thomas).
const mainSitePlanning: Record<string, Pick<Task, "priority" | "deadline">> = {
  t1: { priority: "Haute", deadline: "2026-12-17" }, t4: { priority: "Normale", deadline: "2026-12-16" },
  t7: { priority: "Haute", deadline: "2026-12-15" }, t11: { priority: "Normale", deadline: "2026-12-15" },
  t13: { priority: "Normale", deadline: "2026-12-18" },
};
const tasks: Task[] = baseTasks.map((t) => ({ ...t, ...mainSitePlanning[t.id] }));

export type Material = {
  id: string;
  name: string;
  unit: string;
  stock: number;
  min: number;
  delivery?: string; // info de livraison à venir
  site?: string; // absent = chantier de Bruxelles
  team?: string;
  needed?: number; // quantité nécessaire (défaut : minimum)
  deliveryDate?: string;
  deliveryStatus?: DeliveryStatus;
};

export type DeliveryStatus = "Livré" | "Confirmée" | "Non confirmée" | "En retard";

const baseMaterials: Material[] = [
  { id: "m1", name: "Blocs béton 20 cm", unit: "pcs", stock: 340, min: 200 },
  { id: "m2", name: "Truelle et niveau", unit: "kits", stock: 6, min: 4 },
  { id: "m3", name: "Ciment CEM II 25 kg", unit: "sacs", stock: 12, min: 30, delivery: "Livraison non confirmée – demain 7h" },
  { id: "m4", name: "Pied de biche", unit: "pcs", stock: 4, min: 2 },
  { id: "m5", name: "Câble VOB 2,5 mm²", unit: "m", stock: 850, min: 300 },
  { id: "m6", name: "Prises encastrées", unit: "pcs", stock: 48, min: 40 },
  { id: "m7", name: "Tableau électrique 4 rangées", unit: "pcs", stock: 0, min: 1, delivery: "En retard – prévu jeudi" },
  { id: "m8", name: "Plaques de plâtre BA13", unit: "pcs", stock: 95, min: 60 },
  { id: "m9", name: "Enduit à joints 25 kg", unit: "sacs", stock: 8, min: 5 },
  { id: "m10", name: "Peinture blanche 10 L", unit: "seaux", stock: 14, min: 6 },
  { id: "m11", name: "Carrelage 30×60", unit: "m²", stock: 22, min: 25, delivery: "Confirmée – vendredi 8h" },
  { id: "m12", name: "Harnais de sécurité", unit: "pcs", stock: 10, min: 8 },
  // Autres chantiers
  { id: "m21", name: "Béton C25/30", unit: "m³", stock: 0, min: 0, needed: 30, site: "s2", team: "g2", deliveryDate: "2026-12-15", deliveryStatus: "En retard" },
  { id: "m22", name: "Tuiles terre cuite", unit: "pcs", stock: 400, min: 0, needed: 1200, site: "s2", team: "to", deliveryDate: "2026-12-21", deliveryStatus: "Confirmée" },
  { id: "m23", name: "Modules d'échafaudage", unit: "pcs", stock: 60, min: 0, needed: 60, site: "s2", team: "g2", deliveryStatus: "Livré" },
  { id: "m31", name: "Rails métalliques 48 mm", unit: "pcs", stock: 40, min: 0, needed: 180, site: "s3", team: "ai", deliveryDate: "2026-12-17", deliveryStatus: "Non confirmée" },
  { id: "m32", name: "Dalles de faux plafond 60×60", unit: "pcs", stock: 220, min: 0, needed: 200, site: "s3", team: "ai", deliveryStatus: "Livré" },
  { id: "m41", name: "Isolant fondation XPS", unit: "m²", stock: 0, min: 0, needed: 140, site: "s4", deliveryDate: "2027-01-25", deliveryStatus: "Confirmée" },
];

// Besoins et livraisons du chantier de Bruxelles (vus par Thomas).
const mainSiteNeeds: Record<string, Partial<Material>> = {
  m3: { team: "go", needed: 40, deliveryDate: "2026-12-17", deliveryStatus: "Non confirmée" },
  m7: { team: "el", deliveryDate: "2026-12-18", deliveryStatus: "En retard" },
  m11: { team: "fi", deliveryDate: "2026-12-19", deliveryStatus: "Confirmée" },
};
const materials: Material[] = baseMaterials.map((m) => ({ ...m, ...mainSiteNeeds[m.id] }));

export type MaterialReport = {
  id: string;
  material: string; // id matériel
  quantity: number;
  worker: string;
  time: string;
  photo?: string; // data URL réduite
  status: "Nouveau" | "Traité";
};

const materialReports: MaterialReport[] = [
  { id: "r1", material: "m7", quantity: 1, worker: "w6", time: "09:05", status: "Nouveau" },
];

// Consignes avec traductions préenregistrées (pas d'API de traduction en direct).
export type Consigne = { text: Record<Lang, string>; picto: string };

export const presetConsignes: Consigne[] = [
  {
    picto: "⛑️",
    text: {
      fr: "Port du casque et du harnais obligatoire sur la façade sud aujourd'hui.",
      nl: "Helm en harnas zijn vandaag verplicht aan de zuidgevel.",
      en: "Helmet and harness are mandatory on the south façade today.",
      ro: "Casca și hamul sunt obligatorii astăzi pe fațada de sud.",
      pl: "Kask i szelki bezpieczeństwa są dziś obowiązkowe na elewacji południowej.",
      ar: "ارتداء الخوذة والحزام إلزامي على الواجهة الجنوبية اليوم.",
    },
  },
  {
    picto: "⛔",
    text: {
      fr: "Zone du 2e étage fermée : garde-corps manquant. Ne pas y accéder.",
      nl: "Zone op de 2e verdieping gesloten: borstwering ontbreekt. Niet betreden.",
      en: "2nd floor area closed: guardrail missing. Do not enter.",
      ro: "Zona de la etajul 2 este închisă: lipsește balustrada. Nu intrați.",
      pl: "Strefa na 2. piętrze zamknięta: brak barierki. Zakaz wstępu.",
      ar: "منطقة الطابق الثاني مغلقة: الدرابزين مفقود. ممنوع الدخول.",
    },
  },
  {
    picto: "🚚",
    text: {
      fr: "Livraison de ciment à 14h à l'entrée principale. Libérez l'accès.",
      nl: "Levering van cement om 14 uur aan de hoofdingang. Houd de toegang vrij.",
      en: "Cement delivery at 2 pm at the main entrance. Keep the access clear.",
      ro: "Livrare de ciment la ora 14 la intrarea principală. Eliberați accesul.",
      pl: "Dostawa cementu o 14:00 przy głównym wejściu. Zostawcie wolny dojazd.",
      ar: "توصيل الإسمنت الساعة 14:00 عند المدخل الرئيسي. أفسحوا الطريق.",
    },
  },
  {
    picto: "📦",
    text: {
      fr: "Fin de journée : rangez le matériel et mettez à jour le stock avant 17h.",
      nl: "Einde van de dag: berg het materiaal op en werk de voorraad bij vóór 17 uur.",
      en: "End of day: put away the equipment and update the stock before 5 pm.",
      ro: "Sfârșitul zilei: strângeți materialele și actualizați stocul înainte de ora 17.",
      pl: "Koniec dnia: uporządkujcie materiały i zaktualizujcie stan magazynu przed 17:00.",
      ar: "نهاية اليوم: رتّبوا المعدات وحدّثوا المخزون قبل الساعة 17:00.",
    },
  },
];

export type Message = {
  id: string;
  channel: string; // "all" = tout le chantier, sinon id d'équipe
  author: string;
  time: string;
  text: string; // texte original (français)
  translations?: Partial<Record<Lang, string>>;
  picto?: string;
  important?: boolean;
  attachment?: Attachment;
};

const messages: Message[] = [
  {
    id: "c1",
    channel: "all",
    author: "Sophie",
    time: "07:05",
    text: "Bonjour à tous, livraison de ciment ce matin à l'entrée principale.",
    translations: { ar: "صباح الخير للجميع، تسليم الإسمنت هذا الصباح عند المدخل الرئيسي." },
  },
  { id: "c2", channel: "all", author: "Sophie", time: "07:10", text: presetConsignes[0].text.fr, translations: presetConsignes[0].text, picto: presetConsignes[0].picto, important: true },
  {
    id: "c3",
    channel: "go",
    author: "Jan Peeters",
    time: "07:20",
    text: "Ahmed, commence par le mur nord, les blocs sont déjà montés.",
    translations: { ar: "أحمد، ابدأ بالجدار الشمالي، البلوكات جاهزة." },
  },
  { id: "c4", channel: "el", author: "Andrei Popescu", time: "09:02", text: "Tableau électrique toujours pas livré, on avance sur le câblage." },
  { id: "c5", channel: "fi", author: "Piotr Nowak", time: "09:20", text: "Plaques de l'étage 3 posées à 50 %." },
];

export const severities = ["Faible", "Moyenne", "Élevée"] as const;
export const incidentStatuses = ["Nouveau", "Pris en charge", "Résolu"] as const;

export type Incident = {
  id: string;
  type: "Danger" | "Accident";
  title: string;
  zone: string;
  reporter: string; // id ouvrier
  time: string;
  severity: (typeof severities)[number];
  status: (typeof incidentStatuses)[number];
  photo?: string;
  site?: string; // absent = chantier de Bruxelles
};

const incidents: Incident[] = [
  { id: "i1", type: "Danger", title: "Câble dénudé près du tableau provisoire", zone: "Rez – local technique", reporter: "w5", time: "08:40", severity: "Moyenne", status: "Pris en charge" },
  { id: "i2", type: "Accident", title: "Coupure légère à la main", zone: "Étage 3", reporter: "w10", time: "Hier 15:40", severity: "Faible", status: "Résolu" },
  { id: "i3", type: "Danger", title: "Trémie non protégée au R+1", zone: "Étage 1", reporter: "w15", time: "09:15", severity: "Élevée", status: "Nouveau", site: "s2" },
];

// Préparation des travaux : ce que Thomas planifie par chantier et par phase.
export type Work = {
  id: string; site: string; phase: string; title: string; team: string;
  start: string; end: string; priority: Priority; materials: string; notes: string;
};

const works: Work[] = [
  { id: "x1", site: "s1", phase: "Gros œuvre", title: "Murs porteurs R+1", team: "go", start: "2026-12-07", end: "2026-12-23", priority: "Haute", materials: "Blocs béton 20 cm, ciment", notes: "Vérifier l'aplomb tous les 3 rangs." },
  { id: "x2", site: "s1", phase: "Techniques", title: "Câblage électrique étages 1 à 3", team: "el", start: "2026-12-14", end: "2027-01-22", priority: "Normale", materials: "Câble VOB, tableau 4 rangées", notes: "Tableau en retard : prévoir câblage d'abord." },
  { id: "x3", site: "s1", phase: "Finitions", title: "Cloisons et plafonds R+3", team: "fi", start: "2027-01-11", end: "2027-02-19", priority: "Normale", materials: "BA13, enduit", notes: "" },
  { id: "x4", site: "s2", phase: "Structure", title: "Dalles et poutres R+1", team: "g2", start: "2026-12-01", end: "2027-01-15", priority: "Haute", materials: "Béton C25/30, armatures", notes: "Bloqué par la livraison béton." },
  { id: "x5", site: "s2", phase: "Toiture", title: "Charpente et couverture", team: "to", start: "2026-12-14", end: "2027-02-05", priority: "Normale", materials: "Fermettes, tuiles", notes: "Bâcher en cas de pluie." },
  { id: "x6", site: "s3", phase: "Cloisonnement", title: "Cloisons plateaux 1 et 2", team: "ai", start: "2026-12-07", end: "2027-01-29", priority: "Haute", materials: "Rails 48 mm, plaques", notes: "Retard de 1 semaine à rattraper." },
  { id: "x7", site: "s4", phase: "Terrassement", title: "Terrassement et implantation", team: "", start: "2027-02-01", end: "2027-02-19", priority: "Normale", materials: "Pelle 20 t (location)", notes: "Équipe à affecter." },
];

// Communication de Thomas : conversations individuelles, par chantier, annonces.
export type Conversation = { id: string; kind: "direct" | "site" | "annonce"; title: string; contact?: string; site?: string };
export type Attachment = { kind: "photo" | "document"; name: string; data?: string };
export type ConvMessage = { id: string; conv: string; author: string; time: string; text: string; translations?: Partial<Record<Lang, string>>; attachment?: Attachment };

const conversations: Conversation[] = [
  { id: "annonces", kind: "annonce", title: "Annonces générales" },
  ...contacts.map((c): Conversation => ({ id: `d-${c.id}`, kind: "direct", title: c.name, contact: c.id })),
  ...sites.map((x): Conversation => ({ id: `s-${x.id}`, kind: "site", title: x.name, site: x.id })),
];

const convMessages: ConvMessage[] = [
  { id: "cm1", conv: "annonces", author: "Thomas", time: "07:00", text: "Rappel : réunion de coordination vendredi 8h au bureau. Préparez l'avancement de vos chantiers." },
  { id: "cm2", conv: "d-k1", author: "Sophie Laurent", time: "08:05", text: "Bonjour Thomas, le tableau électrique n'est toujours pas livré. L'équipe électricité avance sur le câblage." },
  { id: "cm3", conv: "d-k1", author: "Thomas", time: "08:12", text: "Bien reçu, je relance le fournisseur. Priorité au câblage des étages 1 et 2." },
  { id: "cm4", conv: "d-k2", author: "Karim Mansouri", time: "07:40", text: "Le béton n'est pas arrivé, la dalle du rez est bloquée." },
  { id: "cm5", conv: "s-s3", author: "Élise Martin", time: "09:30", text: "Il me manque 2 plaquistes cette semaine pour tenir le planning." },
  { id: "cm6", conv: "d-k4", author: "Laura Dupont", time: "Hier", text: "Je peux te prêter une équipe de 3 personnes à partir de lundi si besoin." },
  { id: "cm7", conv: "d-k5", author: "Pierre Lefèvre", time: "Hier", text: "Le client de Gand demande un point sur le retard. Peux-tu préparer un récapitulatif ?" },
  // Fils privés ouvrier ↔ chef de chantier (id « o-<ouvrier> »)
  {
    id: "cm8",
    conv: "o-w1",
    author: "Sophie Laurent",
    time: "07:20",
    text: "Bonjour Ahmed, commence par le mur porteur R+1. Préviens-moi s'il manque des blocs.",
    translations: { ar: "مرحباً أحمد، ابدأ بالجدار الحامل في الطابق الأول. أخبرني إذا كان هناك نقص في البلوكات." },
  },
  { id: "cm9", conv: "o-w3", author: "Youssef El Amrani", time: "08:10", text: "Sophie, la bétonnière fait un bruit bizarre. Je continue ?" },
];

export type Meeting = {
  id: string; title: string; date: string; time: string; site: string;
  participants: string[]; agenda: string; notes: string; decisions: string;
};

const meetings: Meeting[] = [
  { id: "r1", title: "Coordination hebdomadaire", date: "2026-12-18", time: "08:00", site: "", participants: ["k1", "k2", "k3"], agenda: "Avancement des chantiers, besoins en personnel, livraisons de la semaine.", notes: "", decisions: "" },
  { id: "r2", title: "Point retard Gand avec le client", date: "2026-12-17", time: "14:00", site: "s3", participants: ["k3", "k5"], agenda: "Explication du retard, plan de rattrapage.", notes: "", decisions: "" },
];

// Aucune donnée n'est réellement transmise : le statut « envoyé » est toujours une simulation.
export const ONSS_SENT = "Envoyé (simulation)";
export type Pointage = { id: string; date: string; worker: string; in: string; out: string; onss: typeof ONSS_SENT | "En attente" | "Erreur" };

const pointages: Pointage[] = [
  { id: "p1", date: "16/12/2026", worker: "w2", in: "07:15", out: "—", onss: ONSS_SENT },
  { id: "p2", date: "16/12/2026", worker: "w9", in: "07:18", out: "—", onss: ONSS_SENT },
  { id: "p3", date: "16/12/2026", worker: "w6", in: "07:40", out: "—", onss: "En attente" },
  { id: "p4", date: "15/12/2026", worker: "w1", in: "07:30", out: "16:32", onss: ONSS_SENT },
  { id: "p5", date: "15/12/2026", worker: "w5", in: "07:20", out: "16:05", onss: ONSS_SENT },
  { id: "p6", date: "15/12/2026", worker: "w10", in: "07:25", out: "16:40", onss: ONSS_SENT },
  { id: "p7", date: "15/12/2026", worker: "w8", in: "07:50", out: "15:10", onss: "Erreur" },
  { id: "p8", date: "14/12/2026", worker: "w1", in: "07:27", out: "16:30", onss: ONSS_SENT },
];

// alertStatus : état de traitement des alertes suivies par Thomas (clé = id d'alerte).
// seenMessage : dernière consigne vue par Ahmed (bandeau « nouvelle consigne »).
// offline / pending / syncing / synced : simulation de perte de réseau (bandeau commun aux 3 espaces).
// stockCheckedAt : heure du dernier inventaire de fin de journée validé.
export const initialState = {
  workers, tasks, materials, materialReports, messages, incidents, pointages,
  teams, sites, works, conversations, convMessages, meetings,
  alertStatus: {} as Record<string, AlertStatus>,
  seenMessage: "c3",
  offline: false,
  pending: 0,
  syncing: false,
  synced: null as number | null,
  stockCheckedAt: null as string | null,
  // minutes retirées du temps presté (trajets, transport…), clé = deductionKey(date, ouvrier)
  deductions: {} as Record<string, number>,
};
export type DemoState = typeof initialState;
export type AlertStatus = "Nouveau" | "Pris en charge" | "Résolu";

// Petits helpers de lecture, réutilisés par toutes les pages.
// Repli si l'élément n'est plus dans la liste (ex. ouvrier affecté à un autre chantier par Thomas).
export const byId = <T extends { id: string }>(list: T[], id: string) =>
  list.find((x) => x.id === id) ?? ({ id, name: "—", team: "", unit: "" } as unknown as T);
// Les équipes vivent dans l'état partagé (Thomas peut les créer ou les supprimer).
export const teamName = (list: Team[], id: string) => list.find((t) => t.id === id)?.name ?? "Sans équipe";
export const channelName = (c: string, list: Team[]) => (c === "all" ? "Tout le chantier" : teamName(list, c));
export const workerConv = (workerId: string) => `o-${workerId}`;
export const isLate = (t: Task) => !!t.deadline && t.deadline < TODAY && t.status !== "Terminé";
export const fmtDate = (d: string) => (d ? new Date(d + "T12:00").toLocaleDateString("fr-BE", { day: "numeric", month: "short", year: "numeric" }) : "—");
// Langue du profil ouvrier (pour la traduction automatique).
const langByName: Record<string, Lang> = {
  Français: "fr",
  Néerlandais: "nl",
  Anglais: "en",
  Roumain: "ro",
  Polonais: "pl",
  Arabe: "ar",
};
export const workerLang = (language?: string): Lang => (language && langByName[language]) || "fr";

export const isPresent = (w: Worker) => !!w.checkIn && !w.checkOut;

// Temps presté : de l'arrivée au départ (ou à maintenant si encore sur place), moins le temps retiré.
export const deductionKey = (date: string, worker: string) => `${date}|${worker}`;
const toMin = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};
export const workedMinutes = (start: string, end: string, deducted = 0) =>
  Math.max(0, toMin(end) - toMin(start) - deducted);
export const fmtDuration = (min: number) => `${Math.floor(min / 60)} h ${String(min % 60).padStart(2, "0")}`;
