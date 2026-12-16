// Données fictives de la démo : tout est modifiable ici, rien n'est réel.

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

export type Worker = {
  id: string;
  name: string;
  team: string;
  language: string;
  trade: string;
  checkIn?: string; // heure d'entrée du jour, absent = pas pointé
  checkOut?: string;
};

export const workers: Worker[] = [
  { id: "w1", name: "Ahmed Benali", team: "go", language: "Arabe", trade: "Maçon", checkIn: "07:28" },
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

export const currentWorkerId = "w1"; // Ahmed

export type TaskStatus = "À faire" | "En cours" | "Terminé" | "Bloqué";

export type Task = {
  id: string;
  title: string;
  team: string;
  assignee: string; // id ouvrier
  zone: string;
  time: string;
  status: TaskStatus;
  materials: string[]; // ids matériel
};

export const tasks: Task[] = [
  { id: "t1", title: "Monter le mur porteur R+1", team: "go", assignee: "w1", zone: "Étage 1 – aile nord", time: "07:45", status: "En cours", materials: ["m1", "m2"] },
  { id: "t2", title: "Préparer le mortier", team: "go", assignee: "w1", zone: "Rez – zone stockage", time: "10:00", status: "À faire", materials: ["m2", "m3"] },
  { id: "t3", title: "Nettoyer la zone de travail", team: "go", assignee: "w1", zone: "Étage 1 – aile nord", time: "16:00", status: "À faire", materials: [] },
  { id: "t4", title: "Décoffrer la dalle R+2", team: "go", assignee: "w4", zone: "Étage 2", time: "08:00", status: "À faire", materials: ["m4"] },
  { id: "t5", title: "Évacuer les gravats", team: "go", assignee: "w3", zone: "Rez – cour", time: "08:30", status: "Terminé", materials: [] },
  { id: "t6", title: "Tirer les câbles étage 1", team: "el", assignee: "w5", zone: "Étage 1", time: "08:00", status: "En cours", materials: ["m5", "m6"] },
  { id: "t7", title: "Poser le tableau électrique", team: "el", assignee: "w6", zone: "Rez – local technique", time: "09:00", status: "Bloqué", materials: ["m7"] },
  { id: "t8", title: "Installer les prises bureau 1.04", team: "el", assignee: "w7", zone: "Étage 1", time: "13:00", status: "À faire", materials: ["m6"] },
  { id: "t9", title: "Contrôler le circuit éclairage", team: "el", assignee: "w8", zone: "Étage 2", time: "14:00", status: "À faire", materials: [] },
  { id: "t10", title: "Poser les plaques de plâtre", team: "fi", assignee: "w10", zone: "Étage 3", time: "08:00", status: "En cours", materials: ["m8"] },
  { id: "t11", title: "Enduire les joints", team: "fi", assignee: "w9", zone: "Étage 3", time: "11:00", status: "À faire", materials: ["m9"] },
  { id: "t12", title: "Peinture cage d'escalier", team: "fi", assignee: "w11", zone: "Cage d'escalier", time: "08:00", status: "Terminé", materials: ["m10"] },
  { id: "t13", title: "Carrelage sanitaires R+1", team: "fi", assignee: "w12", zone: "Étage 1 – sanitaires", time: "09:30", status: "En cours", materials: ["m11"] },
  { id: "t14", title: "Réception livraison ciment", team: "go", assignee: "w2", zone: "Rez – entrée", time: "07:30", status: "Terminé", materials: ["m3"] },
  { id: "t15", title: "Vérifier les échafaudages", team: "go", assignee: "w2", zone: "Façade sud", time: "15:00", status: "À faire", materials: ["m12"] },
];

export type Material = {
  id: string;
  name: string;
  unit: string;
  stock: number;
  min: number;
  delivery?: string; // info de livraison à venir
};

export const materials: Material[] = [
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
  { id: "m11", name: "Carrelage 30×60", unit: "m²", stock: 22, min: 25 },
  { id: "m12", name: "Harnais de sécurité", unit: "pcs", stock: 10, min: 8 },
];

export type Message = {
  id: string;
  channel: "Chantier" | "Gros œuvre" | "Électricité" | "Finitions";
  author: string;
  time: string;
  text: string;
  translation?: string; // traduction préenregistrée pour Ahmed (arabe)
  important?: boolean;
};

export const messages: Message[] = [
  { id: "c1", channel: "Chantier", author: "Sophie", time: "07:05", text: "Bonjour à tous, livraison de ciment ce matin à l'entrée principale." },
  { id: "c2", channel: "Chantier", author: "Sophie", time: "08:00", text: "Port du casque et du harnais obligatoire sur la façade sud aujourd'hui.", translation: "ارتداء الخوذة والحزام إلزامي على الواجهة الجنوبية اليوم.", important: true },
  { id: "c3", channel: "Gros œuvre", author: "Jan Peeters", time: "08:12", text: "Ahmed, commence par le mur nord, les blocs sont déjà montés." },
  { id: "c4", channel: "Électricité", author: "Andrei Popescu", time: "09:02", text: "Tableau électrique toujours pas livré, on avance sur le câblage." },
  { id: "c5", channel: "Finitions", author: "Piotr Nowak", time: "09:20", text: "Plaques de l'étage 3 posées à 50 %." },
];

export type Incident = {
  id: string;
  type: "Danger" | "Matériel manquant" | "Accident";
  title: string;
  zone: string;
  reporter: string;
  time: string;
  severity: "Faible" | "Moyenne" | "Élevée";
  status: "Ouvert" | "Pris en charge" | "Clôturé";
};

export const incidents: Incident[] = [
  { id: "i1", type: "Danger", title: "Garde-corps manquant au 2e étage", zone: "Étage 2 – cage d'escalier", reporter: "Ahmed Benali", time: "11:00", severity: "Élevée", status: "Ouvert" },
  { id: "i2", type: "Matériel manquant", title: "Plus de ciment pour le mortier", zone: "Rez – zone stockage", reporter: "Ahmed Benali", time: "10:00", severity: "Moyenne", status: "Pris en charge" },
  { id: "i3", type: "Accident", title: "Coupure légère à la main", zone: "Étage 3", reporter: "Marek Kowalski", time: "Hier 15:40", severity: "Faible", status: "Clôturé" },
];

export type PointageDay = { date: string; worker: string; in: string; out: string; onss: "Envoyé" | "En attente" | "Erreur" };

export const pointageHistory: PointageDay[] = [
  { date: "16/12/2026", worker: "w1", in: "07:28", out: "—", onss: "Envoyé" },
  { date: "16/12/2026", worker: "w2", in: "07:15", out: "—", onss: "Envoyé" },
  { date: "16/12/2026", worker: "w6", in: "07:40", out: "—", onss: "En attente" },
  { date: "15/12/2026", worker: "w1", in: "07:30", out: "16:32", onss: "Envoyé" },
  { date: "15/12/2026", worker: "w5", in: "07:20", out: "16:05", onss: "Envoyé" },
  { date: "15/12/2026", worker: "w10", in: "07:25", out: "16:40", onss: "Envoyé" },
  { date: "15/12/2026", worker: "w8", in: "07:50", out: "15:10", onss: "Erreur" },
  { date: "14/12/2026", worker: "w1", in: "07:27", out: "16:30", onss: "Envoyé" },
];

// Petits helpers de lecture, réutilisés par toutes les pages.
export const workerById = (id: string) => workers.find((w) => w.id === id)!;
export const teamById = (id: string) => teams.find((t) => t.id === id)!;
export const materialById = (id: string) => materials.find((m) => m.id === id)!;
export const present = workers.filter((w) => w.checkIn && !w.checkOut);
