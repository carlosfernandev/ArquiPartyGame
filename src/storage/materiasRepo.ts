import type { Materia } from '../domain/tipos.ts';
import { openDatabase, STORES } from './db.ts';

export function normalizarNombre(nombre: string): string {
  return nombre.trim().toLowerCase();
}

export async function listarMaterias(): Promise<Materia[]> {
  const db = await openDatabase();

  return new Promise<Materia[]>((resolve, reject) => {
    const tx = db.transaction(STORES.materias, 'readonly');
    const store = tx.objectStore(STORES.materias);
    const req = store.getAll();

    req.onsuccess = () => {
      const items = (req.result as Materia[]) ?? [];
      items.sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'));
      resolve(items);
    };

    tx.onerror = () => {
      reject(tx.error ?? new Error('No se pudieron listar las materias.'));
    };
  });
}

export async function crearMateria(nombre: string): Promise<Materia> {
  const limpio = nombre.trim();
  if (!limpio) {
    throw new Error('El nombre de la materia no puede estar vacío.');
  }

  const normalizado = normalizarNombre(limpio);
  const db = await openDatabase();

  return new Promise<Materia>((resolve, reject) => {
    const tx = db.transaction(STORES.materias, 'readwrite');
    const store = tx.objectStore(STORES.materias);
    const idx = store.index('nombreNormalizado');
    const checkReq = idx.get(normalizado);

    checkReq.onsuccess = () => {
      if (checkReq.result) {
        reject(new Error(`Ya existe una materia llamada "${limpio}".`));
        return;
      }

      const nueva: Omit<Materia, 'id'> = {
        nombre: limpio,
        nombreNormalizado: normalizado,
        creadaEn: new Date().toISOString(),
      };

      const addReq = store.add(nueva);
      addReq.onsuccess = () => {
        resolve({ ...nueva, id: Number(addReq.result) });
      };
    };

    tx.onerror = () => {
      reject(tx.error ?? new Error('No se pudo crear la materia.'));
    };
  });
}

export async function renombrarMateria(
  id: number,
  nuevoNombre: string,
): Promise<Materia> {
  const limpio = nuevoNombre.trim();
  if (!limpio) {
    throw new Error('El nombre de la materia no puede estar vacío.');
  }

  const normalizado = normalizarNombre(limpio);
  const db = await openDatabase();

  return new Promise<Materia>((resolve, reject) => {
    const tx = db.transaction(STORES.materias, 'readwrite');
    const store = tx.objectStore(STORES.materias);
    const idx = store.index('nombreNormalizado');

    const getReq = store.get(id);
    getReq.onsuccess = () => {
      const actual = getReq.result as Materia | undefined;
      if (!actual) {
        reject(new Error('No se encontró la materia indicada.'));
        return;
      }

      const dupReq = idx.get(normalizado);
      dupReq.onsuccess = () => {
        const existente = dupReq.result as Materia | undefined;
        if (existente && existente.id !== id) {
          reject(new Error(`Ya existe otra materia llamada "${limpio}".`));
          return;
        }

        const actualizada: Materia = {
          ...actual,
          nombre: limpio,
          nombreNormalizado: normalizado,
        };
        const putReq = store.put(actualizada);
        putReq.onsuccess = () => resolve(actualizada);
      };
    };

    tx.onerror = () => {
      reject(tx.error ?? new Error('No se pudo renombrar la materia.'));
    };
  });
}

/**
 * Elimina una materia únicamente si no tiene bancos asociados (RF-022).
 */
export async function eliminarMateria(id: number): Promise<void> {
  const db = await openDatabase();

  return new Promise<void>((resolve, reject) => {
    const tx = db.transaction([STORES.materias, STORES.bancos], 'readwrite');
    const materiasStore = tx.objectStore(STORES.materias);
    const bancosStore = tx.objectStore(STORES.bancos);
    const bancosPorMateria = bancosStore.index('materiaId');

    const countReq = bancosPorMateria.count(id);
    countReq.onsuccess = () => {
      if (countReq.result > 0) {
        reject(
          new Error(
            'No se puede eliminar la materia porque tiene bancos asociados.',
          ),
        );
        return;
      }

      const delReq = materiasStore.delete(id);
      delReq.onsuccess = () => resolve();
    };

    tx.onerror = () => {
      reject(tx.error ?? new Error('No se pudo eliminar la materia.'));
    };
  });
}
