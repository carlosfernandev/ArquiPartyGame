import type {
  Dificultad,
  ErrorValidacionJson,
  ModoValidacion,
  PreguntaEnMemoria,
  RespuestaValidacionJson,
  TipoPregunta,
} from './tipos.ts';

export const MAX_IMPORT_BYTES = 10 * 1024 * 1024; // 10 MiB

const DIFICULTADES_VALIDAS = new Set(['facil', 'media', 'dificil']);

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

function extractSyntaxPosition(error: SyntaxError, text: string): string {
  const match = error.message.match(/position\s+(\d+)/i);
  if (match) {
    const pos = Number(match[1]);
    if (!Number.isNaN(pos)) {
      const slice = text.slice(0, pos);
      const lines = slice.split('\n');
      const line = lines.length;
      const col = lines[lines.length - 1].length + 1;
      return `línea ${line}, columna ${col} (posición ${pos})`;
    }
  }
  const lineCol = error.message.match(/line\s+(\d+)\s+column\s+(\d+)/i);
  if (lineCol) {
    return `línea ${lineCol[1]}, columna ${lineCol[2]}`;
  }
  return error.message;
}

function validateQuestion(
  raw: unknown,
  preguntaNumber: number,
  modo: ModoValidacion,
  errores: ErrorValidacionJson[],
): PreguntaEnMemoria | null {
  if (!isPlainObject(raw)) {
    errores.push({
      preguntaIndex: preguntaNumber,
      campo: 'pregunta',
      motivo: 'Cada pregunta debe ser un objeto JSON.',
    });
    return null;
  }

  let valid = true;

  const enunciadoValido = isNonEmptyString(raw.enunciado);
  if (!enunciadoValido) {
    valid = false;
    errores.push({
      preguntaIndex: preguntaNumber,
      campo: 'enunciado',
      motivo: 'El enunciado es obligatorio y debe ser un texto no vacío.',
    });
  }

  let opcionesValidas = false;
  if (!Array.isArray(raw.opciones) || raw.opciones.length < 2) {
    valid = false;
    errores.push({
      preguntaIndex: preguntaNumber,
      campo: 'opciones',
      motivo: 'Debe incluir al menos 2 opciones.',
    });
  } else {
    const emptyIdx = raw.opciones.findIndex((op) => !isNonEmptyString(op));
    if (emptyIdx !== -1) {
      valid = false;
      errores.push({
        preguntaIndex: preguntaNumber,
        campo: `opciones[${emptyIdx}]`,
        motivo: 'Todas las opciones deben ser textos no vacíos.',
      });
    } else {
      opcionesValidas = true;
    }
  }

  let correctasValidas = false;
  const correctas: number[] = [];
  if (
    !Array.isArray(raw.respuestaCorrecta) ||
    raw.respuestaCorrecta.length === 0
  ) {
    valid = false;
    errores.push({
      preguntaIndex: preguntaNumber,
      campo: 'respuestaCorrecta',
      motivo: 'Debe indicar al menos una posición correcta.',
    });
  } else {
    const vistos = new Set<number>();
    const totalOpciones = Array.isArray(raw.opciones) ? raw.opciones.length : 0;
    let hasItemError = false;

    for (const item of raw.respuestaCorrecta) {
      if (typeof item !== 'number' || !Number.isInteger(item)) {
        hasItemError = true;
        errores.push({
          preguntaIndex: preguntaNumber,
          campo: 'respuestaCorrecta',
          motivo: 'Todas las posiciones deben ser números enteros.',
        });
        break;
      }
      if (vistos.has(item)) {
        hasItemError = true;
        errores.push({
          preguntaIndex: preguntaNumber,
          campo: 'respuestaCorrecta',
          motivo: `La posición ${item} está repetida.`,
        });
        break;
      }
      if (
        item < 0 ||
        (Array.isArray(raw.opciones) && item >= totalOpciones)
      ) {
        hasItemError = true;
        errores.push({
          preguntaIndex: preguntaNumber,
          campo: 'respuestaCorrecta',
          motivo: `La posición ${item} está fuera de rango (0 a ${Math.max(0, totalOpciones - 1)}).`,
        });
        break;
      }
      vistos.add(item);
      correctas.push(item);
    }

    if (hasItemError) {
      valid = false;
    } else {
      correctasValidas = true;
    }
  }

  if (!isNonEmptyString(raw.justificacion)) {
    valid = false;
    errores.push({
      preguntaIndex: preguntaNumber,
      campo: 'justificacion',
      motivo: 'La justificación es obligatoria y debe ser un texto no vacío.',
    });
  }

  let tipoResuelto: TipoPregunta =
    correctas.length > 1 ? 'multiple' : 'unica';

  if (raw.tipo !== undefined) {
    if (raw.tipo !== 'unica' && raw.tipo !== 'multiple') {
      valid = false;
      errores.push({
        preguntaIndex: preguntaNumber,
        campo: 'tipo',
        motivo: 'El tipo opcional debe ser "unica" o "multiple".',
      });
    } else if (correctasValidas) {
      const esperado: TipoPregunta =
        correctas.length > 1 ? 'multiple' : 'unica';
      if (raw.tipo !== esperado) {
        valid = false;
        errores.push({
          preguntaIndex: preguntaNumber,
          campo: 'tipo',
          motivo: `El tipo "${raw.tipo}" contradice la cantidad de respuestas correctas (${correctas.length}).`,
        });
      } else {
        tipoResuelto = raw.tipo;
      }
    }
  }

  if (modo === 'banco') {
    if (raw.unidad !== undefined && !isNonEmptyString(raw.unidad)) {
      valid = false;
      errores.push({
        preguntaIndex: preguntaNumber,
        campo: 'unidad',
        motivo: 'Si se incluye unidad, debe ser un texto no vacío.',
      });
    }
    if (raw.tema !== undefined && !isNonEmptyString(raw.tema)) {
      valid = false;
      errores.push({
        preguntaIndex: preguntaNumber,
        campo: 'tema',
        motivo: 'Si se incluye tema, debe ser un texto no vacío.',
      });
    }
    if (raw.etiquetas !== undefined) {
      if (
        !Array.isArray(raw.etiquetas) ||
        raw.etiquetas.some((tag) => !isNonEmptyString(tag))
      ) {
        valid = false;
        errores.push({
          preguntaIndex: preguntaNumber,
          campo: 'etiquetas',
          motivo: 'Las etiquetas deben ser un arreglo de textos no vacíos.',
        });
      }
    }
    if (
      raw.dificultad !== undefined &&
      (typeof raw.dificultad !== 'string' ||
        !DIFICULTADES_VALIDAS.has(raw.dificultad))
    ) {
      valid = false;
      errores.push({
        preguntaIndex: preguntaNumber,
        campo: 'dificultad',
        motivo: 'La dificultad debe ser "facil", "media" o "dificil".',
      });
    }
  }

  if (!valid || !enunciadoValido || !opcionesValidas || !correctasValidas) {
    return null;
  }

  const base: PreguntaEnMemoria = {
    id: preguntaNumber,
    enunciado: (raw.enunciado as string).trim(),
    opciones: (raw.opciones as string[]).map((op) => op.trim()),
    respuestaCorrecta: correctas,
    tipo: tipoResuelto,
    justificacion: (raw.justificacion as string).trim(),
  };

  if (modo === 'banco') {
    if (isNonEmptyString(raw.unidad)) {
      base.unidad = raw.unidad.trim();
    }
    if (isNonEmptyString(raw.tema)) {
      base.tema = raw.tema.trim();
    }
    if (Array.isArray(raw.etiquetas)) {
      base.etiquetas = (raw.etiquetas as string[]).map((t) => t.trim());
    }
    if (
      typeof raw.dificultad === 'string' &&
      DIFICULTADES_VALIDAS.has(raw.dificultad)
    ) {
      base.dificultad = raw.dificultad as Dificultad;
    }
  }

  return base;
}

/**
 * Valida una entrada JSON de preguntas con política estricta de todo o nada.
 * En modo `'instantaneo'` (H1) ignora metadatos opcionales (`unidad`, `tema`, `etiquetas`, `dificultad`).
 */
export function validarJsonImportacion(
  texto: string,
  modo: ModoValidacion = 'instantaneo',
  tamanoBytes?: number,
): RespuestaValidacionJson {
  const bytes = tamanoBytes ?? new TextEncoder().encode(texto).length;
  if (bytes > MAX_IMPORT_BYTES) {
    return {
      ok: false,
      errores: [
        {
          preguntaIndex: null,
          campo: 'tamano',
          motivo:
            'La entrada supera el límite máximo permitido de 10 MiB (10.485.760 bytes).',
        },
      ],
    };
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(texto);
  } catch (err) {
    const ubicacion =
      err instanceof SyntaxError
        ? extractSyntaxPosition(err, texto)
        : 'error de sintaxis';
    return {
      ok: false,
      errores: [
        {
          preguntaIndex: null,
          campo: 'sintaxis',
          motivo: `JSON inválido (${ubicacion}).`,
        },
      ],
    };
  }

  let rawPreguntas: unknown[] | null = null;
  let nombreSugerido: string | undefined;
  let materiaSugerida: string | undefined;

  if (Array.isArray(parsed)) {
    rawPreguntas = parsed;
  } else if (isPlainObject(parsed)) {
    if (isNonEmptyString(parsed.nombre)) {
      nombreSugerido = parsed.nombre.trim();
    }
    if (isNonEmptyString(parsed.materia)) {
      materiaSugerida = parsed.materia.trim();
    }
    if (Array.isArray(parsed.preguntas)) {
      rawPreguntas = parsed.preguntas;
    }
  }

  if (!rawPreguntas || rawPreguntas.length === 0) {
    return {
      ok: false,
      errores: [
        {
          preguntaIndex: null,
          campo: 'raiz',
          motivo:
            'La raíz debe ser un arreglo no vacío de preguntas o un objeto con el arreglo "preguntas" no vacío.',
        },
      ],
    };
  }

  const errores: ErrorValidacionJson[] = [];
  const preguntas: PreguntaEnMemoria[] = [];

  for (let i = 0; i < rawPreguntas.length; i++) {
    const validada = validateQuestion(rawPreguntas[i], i + 1, modo, errores);
    if (validada) {
      preguntas.push(validada);
    }
  }

  if (errores.length > 0) {
    return { ok: false, errores };
  }

  return {
    ok: true,
    preguntas,
    nombreSugerido,
    materiaSugerida,
  };
}
