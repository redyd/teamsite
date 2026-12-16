import { DesktopShell } from "@/components/AppShell";

const nav = [
  { href: "/securite", label: "Dashboard" },
  { href: "/securite/incidents", label: "Incidents" },
  { href: "/securite/presences", label: "Présences" },
  { href: "/securite/pointages", label: "Historique des pointages" },
  { href: "/securite/onss", label: "Transmission ONSS" },
];

export default function Layout({ children }: LayoutProps<"/securite">) {
  return <DesktopShell profile="securite" nav={nav}>{children}</DesktopShell>;
}
