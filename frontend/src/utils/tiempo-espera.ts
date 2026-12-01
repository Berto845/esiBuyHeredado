/**
 * Qué: Convierte un número de segundos en un texto legible.
 * Para qué: Que el bloqueo progresivo se lea como "7 minutos y 30 segundos" y no como "450 segundos".
 * Cómo: Por debajo de un minuto devuelve solo segundos; a partir de un minuto devuelve los minutos
 *     completos y, si sobran, los segundos restantes.
 */
export function formatearSegundos(totalSegundos: number): string {
  const segundos = Math.max(0, Math.round(totalSegundos));

  if (segundos < 60) {
    return `${segundos} ${segundos === 1 ? 'segundo' : 'segundos'}`;
  }

  const minutos = Math.floor(segundos / 60);
  const restantes = segundos % 60;
  const textoMinutos = `${minutos} ${minutos === 1 ? 'minuto' : 'minutos'}`;

  if (restantes === 0) {
    return textoMinutos;
  }

  return `${textoMinutos} y ${restantes} ${restantes === 1 ? 'segundo' : 'segundos'}`;
}

/**
 * Qué: Reescribe en un mensaje del servidor los tiempos de espera dados en segundos.
 * Para qué: Mostrar el bloqueo en minutos cuando se puede, sin tocar el resto del mensaje.
 * Cómo: Busca expresiones como "450 segundos" y las sustituye por su versión formateada; si el mensaje
 *     no contiene ninguna, lo devuelve igual.
 */
export function mensajeConTiempoLegible(mensaje: string): string {
  return mensaje.replace(/(\d+)\s+segundos?\b/gi, (_, segundos: string) =>
    formatearSegundos(Number(segundos))
  );
}
