import { environment } from '../../environments/environment';

export const URL_BACKEND = environment.backendUrl;
export const URL_API = `${URL_BACKEND}/api`;

/**
 * Resuelve la URL completa de la imagen de un producto para que funcione tanto
 * tras el proxy de desarrollo web como de forma directa desde la app móvil nativa.
 */
export function urlImagenProducto(imagen: string): string {
  if (/^(https?:\/\/|data:)/i.test(imagen)) {
    return imagen;
  }

  const rutaImagen = imagen.startsWith('/') ? imagen : `/imagenes/productos/${imagen}`;

  return `${URL_BACKEND}${rutaImagen}`;
}
