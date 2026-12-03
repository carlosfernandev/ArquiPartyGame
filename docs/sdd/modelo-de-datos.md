# Modelo de datos (IndexedDB)

- **Estado:** borrador
- **Fecha:** 2026-12-02

Esquema de almacenamiento local en el navegador mediante IndexedDB (`RNF-002`, `RNF-003`) y estructuras en memoria para el cuestionario instantáneo. Diseñado para que **H1 funcione de forma independiente** solo con el store `resultados`, dejando los stores de **H2** listos sin rediseño.

**Trazabilidad:** `RF-009`, `RF-019` a `RF-025`, `RF-027`, `RF-044` a `RF-050`, `RNF-002`, `RNF-005`, `RNF-014`.

## 1. Base de datos y aislamiento

- **Nombre de la base de datos:** `arquiparty-estudio`
- **Versión inicial:** `1`
- **Aislamiento de la v1:** No reutiliza la clave `arquiparty-state` de `localStorage` usada por los minijuegos existentes (fuera de v1).
- **Sin datos fijos (`RNF-014`):** No se precargan materias, unidades, temas ni preguntas en el esquema.

## 2. Resumen de Object Stores

| Store | Hito | Propósito | Clave primaria |
|---|---|---|---|
| `resultados` | **H1** (y extendido en H2) | Historial de sesiones finalizadas | `id` (`autoIncrement: true`) |
| `materias` | **H2** | Catálogo de materias creadas por el estudiante | `id` (`autoIncrement: true`) |
| `bancos` | **H2** | Cabecera de bancos guardados por materia | `id` (`autoIncrement: true`) |
| `preguntas` | **H2** | Preguntas pertenecientes a bancos guardados | `id` (`autoIncrement: true`) |

> **Independencia de H1:** Durante el hito H1, las preguntas importadas viven únicamente en memoria (`PreguntaEnMemoria`) y se descartan al recargar o cerrar la pestaña (`RF-027`). Solo se escribe en `resultados` al finalizar una sesión (`RF-044`, `RF-045`).

## 3. Definición de estructuras

### 3.1 `PreguntaEnMemoria` (H1 — solo en RAM)

| Campo | Tipo | Notas |
|---|---|---|
| `id` | `number` | Asignado secuencialmente al importar (`1..N`), ignorando cualquier `id` del JSON (`RF-009`) |
| `enunciado` | `string` | Texto de la pregunta |
| `opciones` | `string[]` | Lista de opciones en el orden del JSON |
| `respuestaCorrecta` | `number[]` | Índices base 0 de las opciones correctas |
| `tipo` | `'unica' \| 'multiple'` | Deducido o validado (`RF-010`, `RF-011`) |
| `justificacion` | `string` | Mostrada solo tras confirmar (`RF-039`) |

### 3.2 Store `resultados` (H1 + H2)

- **Índices:** `fecha` (no único, para ordenar descendente en `RF-047`), `modo` (no único), `bancoId` (no único).

| Campo | Tipo | Hito | Regla |
|---|---|---|---|
| `id` | `number` | H1 | Autogenerado por IndexedDB |
| `modo` | `'instantaneo' \| 'banco'` | H1 | Distingue origen de la sesión |
| `nombreSesion` | `string` | H1 | En instantáneo: `nombre` del JSON, nombre de archivo o `"Instantáneo — YYYY-MM-DD HH:mm"` (`RF-045`) |
| `fecha` | `string` | H1 | Marca temporal ISO-8601 al finalizar |
| `totalPreguntas` | `number` | H1 | Cantidad de preguntas presentadas en la sesión |
| `puntajeTotal` | `number` | H1 | Suma de puntajes obtenidos (`RF-040`) |
| `porcentaje` | `number` | H1 | `(puntajeTotal / totalPreguntas) * 100` |
| `detalleInstantaneo` | `{ posicion: number; puntaje: number }[]` | H1 | Obligatorio cuando `modo === 'instantaneo'`. **Prohibido** guardar enunciados, opciones o justificaciones (`RF-045`) |
| `bancoId` | `number \| null` | H2 | Referencia al banco; pasa a `null` si el banco se reemplaza o elimina, conservando el historial |
| `materiaNombre` | `string` | H2 | Snapshot del nombre de materia en el momento de la sesión |
| `bancoNombre` | `string` | H2 | Snapshot del nombre del banco |
| `detalleBanco` | `{ preguntaId: number; unidad: string; tema: string; dificultad?: 'facil' \| 'media' \| 'dificil'; puntaje: number }[]` | H2 | Obligatorio cuando `modo === 'banco'` (`RF-046`, `RF-048`) |

### 3.3 Store `materias` (H2)

- **Índices:** `nombreNormalizado` (`unique: true`, resultado de `nombre.trim().toLowerCase()`).

| Campo | Tipo | Notas |
|---|---|---|
| `id` | `number` | Autogenerado |
| `nombre` | `string` | Nombre visible (`RF-021`) |
| `nombreNormalizado` | `string` | Evita duplicados por mayúsculas/espacios |
| `creadaEn` | `string` | Fecha ISO-8601 |

### 3.4 Store `bancos` (H2)

- **Índices:** `materiaId` (no único), `[materiaId, nombreNormalizado]` (`unique: true`, detecta colisiones para reemplazo en `RF-023`).

| Campo | Tipo | Notas |
|---|---|---|
| `id` | `number` | Autogenerado |
| `materiaId` | `number` | Clave foránea lógica hacia `materias.id` |
| `nombre` | `string` | Nombre del banco (`RF-019`) |
| `nombreNormalizado` | `string` | Para unicidad dentro de la materia |
| `totalPreguntas` | `number` | Contador desnormalizado para listado rápido (`RF-024`) |
| `creadoEn` | `string` (opcional) | Fecha ISO-8601 de creación; si falta (bancos previos), se usa `actualizadoEn` |
| `actualizadoEn` | `string` | Fecha ISO-8601 |

### 3.5 Store `preguntas` (H2)

- **Índices:** `bancoId` (no único), `unidad` (no único), `tema` (no único), `dificultad` (no único).

| Campo | Tipo | Notas |
|---|---|---|
| `id` | `number` | Autogenerado por el sistema (`RF-009`) |
| `bancoId` | `number` | Clave foránea lógica hacia `bancos.id` |
| `enunciado` | `string` | Obligatorio |
| `opciones` | `string[]` | Mínimo 2 |
| `respuestaCorrecta` | `number[]` | Índices base 0 |
| `tipo` | `'unica' \| 'multiple'` | Coherente con `respuestaCorrecta` |
| `justificacion` | `string` | Obligatoria |
| `unidad` | `string` | Obligatoria al guardar (`RF-020`) |
| `tema` | `string` | Obligatoria al guardar (`RF-020`) |
| `etiquetas` | `string[]` | Lista vacía `[]` si no se especifican |
| `dificultad` | `'facil' \| 'media' \| 'dificil' \| undefined` | Opcional (`RF-012`) |

## 4. Transacciones e integridad (H2)

- **Guardado o reemplazo atómico (`RNF-005`, `RF-023`):** Toda operación de guardar o reemplazar un banco se ejecuta dentro de una **única transacción `readwrite`** sobre `['materias', 'bancos', 'preguntas']`.
  - Si ya existe un banco con el mismo `[materiaId, nombreNormalizado]` y el usuario confirma el reemplazo, se eliminan las `preguntas` del banco previo, se actualiza/recrea el registro en `bancos` y se insertan las nuevas `preguntas` en la misma transacción.
  - Ante cualquier error, la transacción aborta y el estado previo permanece intacto.
- **Integridad de eliminación (`RF-022`, `RF-025`):**
  - Al eliminar un banco, se borran sus `preguntas` y su fila en `bancos` en una transacción; los `resultados` históricos se conservan.
  - No se permite eliminar una materia si `bancos` tiene al menos un registro con su `materiaId`.
- **No enlace de historial instantáneo (`RF-045`):** En v1, si un usuario importa un JSON, lo estudia en modo instantáneo y luego lo guarda como banco, los resultados previos permanecen como `modo: 'instantaneo'`.

Volver a [sdd/index.md](index.md).
