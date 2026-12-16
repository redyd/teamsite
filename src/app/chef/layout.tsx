import { DesktopShell } from "@/components/AppShell";

const nav = [
  { href: "/chef", label: "Dashboard" },
  { href: "/chef/planning", label: "Planning et tâches" },
  { href: "/chef/equipes", label: "Équipes" },
  { href: "/chef/communication", label: "Communication" },
  { href: "/chef/materiel", label: "Matériel et stocks" },
  { href: "/chef/securite", label: "Sécurité" },
  { href: "/chef/presences", label: "Présences" },
  { href: "/chef/boitier", label: "Boîtier Wi-Fi" },
];

export default function Layout({ children }: LayoutProps<"/chef">) {
  return <DesktopShell profile="chef" nav={nav}>{children}</DesktopShell>;
}
