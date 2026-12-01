import { formatearSegundos, mensajeConTiempoLegible } from './tiempo-espera';

describe('formatearSegundos', () => {
  it.each([
    [0, '0 segundos'],
    [1, '1 segundo'],
    [30, '30 segundos'],
    [59, '59 segundos'],
  ])('muestra %i segundos en segundos si es menos de un minuto', (segundos, esperado) => {
    expect(formatearSegundos(segundos)).toBe(esperado);
  });

  it.each([
    [60, '1 minuto'],
    [120, '2 minutos'],
    [300, '5 minutos'],
    [450, '7 minutos y 30 segundos'],
    [61, '1 minuto y 1 segundo'],
    [3600, '60 minutos'],
  ])('muestra %i segundos en minutos a partir de un minuto', (segundos, esperado) => {
    expect(formatearSegundos(segundos)).toBe(esperado);
  });

  it('no devuelve tiempos negativos', () => {
    expect(formatearSegundos(-5)).toBe('0 segundos');
  });
});

describe('mensajeConTiempoLegible', () => {
  it('convierte los segundos del bloqueo progresivo en minutos', () => {
    expect(mensajeConTiempoLegible('Demasiados intentos. Inténtalo de nuevo en 450 segundos'))
      .toBe('Demasiados intentos. Inténtalo de nuevo en 7 minutos y 30 segundos');
  });

  it('mantiene los segundos si falta menos de un minuto', () => {
    expect(mensajeConTiempoLegible('Demasiados intentos. Inténtalo de nuevo en 30 segundos'))
      .toBe('Demasiados intentos. Inténtalo de nuevo en 30 segundos');
  });

  it('convierte un número exacto de minutos', () => {
    expect(mensajeConTiempoLegible('Demasiados intentos de verificación. Inténtalo de nuevo en 120 segundos'))
      .toBe('Demasiados intentos de verificación. Inténtalo de nuevo en 2 minutos');
  });

  it('no modifica mensajes sin tiempo de espera', () => {
    expect(mensajeConTiempoLegible('Has superado el número de intentos permitidos.'))
      .toBe('Has superado el número de intentos permitidos.');
  });
});
