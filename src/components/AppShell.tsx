"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { byId, currentWorkerId, profiles, site, type Profile } from "@/data/demo";
import { resetDemo, useDemo } from "@/data/store";
import { NetworkBanner, NetworkToggle } from "./Network";

type NavItem = { href: string; label: string };

function ProfileSwitcher({ current }: { current: Profile }) {
  return (
    <nav aria-label="Changer de personnage" className="flex gap-1 rounded-[var(--radius-btn)] border-2 border-obsidian-border p-1 font-display text-[15px] font-bold uppercase tracking-[0.04em]">
      {(Object.keys(profiles) as Profile[]).map((p) => (
        <Link
          key={p}
          href={profiles[p].home}
          aria-current={p === current ? "page" : undefined}
          className={`rounded-[var(--radius-badge)] px-3 py-1.5 transition-colors ${
            p === current ? "bg-accent text-foreground" : "text-ivory-muted hover:text-accent"
          }`}
        >
          {profiles[p].name}
        </Link>
      ))}
    </nav>
  );
}

function Header({ profile, wide }: { profile: Profile; wide: boolean }) {
  return (
    <header className="surface-grain sticky top-0 z-10 border-t-[5px] border-accent bg-obsidian text-ivory">
      <div className={`relative z-10 mx-auto flex flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 ${wide ? "max-w-7xl" : "max-w-md"}`}>
        <div>
          <Link href="/demo" className="inline-flex items-center gap-2.5 font-display text-[26px] font-extrabold uppercase tracking-[0.02em] text-ivory">
            <Image
              src="/logo.png"
              alt=""
              width={32}
              height={32}
              className="h-8 w-8 rounded-[var(--radius-badge)] border border-obsidian-border"
            />
            <span>
              TeamSite<span className="text-accent">.</span>
            </span>
          </Link>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-ivory-muted">
            {profiles[profile].role} · <span className="text-accent">Prototype de démonstration</span>
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <ProfileSwitcher current={profile} />
          <NetworkToggle />
          <button
            type="button"
            onClick={() => confirm("Réinitialiser la démo ? Tâches, messages, incidents, pointages, stocks, notifications, mode hors ligne et transmission ONSS reviennent à leur état initial.") && resetDemo()}
            className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-ivory-muted underline underline-offset-4 hover:text-accent"
          >
            Réinitialiser la démo
          </button>
        </div>
      </div>
      <div className="relative z-10">
        <NetworkBanner boxLink={profile === "chef" ? "/chef/boitier" : undefined} />
      </div>
    </header>
  );
}

const isActive = (pathname: string, href: string, home: string) =>
  href === home ? pathname === href : pathname.startsWith(href);

// Ouvrier : mobile d'abord, barre d'onglets en bas.
export function MobileShell({ profile, nav, children }: { profile: Profile; nav: NavItem[]; children: React.ReactNode }) {
  const pathname = usePathname();
  const home = profiles[profile].home;
  const s = useDemo();
  const team = byId(s.workers, currentWorkerId).team;
  const last = s.messages.filter((m) => m.channel === "all" || m.channel === team).at(-1);
  const unseen = last && last.id !== s.seenMessage && pathname !== "/ouvrier/communication";
  return (
    <div className="flex flex-1 flex-col">
      <Header profile={profile} wide={false} />
      {unseen && (
        <Link
          href="/ouvrier/communication"
          role="status"
          className="relative mx-auto mt-3 flex w-[calc(100%-2rem)] max-w-[calc(28rem-2rem)] items-center gap-3 rounded-[var(--radius-btn)] border-2 border-foreground bg-accent px-4 py-3 font-display text-[18px] font-bold uppercase text-foreground shadow-[6px_6px_0_#242423]"
        >
          <span aria-hidden className="text-2xl">{last.picto ?? "📣"}</span>
          Nouvelle consigne de {last.author}
        </Link>
      )}
      <main className="mx-auto w-full max-w-md flex-1 px-4 pt-6 pb-28">{children}</main>
      <nav aria-label="Navigation" className="fixed inset-x-0 bottom-0 border-t-2 border-foreground bg-obsidian">
        <ul className="mx-auto grid max-w-md grid-cols-5">
          {nav.map((n) => {
            const active = isActive(pathname, n.href, home);
            return (
              <li key={n.href}>
                <Link
                  href={n.href}
                  aria-current={active ? "page" : undefined}
                  className={`flex h-16 flex-col items-center justify-center gap-1 px-1 text-center font-display text-[13px] font-bold uppercase ${
                    active ? "text-accent" : "text-ivory-muted"
                  }`}
                >
                  <span className={`h-1 w-8 ${active ? "bg-accent" : "bg-transparent"}`} />
                  {n.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}

// Chef et sécurité : barre latérale sur ordinateur, onglets défilants sur petit écran.
export function DesktopShell({ profile, nav, children }: { profile: Profile; nav: NavItem[]; children: React.ReactNode }) {
  const pathname = usePathname();
  const home = profiles[profile].home;
  return (
    <div className="flex flex-1 flex-col">
      <Header profile={profile} wide />
      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col lg:flex-row">
        <nav aria-label="Navigation" className="border-b-2 border-border lg:w-64 lg:shrink-0 lg:border-r-2 lg:border-b-0">
          <p className="eyebrow hidden px-6 pt-8 pb-3 text-muted lg:block">{profile === "conducteur" ? "Supervision · tous les chantiers" : site.name}</p>
          <ul className="flex gap-1 overflow-x-auto px-4 py-3 lg:flex-col lg:px-3">
            {nav.map((n) => {
              const active = isActive(pathname, n.href, home);
              return (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    aria-current={active ? "page" : undefined}
                    className={`block whitespace-nowrap rounded-[var(--radius-btn)] px-4 py-2.5 font-display text-[17px] font-bold uppercase tracking-[0.03em] transition-colors ${
                      active ? "bg-accent text-foreground" : "text-muted hover:bg-surface hover:text-foreground"
                    }`}
                  >
                    {n.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <main className="min-w-0 flex-1 px-4 py-8 sm:px-10">{children}</main>
      </div>
    </div>
  );
}
