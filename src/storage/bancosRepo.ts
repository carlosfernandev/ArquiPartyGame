import type {
  Banco,
  Dificultad,
  Materia,
  PreguntaEnMemoria,
  PreguntaGuardada,
} from '../domain/tipos.ts';
import { openDatabase, STORES } from './db.ts';
import { normalizarNombre } from './materiasRepo.ts';

export interface BancoConDetalle {
  banco: Banco;
  materiaNombre: string;
  unidades: string[];
  temas: string[];
}

export interface GuardarBancoInput {
  nombreBanco: string;
  materiaId: number;
  preguntas: PreguntaEnMemoria[];
  unidadComun?: string;
  temaComun?: string;
  confirmarReemplazo?: boolean;
}

export async function existeBancoEnMateria(
  materiaId: number,
  nombreBanco: string,
): Promise<Banco | null> {
  const normalizado = normalizarNombre(nombreBanco);
  if (!normalizado) return null;

  const db = await openDatabase();
  return new Promise<Banco | null>((resolve, reject) => {
    const tx = db.transaction(STORES.bancos, 'readonly');
    const store = tx.objectStore(STORES.bancos);
    const idx = store.index('materia_nombre');
    const req = idx.get([materiaId, normalizado]);

    req.onsuccess = () => {
      resolve((req.result as Banco | undefined) ?? null);
    };
    tx.onerror = () => {
      reject(tx.error ?? new Error('No se pudo verificar el banco existente.'));
    };
  });
}

/**
 * Desvincula del banco los resultados históricos para conservarlos sin una
 * referencia rota cuando el banco se elimina o reemplaza (RF-046).
 */
function desvincularResultadosDeBanco(
  store: IDBObjectStore,
  bancoId: number,
): void {
  const cursorReq = store.index('bancoId').openCursor(IDBKeyRange.only(bancoId));
  cursorReq.onsuccess = () => {
    const cursor = cursorReq.result;
    if (!cursor) return;
    cursor.update({ ...(cursor.value as Record<string, unknown>), bancoId: null });
    cursor.continue();
  };
}

function resolverPreguntasParaBanco(
  preguntas: PreguntaEnMemoria[],
  unidadComun?: string,
  temaComun?: string,
): Omit<PreguntaGuardada, 'id' | 'bancoId'>[] {
  const uComun = unidadComun?.trim() ?? '';
  const tComun = temaComun?.trim() ?? '';

  return preguntas.map((p, idx) => {
    const unidad = (p.unidad?.trim() || uComun).trim();
    const tema = (p.tema?.trim() || tComun).trim();

    if (!unidad) {
      throw new Error(
        `La pregunta ${idx + 1} no tiene unidad; asigna una unidad común.`,
      );
    }
    if (!tema) {
      throw new Error(
        `La pregunta ${idx + 1} no tiene tema; asigna un tema común.`,
      );
    }

    const item: Omit<PreguntaGuardada, 'id' | 'bancoId'> = {
      enunciado: p.enunciado,
      opciones: [...p.opciones],
      respuestaCorrecta: [...p.respuestaCorrecta],
      tipo: p.tipo,
      justificacion: p.justificacion,
      unidad,
      tema,
      etiquetas: p.etiquetas ? [...p.etiquetas] : [],
    };
    if (p.dificultad) {
      item.dificultad = p.dificultad;
    }
    return item;
  });
}

/**
 * Guarda o reemplaza un banco completo en una única transacción atómica (RNF-005, RF-019, RF-020, RF-023).
 */
export async function guardarOReemplazarBanco(
  input: GuardarBancoInput,
): Promise<{ banco: Banco; reemplazado: boolean }> {
  const nombreLimpio = input.nombreBanco.trim();
  if (!nombreLimpio) {
    throw new Error('El nombre del banco es obligatorio.');
  }
  if (input.preguntas.length === 0) {
    throw new Error('El banco debe contener al menos una pregunta.');
  }

  const preguntasPreparadas = resolverPreguntasParaBanco(
    input.preguntas,
    input.unidadComun,
    input.temaComun,
  );
  const nombreNormalizado = normalizarNombre(nombreLimpio);
  const ahora = new Date().toISOString();
  const db = await openDatabase();

  return new Promise<{ banco: Banco; reemplazado: boolean }>(
    (resolve, reject) => {
      const tx = db.transaction(
        [STORES.materias, STORES.bancos, STORES.preguntas, STORES.resultados],
        'readwrite',
      );
      const materiasStore = tx.objectStore(STORES.materias);
      const bancosStore = tx.objectStore(STORES.bancos);
      const preguntasStore = tx.objectStore(STORES.preguntas);
      const resultadosStore = tx.objectStore(STORES.resultados);

      let resultadoFinal: { banco: Banco; reemplazado: boolean } | null = null;
      let errorExplicito: Error | null = null;

      tx.oncomplete = () => {
        if (resultadoFinal) {
          resolve(resultadoFinal);
        } else {
          reject(
            errorExplicito ?? new Error('No se pudo completar el guardado.'),
          );
        }
      };

      tx.onerror = () => {
        reject(
          errorExplicito ??
            tx.error ??
            new Error('Falló la transacción de guardado del banco.'),
        );
      };

      tx.onabort = () => {
        reject(
          errorExplicito ??
            tx.error ??
            new Error('Se revirtió el guardado del banco.'),
        );
      };

      const matReq = materiasStore.get(input.materiaId);
      matReq.onsuccess = () => {
        if (!matReq.result) {
          errorExplicito = new Error('La materia seleccionada no existe.');
          tx.abort();
          return;
        }

        const idxBanco = bancosStore.index('materia_nombre');
        const dupReq = idxBanco.get([input.materiaId, nombreNormalizado]);

        dupReq.onsuccess = () => {
          const existente = dupReq.result as Banco | undefined;

          if (existente && !input.confirmarReemplazo) {
            errorExplicito = new Error('BANCO_DUPLICADO');
            tx.abort();
            return;
          }

          const insertarPreguntas = (bancoFinal: Banco, reemplazado: boolean) => {
            for (const p of preguntasPreparadas) {
              preguntasStore.add({
                ...p,
                bancoId: bancoFinal.id,
              });
            }
            resultadoFinal = { banco: bancoFinal, reemplazado };
          };

          if (existente) {
            const preguntasIdx = preguntasStore.index('bancoId');
            const cursorReq = preguntasIdx.openCursor(
              IDBKeyRange.only(existente.id),
            );
            cursorReq.onsuccess = () => {
              const cursor = cursorReq.result;
              if (cursor) {
                cursor.delete();
                cursor.continue();
                return;
              }

              const actualizado: Banco = {
                ...existente,
                nombre: nombreLimpio,
                nombreNormalizado,
                totalPreguntas: preguntasPreparadas.length,
                creadoEn: existente.creadoEn ?? existente.actualizadoEn,
                actualizadoEn: ahora,
              };
              bancosStore.put(actualizado);
              desvincularResultadosDeBanco(resultadosStore, existente.id);
              insertarPreguntas(actualizado, true);
            };
          } else {
            const nuevoBanco: Omit<Banco, 'id'> = {
              materiaId: input.materiaId,
              nombre: nombreLimpio,
              nombreNormalizado,
              totalPreguntas: preguntasPreparadas.length,
              creadoEn: ahora,
              actualizadoEn: ahora,
            };
            const addReq = bancosStore.add(nuevoBanco);
            addReq.onsuccess = () => {
              const bancoCreado: Banco = {
                ...nuevoBanco,
                id: Number(addReq.result),
              };
              insertarPreguntas(bancoCreado, false);
            };
          }
        };
      };
    },
  );
}

export async function listarBancosConDetalle(): Promise<BancoConDetalle[]> {
  const db = await openDatabase();

  return new Promise<BancoConDetalle[]>((resolve, reject) => {
    const tx = db.transaction(
      [STORES.materias, STORES.bancos, STORES.preguntas],
      'readonly',
    );
    const materiasReq = tx.objectStore(STORES.materias).getAll();
    const bancosReq = tx.objectStore(STORES.bancos).getAll();
    const preguntasReq = tx.objectStore(STORES.preguntas).getAll();

    tx.oncomplete = () => {
      const materias = (materiasReq.result as Materia[]) ?? [];
      const bancos = (bancosReq.result as Banco[]) ?? [];
      const preguntas = (preguntasReq.result as PreguntaGuardada[]) ?? [];

      const materiaMap = new Map<number, string>();
      for (const m of materias) {
        materiaMap.set(m.id, m.nombre);
      }

      const unidadesPorBanco = new Map<number, Set<string>>();
      const temasPorBanco = new Map<number, Set<string>>();

      for (const p of preguntas) {
        if (!unidadesPorBanco.has(p.bancoId)) {
          unidadesPorBanco.set(p.bancoId, new Set());
        }
        if (!temasPorBanco.has(p.bancoId)) {
          temasPorBanco.set(p.bancoId, new Set());
        }
        if (p.unidad) unidadesPorBanco.get(p.bancoId)!.add(p.unidad);
        if (p.tema) temasPorBanco.get(p.bancoId)!.add(p.tema);
      }

      const resultado: BancoConDetalle[] = bancos
        .map((banco) => ({
          banco,
          materiaNombre: materiaMap.get(banco.materiaId) ?? 'Sin materia',
          unidades: Array.from(unidadesPorBanco.get(banco.id) ?? []).sort(),
          temas: Array.from(temasPorBanco.get(banco.id) ?? []).sort(),
        }))
        .sort((a, b) => {
          const cmpMat = a.materiaNombre.localeCompare(b.materiaNombre, 'es');
          if (cmpMat !== 0) return cmpMat;
          return a.banco.nombre.localeCompare(b.banco.nombre, 'es');
        });

      resolve(resultado);
    };

    tx.onerror = () => {
      reject(tx.error ?? new Error('No se pudieron listar los bancos.'));
    };
  });
}

export async function obtenerPreguntasDeBanco(
  bancoId: number,
): Promise<PreguntaGuardada[]> {
  const db = await openDatabase();

  return new Promise<PreguntaGuardada[]>((resolve, reject) => {
    const tx = db.transaction(STORES.preguntas, 'readonly');
    const idx = tx.objectStore(STORES.preguntas).index('bancoId');
    const req = idx.getAll(bancoId);

    req.onsuccess = () => {
      resolve((req.result as PreguntaGuardada[]) ?? []);
    };
    tx.onerror = () => {
      reject(
        tx.error ?? new Error('No se pudieron cargar las preguntas del banco.'),
      );
    };
  });
}

export async function eliminarBanco(bancoId: number): Promise<void> {
  const db = await openDatabase();

  return new Promise<void>((resolve, reject) => {
    const tx = db.transaction(
      [STORES.bancos, STORES.preguntas, STORES.resultados],
      'readwrite',
    );
    const bancosStore = tx.objectStore(STORES.bancos);
    const preguntasStore = tx.objectStore(STORES.preguntas);
    const resultadosStore = tx.objectStore(STORES.resultados);

    const cursorReq = preguntasStore
      .index('bancoId')
      .openCursor(IDBKeyRange.only(bancoId));

    cursorReq.onsuccess = () => {
      const cursor = cursorReq.result;
      if (cursor) {
        cursor.delete();
        cursor.continue();
        return;
      }
      desvincularResultadosDeBanco(resultadosStore, bancoId);
      bancosStore.delete(bancoId);
    };

    tx.oncomplete = () => resolve();
    tx.onerror = () => {
      reject(tx.error ?? new Error('No se pudo eliminar el banco.'));
    };
    tx.onabort = () => {
      reject(tx.error ?? new Error('Se revirtió la eliminación del banco.'));
    };
  });
}

export interface BancoExportadoJson {
  nombre: string;
  materia: string;
  preguntas: Array<{
    enunciado: string;
    opciones: string[];
    respuestaCorrecta: number[];
    tipo: 'unica' | 'multiple';
    justificacion: string;
    unidad: string;
    tema: string;
    etiquetas?: string[];
    dificultad?: Dificultad;
  }>;
}

/**
 * Exporta un banco al formato JSON de importación sin IDs internos (RF-026, ADR-0004).
 */
export async function exportarBancoAJson(bancoId: number): Promise<{
  nombreArchivo: string;
  contenidoJson: string;
}> {
  const db = await openDatabase();

  return new Promise((resolve, reject) => {
    const tx = db.transaction(
      [STORES.materias, STORES.bancos, STORES.preguntas],
      'readonly',
    );
    const bancoReq = tx.objectStore(STORES.bancos).get(bancoId);
    const preguntasReq = tx
      .objectStore(STORES.preguntas)
      .index('bancoId')
      .getAll(bancoId);

    let materiaNombre = '';

    bancoReq.onsuccess = () => {
      const banco = bancoReq.result as Banco | undefined;
      if (!banco) {
        reject(new Error('No se encontró el banco a exportar.'));
        return;
      }
      const matReq = tx.objectStore(STORES.materias).get(banco.materiaId);
      matReq.onsuccess = () => {
        const mat = matReq.result as Materia | undefined;
        materiaNombre = mat?.nombre ?? '';
      };
    };

    tx.oncomplete = () => {
      const banco = bancoReq.result as Banco | undefined;
      if (!banco) return;
      const preguntas = (preguntasReq.result as PreguntaGuardada[]) ?? [];

      const payload: BancoExportadoJson = {
        nombre: banco.nombre,
        materia: materiaNombre,
        preguntas: preguntas.map((p) => {
          const item: BancoExportadoJson['preguntas'][number] = {
            enunciado: p.enunciado,
            opciones: [...p.opciones],
            respuestaCorrecta: [...p.respuestaCorrecta],
            tipo: p.tipo,
            justificacion: p.justificacion,
            unidad: p.unidad,
            tema: p.tema,
          };
          if (p.etiquetas.length > 0) {
            item.etiquetas = [...p.etiquetas];
          }
          if (p.dificultad) {
            item.dificultad = p.dificultad;
          }
          return item;
        }),
      };

      const slug = banco.nombreNormalizado.replace(/[^a-z0-9]+/g, '-');
      resolve({
        nombreArchivo: `${slug || 'banco'}.json`,
        contenidoJson: JSON.stringify(payload, null, 2),
      });
    };

    tx.onerror = () => {
      reject(tx.error ?? new Error('No se pudo exportar el banco.'));
    };
  });
}

export async function crearPreguntaEnBanco(
  bancoId: number,
  datos: Omit<PreguntaGuardada, 'id' | 'bancoId'>,
): Promise<PreguntaGuardada> {
  const db = await openDatabase();
  const ahora = new Date().toISOString();

  return new Promise<PreguntaGuardada>((resolve, reject) => {
    const tx = db.transaction([STORES.bancos, STORES.preguntas], 'readwrite');
    const bancosStore = tx.objectStore(STORES.bancos);
    const preguntasStore = tx.objectStore(STORES.preguntas);

    let creada: PreguntaGuardada | null = null;

    const bancoReq = bancosStore.get(bancoId);
    bancoReq.onsuccess = () => {
      const banco = bancoReq.result as Banco | undefined;
      if (!banco) {
        reject(new Error('No se encontró el banco.'));
        tx.abort();
        return;
      }

      const nuevaSinId: Omit<PreguntaGuardada, 'id'> = {
        ...datos,
        bancoId,
      };
      const addReq = preguntasStore.add(nuevaSinId);
      addReq.onsuccess = () => {
        creada = { ...nuevaSinId, id: Number(addReq.result) };
        bancosStore.put({
          ...banco,
          totalPreguntas: banco.totalPreguntas + 1,
          actualizadoEn: ahora,
        });
      };
    };

    tx.oncomplete = () => {
      if (creada) resolve(creada);
    };
    tx.onerror = () => {
      reject(tx.error ?? new Error('No se pudo crear la pregunta.'));
    };
  });
}

export async function actualizarPreguntaEnBanco(
  pregunta: PreguntaGuardada,
): Promise<PreguntaGuardada> {
  const db = await openDatabase();
  const ahora = new Date().toISOString();

  return new Promise<PreguntaGuardada>((resolve, reject) => {
    const tx = db.transaction([STORES.bancos, STORES.preguntas], 'readwrite');
    const bancosStore = tx.objectStore(STORES.bancos);
    const preguntasStore = tx.objectStore(STORES.preguntas);

    preguntasStore.put(pregunta);
    const bancoReq = bancosStore.get(pregunta.bancoId);
    bancoReq.onsuccess = () => {
      const banco = bancoReq.result as Banco | undefined;
      if (banco) {
        bancosStore.put({ ...banco, actualizadoEn: ahora });
      }
    };

    tx.oncomplete = () => resolve(pregunta);
    tx.onerror = () => {
      reject(tx.error ?? new Error('No se pudo actualizar la pregunta.'));
    };
  });
}

export async function eliminarPreguntaDeBanco(
  bancoId: number,
  preguntaId: number,
): Promise<void> {
  const db = await openDatabase();
  const ahora = new Date().toISOString();

  return new Promise<void>((resolve, reject) => {
    const tx = db.transaction([STORES.bancos, STORES.preguntas], 'readwrite');
    const bancosStore = tx.objectStore(STORES.bancos);
    const preguntasStore = tx.objectStore(STORES.preguntas);

    let errorMsg: string | null = null;

    const bancoReq = bancosStore.get(bancoId);
    bancoReq.onsuccess = () => {
      const banco = bancoReq.result as Banco | undefined;
      if (!banco) {
        errorMsg = 'No se encontró el banco.';
        tx.abort();
        return;
      }
      if (banco.totalPreguntas <= 1) {
        errorMsg = 'Un banco guardado debe conservar al menos una pregunta.';
        tx.abort();
        return;
      }

      preguntasStore.delete(preguntaId);
      bancosStore.put({
        ...banco,
        totalPreguntas: Math.max(1, banco.totalPreguntas - 1),
        actualizadoEn: ahora,
      });
    };

    tx.oncomplete = () => resolve();
    tx.onabort = () => {
      reject(new Error(errorMsg ?? 'No se pudo eliminar la pregunta.'));
    };
    tx.onerror = () => {
      reject(
        tx.error ??
          new Error(errorMsg ?? 'No se pudo eliminar la pregunta.'),
      );
    };
  });
}
