"use client";

import { useState, type FormEvent } from "react";

export function PilotForm() {
  const [submitted, setSubmitted] = useState(false);
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="border-t-2 border-obsidian pt-6">
        <p className="eyebrow-tag">Demande enregistrée</p>
        <p className="mt-4 font-display text-[36px] font-extrabold uppercase leading-tight text-foreground">
          Merci{company ? `, ${company}` : ""}.
        </p>
        <p className="mt-2 text-[17px] leading-[1.6] text-muted">
          Nous revenons vers vous sous 24h à{" "}
          <span className="font-semibold text-foreground">{email}</span> pour
          fixer une démo terrain.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-7">
      <div className="grid gap-7 sm:grid-cols-2">
        <div>
          <label
            htmlFor="pilot-company"
            className="block font-mono text-[13px] font-semibold uppercase tracking-[0.1em] text-foreground"
          >
            Entreprise
          </label>
          <input
            id="pilot-company"
            type="text"
            required
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Ex. BâtiWallonie SRL"
            className="mt-2 w-full border-b-2 border-obsidian/35 bg-transparent pb-3 text-[18px] font-medium text-foreground placeholder:text-muted/65 focus:border-obsidian focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="pilot-email"
            className="block font-mono text-[13px] font-semibold uppercase tracking-[0.1em] text-foreground"
          >
            E-mail professionnel
          </label>
          <input
            id="pilot-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="nom@entreprise.be"
            className="mt-2 w-full border-b-2 border-obsidian/35 bg-transparent pb-3 text-[18px] font-medium text-foreground placeholder:text-muted/65 focus:border-obsidian focus:outline-none"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <button type="submit" className="btn-primary cursor-pointer px-7 py-4">
          Planifier un chantier pilote
        </button>
        <p className="font-mono text-[13px] font-medium text-muted">
          Réponse sous 24h · Sans engagement
        </p>
      </div>
    </form>
  );
}
