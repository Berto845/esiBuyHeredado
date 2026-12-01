import { HttpErrorResponse } from '@angular/common/http';
import { mensajeContrasenaInsegura } from './error-contrasena';

function error400(mensaje: unknown): HttpErrorResponse {
  return new HttpErrorResponse({ status: 400, error: { estado: 400, mensaje } });
}

describe('mensajeContrasenaInsegura', () => {
  it('devuelve el motivo cuando la contraseña es demasiado común', () => {
    const mensaje = 'La contraseña es demasiado común. Elige una más segura.';
    expect(mensajeContrasenaInsegura(error400(mensaje))).toBe(mensaje);
  });

  it('devuelve el motivo cuando la contraseña aparece en filtraciones', () => {
    const mensaje = 'La contraseña aparece en filtraciones conocidas. Elige una diferente.';
    expect(mensajeContrasenaInsegura(error400(mensaje))).toBe(mensaje);
  });

  it('ignora otros errores de validación', () => {
    expect(mensajeContrasenaInsegura(error400('La contraseña debe tener al menos 8 caracteres.'))).toBeNull();
  });

  it('ignora respuestas que no son 400', () => {
    const error = new HttpErrorResponse({
      status: 409,
      error: { mensaje: 'La contraseña es demasiado común. Elige una más segura.' },
    });
    expect(mensajeContrasenaInsegura(error)).toBeNull();
  });

  it('ignora errores sin mensaje o que no son HTTP', () => {
    expect(mensajeContrasenaInsegura(error400(undefined))).toBeNull();
    expect(mensajeContrasenaInsegura(new Error('x'))).toBeNull();
  });
});
