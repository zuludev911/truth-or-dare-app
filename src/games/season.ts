/**
 * Categorías de temporada: Navidad y Año Nuevo solo aparecen del 1 de
 * diciembre al 10 de enero de cada año, así que no hace falta otra OTA para
 * esconderlas ni para que vuelvan el año siguiente.
 */
export const SEASONAL_IDS = new Set(["navidad", "anonuevo"]);

export function isHolidaySeason(date = new Date()) {
  const month = date.getMonth(); // 0 = enero, 11 = diciembre
  return month === 11 || (month === 0 && date.getDate() <= 10);
}

/** Si una categoría o nivel se muestra hoy (las de temporada, solo en temporada). */
export const isInSeason = (id: string) => !SEASONAL_IDS.has(id) || isHolidaySeason();
