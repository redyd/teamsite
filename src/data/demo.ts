// Données fictives de la démo : état initial, modifiable ici. Rien n'est réel.
// L'état vivant (partagé entre les profils) est dans ./store.ts.

export type Profile = "ouvrier" | "chef" | "securite";

export const profiles: Record<Profile, { name: string; role: string; home: string }> = {
  ouvrier: { name: "Ahmed", role: "Ouvrier", home: "/ouvrier" },
  chef: { name: "Sophie", role: "Chef de chantier", home: "/chef" },
  securite: { name: "Marc", role: "Responsable sécurité / RH", home: "/securite" },
};

export const site = {
  name: "Rénovation immeuble Bruxelles",
  address: "Rue de la Loi 42, 1000 Bruxelles",
  date: "Mardi 16 décembre 2026",
};

export const teams = [
  { id: "go", name: "Gros œuvre", leader: "Jan Peeters" },
  { id: "el", name: "Électricité", leader: "Andrei Popescu" },
  { id: "fi", name: "Finitions", leader: "Piotr Nowak" },
];

export const zones = [
  "Rez – entrée", "Rez – zone stockage", "Rez – local technique", "Rez – cour",
  "Étage 1 – aile nord", "Étage 1 – sanitaires", "Étage 2", "Étage 2 – cage d'escalier",
  "Étage 3", "Façade sud", "Cage d'escalier",
];

export type Lang = "fr" | "nl" | "en" | "ro" | "pl" | "ar";

export const languages: Record<Lang, { label: string; voice: string; rtl?: boolean }> = {
  fr: { label: "Français", voice: "fr-FR" },
  nl: { label: "Nederlands", voice: "nl-BE" },
  en: { label: "English", voice: "en-GB" },
  ro: { label: "Română", voice: "ro-RO" },
  pl: { label: "Polski", voice: "pl-PL" },
  ar: { label: "العربية", voice: "ar-SA", rtl: true },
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
};

const tasks: Task[] = [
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
];

export type Material = {
  id: string;
  name: string;
  unit: string;
  stock: number;
  min: number;
  delivery?: string; // info de livraison à venir
};

const materials: Material[] = [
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
];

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
};

const messages: Message[] = [
  { id: "c1", channel: "all", author: "Sophie", time: "07:05", text: "Bonjour à tous, livraison de ciment ce matin à l'entrée principale." },
  { id: "c2", channel: "all", author: "Sophie", time: "07:10", text: presetConsignes[0].text.fr, translations: presetConsignes[0].text, picto: presetConsignes[0].picto, important: true },
  { id: "c3", channel: "go", author: "Jan Peeters", time: "07:20", text: "Ahmed, commence par le mur nord, les blocs sont déjà montés." },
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
};

const incidents: Incident[] = [
  { id: "i1", type: "Danger", title: "Câble dénudé près du tableau provisoire", zone: "Rez – local technique", reporter: "w5", time: "08:40", severity: "Moyenne", status: "Pris en charge" },
  { id: "i2", type: "Accident", title: "Coupure légère à la main", zone: "Étage 3", reporter: "w10", time: "Hier 15:40", severity: "Faible", status: "Résolu" },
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

// seenMessage : dernière consigne vue par Ahmed (bandeau « nouvelle consigne »).
// offline / pending / syncing / synced : simulation de perte de réseau (bandeau commun aux 3 espaces).
// stockCheckedAt : heure du dernier inventaire de fin de journée validé.
export const initialState = {
  workers, tasks, materials, materialReports, messages, incidents, pointages,
  seenMessage: "c3",
  offline: false,
  pending: 0,
  syncing: false,
  synced: null as number | null,
  stockCheckedAt: null as string | null,
};
export type DemoState = typeof initialState;

// Petits helpers de lecture, réutilisés par toutes les pages.
export const byId = <T extends { id: string }>(list: T[], id: string) => list.find((x) => x.id === id)!;
export const teamById = (id: string) => byId(teams, id);
export const channelName = (c: string) => (c === "all" ? "Tout le chantier" : teamById(c).name);
export const isPresent = (w: Worker) => !!w.checkIn && !w.checkOut;
