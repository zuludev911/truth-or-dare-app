import type { Assignment } from "../games/secretSanta";
import type { SecretSantaState } from "./secretSanta";

// Clave de API web del proyecto de Firebase. Es pública por diseño: lo que protege los
// datos son las reglas de Firestore (firestore.rules), no esta clave.
const API_KEY = "AIzaSyC18xLoPT-F5y0KMcVBofZ2s6yfWfyRUh0";
const PROJECT = "verdad-o-reto-f4230";
const DOCS = `https://firestore.googleapis.com/v1/projects/${PROJECT}/databases/(default)/documents`;

/** Los sorteos a distancia se borran solos (TTL de Firestore sobre `expireAt`). */
export const SLOT_TTL_DAYS = 30;
const SHARE_BASE = "https://verdad-o-reto.zuve.digital/s/#";
const TIMEOUT_MS = 15_000;

/** nombre del participante → id del documento en `slots`. */
export type RemoteSlots = Record<string, string>;

async function request(url: string, init?: RequestInit): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    return await fetch(url, { ...init, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

const text = (value: string) => ({ stringValue: value });

/**
 * Sube un documento por persona. El id lo genera el servidor de Firestore, así que no
 * depende de que el teléfono tenga un generador de números aleatorios seguro.
 * Si algo falla se lanza el error; lo ya creado vence solo por el TTL.
 */
export async function createRemoteSlots(
  draw: Assignment[],
  details: Pick<SecretSantaState, "amount" | "date" | "place">
): Promise<RemoteSlots> {
  const expireAt = new Date(Date.now() + SLOT_TTL_DAYS * 24 * 60 * 60 * 1000).toISOString();
  const entries = await Promise.all(
    draw.map(async ({ giver, receiver }) => {
      const fields: Record<string, unknown> = {
        giver: text(giver),
        receiver: text(receiver),
        opened: { booleanValue: false },
        expireAt: { timestampValue: expireAt },
      };
      if (details.amount) fields.amount = text(details.amount);
      if (details.date.trim()) fields.date = text(details.date.trim());
      if (details.place.trim()) fields.place = text(details.place.trim());

      const response = await request(`${DOCS}/slots?key=${API_KEY}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fields }),
      });
      if (!response.ok) throw new Error(`No se pudo crear el enlace (${response.status})`);
      const created = (await response.json()) as { name?: string };
      const id = created.name?.split("/").pop();
      if (!id) throw new Error("Respuesta sin id");
      return [giver, id] as const;
    })
  );
  return Object.fromEntries(entries);
}

/** Quiénes ya abrieron su enlace. Pide solo el campo `opened`: nunca se descarga a quién le toca. */
export async function fetchOpened(slots: RemoteSlots): Promise<Record<string, boolean>> {
  const entries = await Promise.all(
    Object.entries(slots).map(async ([name, id]) => {
      try {
        const response = await request(`${DOCS}/slots/${id}?key=${API_KEY}&mask.fieldPaths=opened`);
        if (!response.ok) return [name, false] as const;
        const doc = (await response.json()) as { fields?: { opened?: { booleanValue?: boolean } } };
        return [name, doc.fields?.opened?.booleanValue === true] as const;
      } catch {
        return [name, false] as const;
      }
    })
  );
  return Object.fromEntries(entries);
}

export const slotLink = (id: string) => `${SHARE_BASE}${id}`;

/** Mensaje que se manda a cada persona: nunca lleva el nombre de a quién le toca. */
export function slotMessage(name: string, id: string): string {
  return [
    `🎄 Hola ${name}, ya hicimos el Santa secreto (Amigo secreto).`,
    "Mira a quién le regalas aquí (el enlace se abre una sola vez, hazlo a solas):",
    slotLink(id),
  ].join("\n");
}
