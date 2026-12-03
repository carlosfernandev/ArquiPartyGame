export const DB_NAME = 'arquiparty-estudio';
export const DB_VERSION = 1;

export const STORES = {
  resultados: 'resultados',
  materias: 'materias',
  bancos: 'bancos',
  preguntas: 'preguntas',
} as const;

let dbPromise: Promise<IDBDatabase> | null = null;

/**
 * Abre e inicializa la base IndexedDB `arquiparty-estudio` (versión 1).
 * Reutiliza la conexión en memoria y la restablece si se cierra inesperadamente.
 */
export function openDatabase(): Promise<IDBDatabase> {
  if (dbPromise) {
    return dbPromise;
  }

  dbPromise = new Promise<IDBDatabase>((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB no está disponible en este navegador.'));
      return;
    }

    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = () => {
      const db = request.result;

      if (!db.objectStoreNames.contains(STORES.resultados)) {
        const resultados = db.createObjectStore(STORES.resultados, {
          keyPath: 'id',
          autoIncrement: true,
        });
        resultados.createIndex('fecha', 'fecha', { unique: false });
        resultados.createIndex('modo', 'modo', { unique: false });
        resultados.createIndex('bancoId', 'bancoId', { unique: false });
      }

      if (!db.objectStoreNames.contains(STORES.materias)) {
        const materias = db.createObjectStore(STORES.materias, {
          keyPath: 'id',
          autoIncrement: true,
        });
        materias.createIndex('nombreNormalizado', 'nombreNormalizado', {
          unique: true,
        });
      }

      if (!db.objectStoreNames.contains(STORES.bancos)) {
        const bancos = db.createObjectStore(STORES.bancos, {
          keyPath: 'id',
          autoIncrement: true,
        });
        bancos.createIndex('materiaId', 'materiaId', { unique: false });
        bancos.createIndex(
          'materia_nombre',
          ['materiaId', 'nombreNormalizado'],
          { unique: true },
        );
      }

      if (!db.objectStoreNames.contains(STORES.preguntas)) {
        const preguntas = db.createObjectStore(STORES.preguntas, {
          keyPath: 'id',
          autoIncrement: true,
        });
        preguntas.createIndex('bancoId', 'bancoId', { unique: false });
        preguntas.createIndex('unidad', 'unidad', { unique: false });
        preguntas.createIndex('tema', 'tema', { unique: false });
        preguntas.createIndex('dificultad', 'dificultad', { unique: false });
      }
    };

    request.onsuccess = () => {
      const db = request.result;
      db.onversionchange = () => {
        db.close();
        dbPromise = null;
      };
      resolve(db);
    };

    request.onerror = () => {
      dbPromise = null;
      reject(
        request.error ?? new Error('No se pudo abrir la base de datos local.'),
      );
    };
  });

  return dbPromise;
}
