import { MobileShell } from "@/components/AppShell";

const nav = [
  { href: "/ouvrier", label: "Accueil" },
  { href: "/ouvrier/taches", label: "Tâches" },
  { href: "/ouvrier/communication", label: "Messages" },
  { href: "/ouvrier/signalements", label: "Signaler" },
  { href: "/ouvrier/pointage", label: "Pointage" },
];

export default function Layout({ children }: LayoutProps<"/ouvrier">) {
  return <MobileShell profile="ouvrier" nav={nav}>{children}</MobileShell>;
}
