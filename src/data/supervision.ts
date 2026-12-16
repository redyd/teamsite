// Lectures « tous chantiers » pour le conducteur de travaux : avancement, besoins, alertes.
// Tout est calculé à partir de l'état partagé : une action d'Ahmed ou de Sophie se répercute ici.
import { isLate, isPresent, MAIN_SITE, type AlertStatus, type DemoState, type Material } from "./demo";

export const teamSite = (s: DemoState, teamId: string) => s.teams.find((t) => t.id === teamId)?.site ?? "";
export const siteTeams = (s: DemoState, siteId: string) => s.teams.filter((t) => t.site === siteId);
export const siteTasks = (s: DemoState, siteId: string) => s.tasks.filter((t) => teamSite(s, t.team) === siteId);
export const teamMembers = (s: DemoState, teamId: string) => s.workers.filter((w) => w.team === teamId);
export const materialSite = (m: Material) => m.site ?? MAIN_SITE;
export const needed = (m: Material) => m.needed ?? m.min;

export function progress(tasks: { status: string }[]) {
  const done = tasks.filter((t) => t.status === "Terminé").length;
  return { done, total: tasks.length, pct: tasks.length ? Math.round((done / tasks.length) * 100) : 0 };
}

// Équipe « affectée » si elle a des tâches ouvertes ou un travail planifié, sinon disponible.
export function teamAvailability(s: DemoState, teamId: string) {
  const open = s.tasks.filter((t) => t.team === teamId && t.status !== "Terminé").length;
  const works = s.works.filter((w) => w.team === teamId).length;
  return { open, works, status: open + works > 0 ? "Affectée" : "Disponible" } as const;
}

export const present = (s: DemoState) => s.workers.filter(isPresent);

export type AlertType =
  | "Incident de sécurité" | "Manque de matériel" | "Retard de livraison"
  | "Tâche bloquée" | "Retard planning" | "Manque de personnel";

export const alertTypes: AlertType[] = ["Incident de sécurité", "Manque de matériel", "Retard de livraison", "Tâche bloquée", "Retard planning", "Manque de personnel"];

export type Alert = {
  key: string;
  type: AlertType;
  title: string;
  detail: string;
  site: string;
  team?: string;
  severity: "Haute" | "Moyenne" | "Faible";
  status: AlertStatus;
  incidentId?: string; // l'état d'un incident est celui de l'incident lui-même
};

export function computeAlerts(s: DemoState): Alert[] {
  const st = (key: string): AlertStatus => s.alertStatus[key] ?? "Nouveau";
  const out: Alert[] = [];

  for (const i of s.incidents) {
    const reporter = s.workers.find((w) => w.id === i.reporter);
    out.push({
      key: `inc-${i.id}`, type: "Incident de sécurité", title: i.title, detail: `${i.zone} · signalé par ${reporter?.name ?? "—"} à ${i.time}`,
      site: i.site ?? MAIN_SITE, team: reporter?.team, severity: i.severity === "Élevée" ? "Haute" : i.severity, status: i.status, incidentId: i.id,
    });
  }
  for (const r of s.materialReports) {
    const m = s.materials.find((x) => x.id === r.material);
    const w = s.workers.find((x) => x.id === r.worker);
    const key = `rep-${r.id}`;
    out.push({
      key, type: "Manque de matériel", title: `Manque signalé : ${m?.name ?? "—"} (${r.quantity} ${m?.unit ?? ""})`,
      detail: `Signalé par ${w?.name ?? "—"} à ${r.time}`, site: m ? materialSite(m) : MAIN_SITE, team: w?.team,
      severity: "Moyenne", status: r.status === "Traité" ? "Résolu" : st(key),
    });
  }
  for (const m of s.materials) {
    const late = m.deliveryStatus === "En retard" || m.deliveryStatus === "Non confirmée";
    if (late) {
      const key = `liv-${m.id}`;
      out.push({
        key, type: "Retard de livraison", title: `${m.name} : livraison ${m.deliveryStatus?.toLowerCase()}`,
        detail: `Prévue le ${m.deliveryDate ?? "—"} · disponible ${m.stock}/${needed(m)} ${m.unit}`,
        site: materialSite(m), team: m.team, severity: m.deliveryStatus === "En retard" ? "Haute" : "Moyenne", status: st(key),
      });
    } else if (m.stock < needed(m)) {
      const key = `stk-${m.id}`;
      out.push({
        key, type: "Manque de matériel", title: `${m.name} : stock insuffisant`, detail: `Disponible ${m.stock}/${needed(m)} ${m.unit}`,
        site: materialSite(m), team: m.team, severity: "Moyenne", status: st(key),
      });
    }
  }
  for (const t of s.tasks) {
    if (t.status === "Bloqué") {
      const key = `blk-${t.id}`;
      out.push({
        key, type: "Tâche bloquée", title: t.title, detail: `Motif : ${t.blockedReason ?? "non précisé"}${t.deadline ? ` · échéance ${t.deadline}` : ""}`,
        site: teamSite(s, t.team), team: t.team, severity: "Haute", status: st(key),
      });
    } else if (isLate(t)) {
      const key = `ret-${t.id}`;
      out.push({
        key, type: "Retard planning", title: t.title, detail: `Échéance dépassée (${t.deadline}) · ${t.status}`,
        site: teamSite(s, t.team), team: t.team, severity: "Moyenne", status: st(key),
      });
    }
  }
  for (const team of s.teams) {
    const n = teamMembers(s, team.id).length;
    if (n < 3 && teamAvailability(s, team.id).open > 0) {
      const key = `pers-${team.id}`;
      out.push({
        key, type: "Manque de personnel", title: `${team.name} : ${n} ouvrier(s) seulement`, detail: "Effectif insuffisant pour les tâches en cours",
        site: team.site, team: team.id, severity: "Moyenne", status: st(key),
      });
    }
  }
  for (const w of s.works) {
    if (!w.team) {
      const key = `wk-${w.id}`;
      out.push({
        key, type: "Manque de personnel", title: `Aucune équipe pour « ${w.title} »`, detail: `Travail prévu du ${w.start} au ${w.end}`,
        site: w.site, severity: "Moyenne", status: st(key),
      });
    }
  }
  return out;
}

export const openAlerts = (alerts: Alert[]) => alerts.filter((a) => a.status !== "Résolu");

// Un chantier demande de l'attention s'il est en retard ou a une alerte haute non résolue.
export function siteAttention(s: DemoState, alerts: Alert[], siteId: string) {
  const site = s.sites.find((x) => x.id === siteId);
  const high = openAlerts(alerts).filter((a) => a.site === siteId && a.severity === "Haute");
  const late = siteTasks(s, siteId).filter(isLate).length;
  return { needsAttention: site?.status === "En retard" || high.length > 0 || late > 0, high: high.length, late };
}
