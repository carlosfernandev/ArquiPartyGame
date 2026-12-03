export type TipoPregunta = 'unica' | 'multiple';

export type Dificultad = 'facil' | 'media' | 'dificil';

export type ModoValidacion = 'instantaneo' | 'banco';

export interface PreguntaEnMemoria {
  id: number;
  enunciado: string;
  opciones: string[];
  respuestaCorrecta: number[];
  tipo: TipoPregunta;
  justificacion: string;
  unidad?: string;
  tema?: string;
  etiquetas?: string[];
  dificultad?: Dificultad;
}

export interface Materia {
  id: number;
  nombre: string;
  nombreNormalizado: string;
  creadaEn: string;
}

export interface Banco {
  id: number;
  materiaId: number;
  nombre: string;
  nombreNormalizado: string;
  totalPreguntas: number;
  /** Fecha de creación. Puede faltar en bancos guardados antes de la v1. */
  creadoEn?: string;
  actualizadoEn: string;
}

export interface PreguntaGuardada {
  id: number;
  bancoId: number;
  enunciado: string;
  opciones: string[];
  respuestaCorrecta: number[];
  tipo: TipoPregunta;
  justificacion: string;
  unidad: string;
  tema: string;
  etiquetas: string[];
  dificultad?: Dificultad;
}

export interface ErrorValidacionJson {
  preguntaIndex: number | null;
  campo: string;
  motivo: string;
}

export interface ResultadoImportacion {
  ok: true;
  preguntas: PreguntaEnMemoria[];
  nombreSugerido?: string;
  materiaSugerida?: string;
}

export interface FalloImportacion {
  ok: false;
  errores: ErrorValidacionJson[];
}

export type RespuestaValidacionJson = ResultadoImportacion | FalloImportacion;

export interface DetalleInstantaneo {
  posicion: number;
  puntaje: number;
}

export interface DetalleBanco {
  preguntaId: number;
  unidad: string;
  tema: string;
  dificultad?: Dificultad;
  puntaje: number;
}

export interface ResultadoBase {
  id?: number;
  nombreSesion: string;
  fecha: string;
  totalPreguntas: number;
  puntajeTotal: number;
  porcentaje: number;
}

export interface ResultadoInstantaneo extends ResultadoBase {
  modo: 'instantaneo';
  detalleInstantaneo: DetalleInstantaneo[];
}

export interface ResultadoBanco extends ResultadoBase {
  modo: 'banco';
  bancoId: number | null;
  materiaNombre: string;
  bancoNombre: string;
  detalleBanco: DetalleBanco[];
}

export type ResultadoSesion = ResultadoInstantaneo | ResultadoBanco;

/** Resultado listo para persistir: IndexedDB asigna el `id`. */
export type NuevoResultadoSesion =
  | Omit<ResultadoInstantaneo, 'id'>
  | Omit<ResultadoBanco, 'id'>;

export interface PreguntaEnSesion {
  pregunta: PreguntaEnMemoria;
  /** Índices originales de `pregunta.opciones` en el orden mostrado en esta sesión. */
  ordenOpciones: number[];
  /** Opciones ya ordenadas según `ordenOpciones`. */
  opcionesMostradas: string[];
  /** Índices en `opcionesMostradas` que corresponden a las respuestas correctas. */
  correctasMostradas: number[];
}

export interface RespuestaRegistrada {
  posicion: number;
  preguntaId: number;
  enunciado: string;
  opcionesMostradas: string[];
  seleccionadas: number[];
  correctasMostradas: number[];
  justificacion: string;
  esCorrecta: boolean;
  puntaje: number;
}
