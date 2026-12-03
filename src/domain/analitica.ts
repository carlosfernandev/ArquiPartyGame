import type { Dificultad, ResultadoSesion } from './tipos.ts';

export interface RendimientoCategoria {
  categoria: string;
  respuestas: number;
  puntajeTotal: number;
  /** Promedio entre 0 y 1 de las respuestas de la categoría. */
  promedio: number;
}

export interface RendimientoHistorial {
  materia: RendimientoCategoria[];
  unidad: RendimientoCategoria[];
  tema: RendimientoCategoria[];
  dificultad: RendimientoCategoria[];
}

export interface PuntoEvolucion {
  id?: number;
  fecha: string;
  nombreSesion: string;
  modo: ResultadoSesion['modo'];
  bancoNombre?: string;
  porcentaje: number;
}

const ETIQUETAS_DIFICULTAD: Record<Dificultad, string> = {
  facil: 'Fácil',
  media: 'Media',
  dificil: 'Difícil',
};

function etiquetaDificultad(dificultad?: Dificultad): string {
  if (!dificultad) return 'Sin especificar';
  return ETIQUETAS_DIFICULTAD[dificultad];
}

interface Acumulador {
  respuestas: number;
  puntajeTotal: number;
}

function acumular(
  acumulados: Map<string, Acumulador>,
  categoria: string,
  puntaje: number,
): void {
  const actual = acumulados.get(categoria) ?? {
    respuestas: 0,
    puntajeTotal: 0,
  };
  actual.respuestas += 1;
  actual.puntajeTotal += puntaje;
  acumulados.set(categoria, actual);
}

function aCategorias(
  acumulados: Map<string, Acumulador>,
): RendimientoCategoria[] {
  return Array.from(acumulados.entries())
    .map(([categoria, datos]) => ({
      categoria,
      respuestas: datos.respuestas,
      puntajeTotal: Number(datos.puntajeTotal.toFixed(2)),
      promedio:
        datos.respuestas > 0 ? datos.puntajeTotal / datos.respuestas : 0,
    }))
    .sort((a, b) => a.categoria.localeCompare(b.categoria, 'es'));
}

/**
 * Calcula el rendimiento promedio por materia, unidad, tema y dificultad
 * usando únicamente el detalle de las sesiones de banco (RF-046, RF-048).
 */
export function calcularRendimiento(
  resultados: readonly ResultadoSesion[],
): RendimientoHistorial {
  const materia = new Map<string, Acumulador>();
  const unidad = new Map<string, Acumulador>();
  const tema = new Map<string, Acumulador>();
  const dificultad = new Map<string, Acumulador>();

  for (const resultado of resultados) {
    if (resultado.modo !== 'banco') continue;

    const materiaNombre = resultado.materiaNombre.trim() || 'Sin materia';

    for (const detalle of resultado.detalleBanco) {
      acumular(materia, materiaNombre, detalle.puntaje);
      acumular(unidad, detalle.unidad.trim() || 'Sin unidad', detalle.puntaje);
      acumular(tema, detalle.tema.trim() || 'Sin tema', detalle.puntaje);
      acumular(dificultad, etiquetaDificultad(detalle.dificultad), detalle.puntaje);
    }
  }

  return {
    materia: aCategorias(materia),
    unidad: aCategorias(unidad),
    tema: aCategorias(tema),
    dificultad: aCategorias(dificultad),
  };
}

function tiempoDe(fecha: string): number {
  const tiempo = new Date(fecha).getTime();
  return Number.isNaN(tiempo) ? 0 : tiempo;
}

/**
 * Construye la serie cronológica ascendente de sesiones, incluyendo
 * instantáneas y de banco (RF-049).
 */
export function construirEvolucion(
  resultados: readonly ResultadoSesion[],
): PuntoEvolucion[] {
  return resultados
    .map((resultado) => {
      const punto: PuntoEvolucion = {
        id: resultado.id,
        fecha: resultado.fecha,
        nombreSesion: resultado.nombreSesion,
        modo: resultado.modo,
        porcentaje: resultado.porcentaje,
      };
      if (resultado.modo === 'banco') {
        punto.bancoNombre = resultado.bancoNombre;
      }
      return punto;
    })
    .sort((a, b) => {
      const diferencia = tiempoDe(a.fecha) - tiempoDe(b.fecha);
      if (diferencia !== 0) return diferencia;
      return (a.id ?? 0) - (b.id ?? 0);
    });
}
