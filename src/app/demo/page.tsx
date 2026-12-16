import Image from "next/image";
import Link from "next/link";
import { profiles, site, type Profile } from "@/data/demo";

const index: Record<Profile, string> = { ouvrier: "01", chef: "02", securite: "03", conducteur: "04" };

export default function Demo() {
  return (
    <section className="surface-grain relative flex flex-1 flex-col border-t-[5px] border-accent bg-obsidian text-ivory">
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-6 py-20 md:px-10">
        <Link href="/" className="inline-flex items-center gap-3 self-start font-display text-[32px] font-extrabold uppercase tracking-[0.02em] text-ivory">
          <Image
            src="/logo.png"
            alt=""
            width={40}
            height={40}
            className="h-10 w-10 rounded-[var(--radius-btn)] border border-obsidian-border"
          />
          <span>
            TeamSite<span className="text-accent">.</span>
          </span>
        </Link>
        <p className="eyebrow-tag mt-14 self-start">Prototype de démonstration · {site.name}</p>
        <h1 className="display-section mt-4 max-w-3xl text-ivory">
          Choisissez un <span className="text-accent">personnage</span>.
        </h1>
        <div className="mt-12 grid gap-px overflow-hidden rounded-[var(--radius-card)] border-2 border-obsidian-border bg-obsidian-border sm:grid-cols-2 lg:grid-cols-4">
          {(Object.keys(profiles) as Profile[]).map((p) => (
            <Link key={p} href={profiles[p].home} className="flex flex-col gap-2 border-t-[5px] border-transparent bg-obsidian-surface p-6 transition-colors hover:border-accent hover:bg-obsidian">
              <span className="font-mono text-[13px] font-semibold text-accent">{index[p]}</span>
              <span className="display-card text-ivory">{profiles[p].name}</span>
              <span className="text-[17px] text-ivory-muted">{profiles[p].role}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
