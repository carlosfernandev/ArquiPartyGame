import type {
  PreguntaEnMemoria,
  PreguntaEnSesion,
} from './tipos.ts';

export const MAX_PREGUNTAS_ALEATORIAS = 50;

export interface OpcionesSesion {
  ordenAleatorioPreguntas: boolean;
  ordenAleatorioOpciones: boolean;
}

function shuffle<T>(items: readonly T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Prepara la lista de preguntas para una sesión de estudio.
 * Si `ordenAleatorioPreguntas` está activo, baraja y limita a 50 preguntas (RF-030).
 * Si `ordenAleatorioOpciones` está activo, permuta las opciones y remapea las correctas (RF-031).
 */
export function prepararSesion(
  preguntas: readonly PreguntaEnMemoria[],
  opciones: OpcionesSesion,
): PreguntaEnSesion[] {
  const seleccionadas = opciones.ordenAleatorioPreguntas
    ? shuffle(preguntas).slice(0, MAX_PREGUNTAS_ALEATORIAS)
    : [...preguntas];

  return seleccionadas.map((pregunta) => {
    const indices = pregunta.opciones.map((_, idx) => idx);
    const ordenOpciones = opciones.ordenAleatorioOpciones
      ? shuffle(indices)
      : indices;

    const opcionesMostradas = ordenOpciones.map((idx) => pregunta.opciones[idx]);
    const correctasOriginales = new Set(pregunta.respuestaCorrecta);
    const correctasMostradas = ordenOpciones
      .map((origIdx, shownIdx) => (correctasOriginales.has(origIdx) ? shownIdx : -1))
      .filter((idx) => idx !== -1);

    return {
      pregunta,
      ordenOpciones,
      opcionesMostradas,
      correctasMostradas,
    };
  });
}

export interface EvaluacionRespuesta {
  esCorrecta: boolean;
  puntaje: number;
}

/**
 * Evalúa las opciones seleccionadas por el usuario (RF-037, RF-040).
 * - Única: 1 o 0.
 * - Múltiple: correcta solo si coincide exactamente; puntaje parcial `max(0, (aciertos - errores) / totalCorrectas)`.
 */
export function evaluarRespuesta(
  item: PreguntaEnSesion,
  seleccionadas: readonly number[],
): EvaluacionRespuesta {
  const correctasSet = new Set(item.correctasMostradas);
  const seleccionadasUnicas = Array.from(new Set(seleccionadas));

  if (item.pregunta.tipo === 'unica') {
    const esCorrecta =
      seleccionadasUnicas.length === 1 &&
      correctasSet.has(seleccionadasUnicas[0]);
    return {
      esCorrecta,
      puntaje: esCorrecta ? 1 : 0,
    };
  }

  let aciertos = 0;
  let errores = 0;

  for (const idx of seleccionadasUnicas) {
    if (correctasSet.has(idx)) {
      aciertos++;
    } else {
      errores++;
    }
  }

  const totalCorrectas = correctasSet.size;
  const esCorrecta =
    aciertos === totalCorrectas &&
    errores === 0 &&
    seleccionadasUnicas.length === totalCorrectas;

  const puntaje =
    totalCorrectas > 0
      ? Math.max(0, (aciertos - errores) / totalCorrectas)
      : 0;

  return { esCorrecta, puntaje };
}

export function letraOpcion(index: number): string {
  return String.fromCharCode(65 + index);
}

export function generarNombreSesionInstantanea(
  nombreSugerido?: string,
  nombreArchivo?: string,
  fecha: Date = new Date(),
): string {
  if (nombreSugerido && nombreSugerido.trim().length > 0) {
    return nombreSugerido.trim();
  }
  if (nombreArchivo && nombreArchivo.trim().length > 0) {
    return nombreArchivo.replace(/\.json$/i, '').trim();
  }
  const yyyy = fecha.getFullYear();
  const mm = String(fecha.getMonth() + 1).padStart(2, '0');
  const dd = String(fecha.getDate()).padStart(2, '0');
  const hh = String(fecha.getHours()).padStart(2, '0');
  const min = String(fecha.getMinutes()).padStart(2, '0');
  return `Instantáneo — ${yyyy}-${mm}-${dd} ${hh}:${min}`;
}
