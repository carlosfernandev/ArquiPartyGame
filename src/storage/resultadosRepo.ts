import type {
  NuevoResultadoSesion,
  ResultadoSesion,
} from '../domain/tipos.ts';
import { openDatabase, STORES } from './db.ts';

/**
 * Guarda el resultado de una sesión finalizada en IndexedDB (RF-044).
 * - Instantáneo: solo posiciones y puntajes, sin contenido (RF-045).
 * - Banco: referencia al banco y detalle por pregunta (RF-046).
 */
export async function guardarResultadoSesion(
  resultado: NuevoResultadoSesion,
): Promise<number> {
  const db = await openDatabase();

  return new Promise<number>((resolve, reject) => {
    const tx = db.transaction(STORES.resultados, 'readwrite');
    const store = tx.objectStore(STORES.resultados);

    const base = {
      nombreSesion: resultado.nombreSesion,
      fecha: resultado.fecha,
      totalPreguntas: resultado.totalPreguntas,
      puntajeTotal: resultado.puntajeTotal,
      porcentaje: resultado.porcentaje,
    };

    const payload: NuevoResultadoSesion =
      resultado.modo === 'instantaneo'
        ? {
            ...base,
            modo: 'instantaneo',
            detalleInstantaneo: resultado.detalleInstantaneo.map((detalle) => ({
              posicion: detalle.posicion,
              puntaje: detalle.puntaje,
            })),
          }
        : {
            ...base,
            modo: 'banco',
            bancoId: resultado.bancoId,
            materiaNombre: resultado.materiaNombre,
            bancoNombre: resultado.bancoNombre,
            detalleBanco: resultado.detalleBanco.map((detalle) => {
              const item: (typeof resultado.detalleBanco)[number] = {
                preguntaId: detalle.preguntaId,
                unidad: detalle.unidad,
                tema: detalle.tema,
                puntaje: detalle.puntaje,
              };
              if (detalle.dificultad) {
                item.dificultad = detalle.dificultad;
              }
              return item;
            }),
          };

    const req = store.add(payload);

    req.onsuccess = () => {
      resolve(Number(req.result));
    };
    tx.onerror = () => {
      reject(tx.error ?? new Error('No se pudo guardar el resultado.'));
    };
    tx.onabort = () => {
      reject(tx.error ?? new Error('Se revirtió el guardado del resultado.'));
    };
  });
}

/**
 * Lista los resultados guardados ordenados del más reciente al más antiguo (RF-047).
 */
export async function listarResultados(): Promise<ResultadoSesion[]> {
  const db = await openDatabase();

  return new Promise<ResultadoSesion[]>((resolve, reject) => {
    const tx = db.transaction(STORES.resultados, 'readonly');
    const store = tx.objectStore(STORES.resultados);
    const req = store.getAll();

    req.onsuccess = () => {
      const items = (req.result as ResultadoSesion[]) ?? [];
      items.sort(
        (a, b) => new Date(b.fecha).getTime() - new Date(a.fecha).getTime(),
      );
      resolve(items);
    };

    tx.onerror = () => {
      reject(tx.error ?? new Error('No se pudo leer el historial.'));
    };
  });
}

/**
 * Vacía por completo el store `resultados` (RF-050).
 */
export async function eliminarHistorial(): Promise<void> {
  const db = await openDatabase();

  return new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORES.resultados, 'readwrite');
    tx.objectStore(STORES.resultados).clear();

    tx.oncomplete = () => resolve();
    tx.onerror = () => {
      reject(tx.error ?? new Error('No se pudo borrar el historial.'));
    };
    tx.onabort = () => {
      reject(tx.error ?? new Error('Se revirtió el borrado del historial.'));
    };
  });
}
