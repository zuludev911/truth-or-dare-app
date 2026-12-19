import type { IllustrationName } from "./ui/Illustration";
import { IOS_EDITION, isAvailable } from "./games/edition";
import { isInSeason } from "./games/season";

export interface CategoryConfig {
  id: string;
  name: string;
  /** Ilustración del rediseño. */
  illustration: IllustrationName;
  /** Intensidad de 1 a 3 llamas. */
  level: number;
  /** Se desbloquea viendo un video (ver utils/unlock). */
  locked?: boolean;
}

const ALL_CATEGORIES: CategoryConfig[] = [
  // De temporada (ver games/season): van primero mientras se muestran.
  { id: "navidad", name: "Navidad", illustration: "nav", level: 1 },
  { id: "anonuevo", name: "Año Nuevo", illustration: "anonuevo", level: 1 },
  { id: "clasico", name: "Clásico", illustration: "clasico", level: 1 },
  // En iOS Picante se desbloquea con un video; en Android es libre.
  { id: "picante", name: "Picante", illustration: "vor", level: 2, locked: IOS_EDITION },
  { id: "extremo", name: "Extremo", illustration: "extremo", level: 3, locked: true },
  { id: "parejas", name: "Parejas", illustration: "parejas", level: 2 },
  { id: "amigos", name: "Amigos", illustration: "amigos", level: 1 },
  { id: "chicas", name: "Chicas", illustration: "chicas", level: 2, locked: true },
];

/** En iOS no van Extremo ni Chicas (ver games/edition); las de temporada, solo en temporada. */
export const CATEGORIES = ALL_CATEGORIES.filter((c) => isAvailable(c.id) && isInSeason(c.id));

// Página de descarga (repo verdad-o-reto-web, GitHub Pages con dominio propio): quien recibe una
// carta o un recordatorio llega a su tienda, sea Android o iPhone.
export const STORE_URL = "https://verdad-o-reto.zuve.digital/";

// Categorías con cartas nuevas: muestran la etiqueta "¡Nuevas!" hasta esa fecha.
export const NEW_CONTENT_UNTIL: Record<string, string> = {
  picante: "2026-11-09",
  extremo: "2026-11-09",
  navidad: "2027-01-11",
  anonuevo: "2027-01-11",
};
