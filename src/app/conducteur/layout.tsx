import { DesktopShell } from "@/components/AppShell";

const nav = [
  { href: "/conducteur", label: "Tableau de bord" },
  { href: "/conducteur/chantiers", label: "Chantiers" },
  { href: "/conducteur/equipes", label: "Équipes" },
  { href: "/conducteur/planning", label: "Planning et travaux" },
  { href: "/conducteur/communication", label: "Communication" },
  { href: "/conducteur/materiel", label: "Matériel et ressources" },
  { href: "/conducteur/alertes", label: "Alertes et suivi" },
];

export default function Layout({ children }: LayoutProps<"/conducteur">) {
  return <DesktopShell profile="conducteur" nav={nav}>{children}</DesktopShell>;
}
