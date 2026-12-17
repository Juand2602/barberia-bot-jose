// PROVISIONAL (diciembre 2026): estos días se atiende por orden de llegada, sin citas por el bot.
// Después del 31/12/2026 deja de tener efecto solo; en enero se puede borrar este archivo.
const FECHAS_ORDEN_DE_LLEGADA = ['2026-12-23', '2026-12-24', '2026-12-30', '2026-12-31'];

// Fecha local (TZ=America/Bogota) en formato AAAA-MM-DD.
const claveFecha = (d: Date): string =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

export const esFechaOrdenDeLlegada = (fecha: Date): boolean =>
  FECHAS_ORDEN_DE_LLEGADA.includes(claveFecha(fecha));

export const avisoOrdenDeLlegadaVigente = (ahora: Date = new Date()): boolean =>
  claveFecha(ahora) <= FECHAS_ORDEN_DE_LLEGADA[FECHAS_ORDEN_DE_LLEGADA.length - 1];

export const AVISO_ORDEN_DE_LLEGADA =
  '📢 *Aviso:* los días 23, 24, 30 y 31 de diciembre no atenderemos con cita, sino por orden de llegada.';
