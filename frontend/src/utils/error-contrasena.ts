import { HttpErrorResponse } from '@angular/common/http';

/**
 * Qué: Extrae el motivo cuando el servidor rechaza una contraseña por común o filtrada.
 * Para qué: Que el usuario sepa que debe elegir otra distinta y no vea un error genérico.
 * Cómo: Mira el "mensaje" de una respuesta 400 y lo devuelve solo si habla de una contraseña
 *     demasiado común o presente en filtraciones; en cualquier otro caso devuelve null.
 */
export function mensajeContrasenaInsegura(error: unknown): string | null {
  if (!(error instanceof HttpErrorResponse) || error.status !== 400) {
    return null;
  }

  const mensaje: unknown = error.error?.mensaje;
  if (typeof mensaje !== 'string') {
    return null;
  }

  return /demasiado com[uú]n|filtraciones/i.test(mensaje) ? mensaje : null;
}
