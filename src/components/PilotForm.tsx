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
      <div className="border-t border-border pt-6">
        <p className="eyebrow text-accent-text">Demande enregistrée</p>
        <p className="mt-2 font-serif text-[28px] leading-tight text-foreground">
          Merci{company ? `, ${company}` : ""}.
        </p>
        <p className="mt-2 text-[14px] leading-[1.6] text-muted">
          Nous revenons vers vous sous 24h à{" "}
          <span className="text-foreground">{email}</span> pour fixer une démo
          terrain.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="pilot-company"
            className="block font-mono text-[11px] uppercase tracking-[0.12em] text-muted"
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
            className="mt-2 w-full border-b border-foreground/25 bg-transparent pb-2.5 text-[15px] text-foreground placeholder:text-muted/65 focus:border-accent focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="pilot-email"
            className="block font-mono text-[11px] uppercase tracking-[0.12em] text-muted"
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
            className="mt-2 w-full border-b border-foreground/25 bg-transparent pb-2.5 text-[15px] text-foreground placeholder:text-muted/65 focus:border-accent focus:outline-none"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <button type="submit" className="btn-primary cursor-pointer px-6 py-3.5">
          Planifier un chantier pilote
        </button>
        <p className="font-mono text-[11px] text-muted">
          Réponse sous 24h · Sans engagement
        </p>
      </div>
    </form>
  );
}
