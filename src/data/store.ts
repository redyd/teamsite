"use client";

// État partagé entre les trois profils, sans backend :
// gardé en mémoire, sauvegardé dans localStorage et synchronisé entre onglets
// (Ahmed dans une fenêtre, Sophie dans une autre : les changements apparaissent chez l'autre).
// shortcut: un seul navigateur ; pour plusieurs appareils il faudra un vrai backend temps réel.

import { useSyncExternalStore } from "react";
import { currentWorkerId, initialState, ONSS_SENT, presetConsignes, type DemoState, type Incident, type Message, type Task } from "./demo";

const KEY = "teamsite-demo-v2";
let state: DemoState = initialState;
let loaded = false;
const listeners = new Set<() => void>();

const emit = () => listeners.forEach((l) => l());

function load() {
  if (loaded) return;
  loaded = true;
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) state = JSON.parse(raw);
    // page rechargée pendant une synchro : on revient à l'état hors ligne, sans bandeau figé
    state = { ...state, syncing: false, synced: null };
  } catch {
    // données corrompues : on garde l'état initial
  }
  window.addEventListener("storage", (e) => {
    if (e.key !== KEY) return;
    state = e.newValue ? JSON.parse(e.newValue) : initialState;
    emit();
  });
  emit();
}

function subscribe(listener: () => void) {
  load();
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useDemo() {
  // Côté serveur et à l'hydratation : état initial, puis l'état sauvegardé.
  return useSyncExternalStore(subscribe, () => state, () => initialState);
}

function commit(fn: (s: DemoState) => DemoState) {
  state = fn(state);
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // quota dépassé (photos) : l'état reste valable pour la session
  }
  emit();
}

// Action d'un utilisateur : hors ligne, elle reste utilisable mais est comptée « en attente ».
function update(fn: (s: DemoState) => DemoState) {
  commit((s) => {
    const next = fn(s);
    return next !== s && s.offline ? { ...next, pending: next.pending + 1 } : next;
  });
}

const now = () => new Date().toTimeString().slice(0, 5);
const today = () => new Date().toLocaleDateString("fr-BE", { day: "2-digit", month: "2-digit", year: "numeric" });
const newId = (p: string) => `${p}${Date.now().toString(36)}`;
const patch = <T extends { id: string }>(list: T[], id: string, changes: Partial<T>) =>
  list.map((x) => (x.id === id ? { ...x, ...changes } : x));

// --- Actions ---

export const resetDemo = () => commit(() => initialState);

export const goOffline = () => commit((s) => ({ ...s, offline: true, syncing: false, synced: null }));

// Animation de synchronisation (~2 s), puis confirmation affichée quelques secondes.
export function restoreConnection() {
  commit((s) => ({ ...s, syncing: true }));
  setTimeout(() => {
    commit((s) => ({ ...s, offline: false, syncing: false, synced: s.pending, pending: 0 }));
    setTimeout(() => commit((s) => ({ ...s, synced: null })), 4000);
  }, 2000);
}

export const markSeen = (messageId: string) => commit((s) => (s.seenMessage === messageId ? s : { ...s, seenMessage: messageId }));

export const setTaskStatus = (id: string, status: Task["status"], blockedReason?: string) =>
  update((s) => ({ ...s, tasks: patch(s.tasks, id, { status, blockedReason: status === "Bloqué" ? blockedReason : undefined }) }));

export const saveTask = (task: Omit<Task, "id"> & { id?: string }) =>
  update((s) => ({
    ...s,
    tasks: task.id ? patch(s.tasks, task.id, task) : [...s.tasks, { ...task, id: newId("t") }],
  }));

export const addIncident = (i: Pick<Incident, "title" | "zone" | "severity" | "photo">) =>
  update((s) => ({
    ...s,
    incidents: [{ ...i, id: newId("i"), type: "Danger", reporter: currentWorkerId, time: now(), status: "Nouveau" }, ...s.incidents],
  }));

export const setIncidentStatus = (id: string, status: Incident["status"]) =>
  update((s) => ({ ...s, incidents: patch(s.incidents, id, { status }) }));

export const addMaterialReport = (material: string, quantity: number, photo?: string) =>
  update((s) => ({
    ...s,
    materialReports: [{ id: newId("r"), material, quantity, photo, worker: currentWorkerId, time: now(), status: "Nouveau" }, ...s.materialReports],
  }));

export const closeMaterialReport = (id: string) =>
  update((s) => ({ ...s, materialReports: patch(s.materialReports, id, { status: "Traité" }) }));

export const setStock = (id: string, stock: number) =>
  update((s) => ({ ...s, materials: patch(s.materials, id, { stock: Math.max(0, stock) }) }));

// preset : index d'une consigne préenregistrée (traduite) ; sinon texte libre non traduit.
export const sendMessage = (channel: string, text: string, important: boolean, preset?: number) =>
  update((s) => {
    const c = preset === undefined ? undefined : presetConsignes[preset];
    const msg: Message = {
      id: newId("c"), channel, author: "Sophie", time: now(), important,
      text: c ? c.text.fr : text, translations: c?.text, picto: c?.picto,
    };
    return { ...s, messages: [...s.messages, msg] };
  });

// Scan QR simulé : entrée si pas encore pointé, sinon sortie. Transmis à l'ONSS (simulé).
export const scanQr = (workerId = currentWorkerId) =>
  update((s) => {
    const w = s.workers.find((x) => x.id === workerId)!;
    const t = now();
    if (!w.checkIn) {
      return {
        ...s,
        workers: patch(s.workers, workerId, { checkIn: t }),
        pointages: [{ id: newId("p"), date: today(), worker: workerId, in: t, out: "—", onss: "En attente" }, ...s.pointages],
      };
    }
    if (w.checkOut) return s;
    const row = s.pointages.find((p) => p.worker === workerId && p.out === "—");
    return {
      ...s,
      workers: patch(s.workers, workerId, { checkOut: t }),
      pointages: row ? patch(s.pointages, row.id, { out: t, onss: "En attente" }) : s.pointages,
    };
  });

export const transmitOnss = () =>
  update((s) => ({ ...s, pointages: s.pointages.map((p) => (p.onss === ONSS_SENT ? p : { ...p, onss: ONSS_SENT })) }));

// Inventaire de fin de journée : applique toutes les quantités comptées d'un coup.
export const confirmInventory = (counts: Record<string, number>) =>
  update((s) => ({
    ...s,
    materials: s.materials.map((m) => (m.id in counts ? { ...m, stock: Math.max(0, counts[m.id]) } : m)),
    stockCheckedAt: now(),
  }));

// Photo réduite (max 480 px) pour rester léger dans localStorage.
export function readPhoto(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, 480 / Math.max(img.width, img.height));
      const canvas = document.createElement("canvas");
      canvas.width = img.width * scale;
      canvas.height = img.height * scale;
      canvas.getContext("2d")!.drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(img.src);
      resolve(canvas.toDataURL("image/jpeg", 0.7));
    };
    img.onerror = reject;
    img.src = URL.createObjectURL(file);
  });
}
