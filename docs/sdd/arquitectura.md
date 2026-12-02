# Arquitectura del sistema

- **Estado:** borrador
- **Fecha:** 2026-12-02

Diseño modular y flujo de pantallas en el navegador. Prioriza entregar el **hito H1 (cuestionario instantáneo)** de forma autónoma y verificable, dejando **H2 (bancos guardados y gestión)** desacoplado para conectarse sin reescribir el motor del cuestionario.

**Trazabilidad:** `RF-015`, `RF-027` a `RF-047`, `RNF-003`, `RNF-004`, `RNF-007` a `RNF-015`.

## 1. Principios de diseño

1. **Cliente puro sin backend (`RNF-003`, `RNF-004`, `RNF-015`):** Toda la lógica corre en el navegador. No existen llamadas de red ni claves de API en la v1.
2. **Núcleo de dominio puro:** Validación JSON, barajado, selección aleatoria y cálculo de puntaje viven en funciones puras sin dependencias de React ni de IndexedDB.
3. **Separación H1 / H2 por adaptadores:** El motor de sesión recibe una lista de preguntas y un callback/repositorio para registrar el resultado; no sabe si las preguntas vienen de memoria (H1) o de IndexedDB (H2).

## 2. Módulos y responsabilidades

| Capa | Módulo | Hito | Responsabilidad |
|---|---|---|---|
| **Dominio** (`src/domain/`) | `tipos.ts` | H1 / H2 | Contratos de datos (`Pregunta`, `SesionActiva`, `ResultadoSesion`, `ErrorValidacionJson`) |
| **Dominio** (`src/domain/`) | `validadorJson.ts` | H1 / H2 | Verificación de límite `10 MiB`, `JSON.parse`, validación todo-o-nada en modo `'instantaneo'` (H1) o `'banco'` (H2) |
| **Dominio** (`src/domain/`) | `motorCuestionario.ts` | H1 | Barajado Fisher-Yates de preguntas con tope de `50` si aleatorio está activo (`RF-030`), barajado opcional de opciones remapeando `respuestaCorrecta` (`RF-031`), verificación exacta (`RF-037`) y puntaje parcial `max(0, (aciertos - errores) / totalCorrectas)` (`RF-040`) |
| **Persistencia** (`src/storage/`) | `db.ts` | H1 / H2 | Apertura y actualización del esquema IndexedDB `arquiparty-estudio` |
| **Persistencia** (`src/storage/`) | `resultadosRepo.ts` | H1 | Guardar resultado instantáneo (`RF-044`, `RF-045`) y listar historial ordenado por fecha descendente (`RF-047`); en H2 extiende con `detalleBanco` y borrado (`RF-046`, `RF-050`) |
| **Persistencia** (`src/storage/`) | `bancosRepo.ts`, `materiasRepo.ts` | H2 | Gestión de materias (`RF-021`, `RF-022`), guardado/reemplazo atómico (`RF-019`, `RF-023`, `RNF-005`), listado, borrado y exportación (`RF-024` a `RF-026`) |
| **Interfaz** (`src/features/`) | `importacion/` | H1 | Entrada por archivo `.json` o texto pegado (`RF-001`, `RF-002`), reporte de errores (`RF-006`), vista previa (`RF-015`) y acción directa **«Estudiar ahora»** (`RF-027`) |
| **Interfaz** (`src/features/`) | `cuestionario/` | H1 | Ejecución de sesión (`RF-032` a `RF-041`), confirmación de salida sin guardar (`RF-043`) y resumen final con preguntas con puntaje `< 1` (`RF-042`) |
| **Interfaz** (`src/features/`) | `historial/` | H1 / H2 | Listado de resultados (`RF-047`); en H2 suma rendimiento por categoría y evolución (`RF-048`, `RF-049`) |
| **Interfaz** (`src/features/`) | `bancos/` | H2 | Alta/edición/borrado manual de preguntas (`RF-016` a `RF-018`), selector de banco y filtros (`RF-028`, `RF-029`) |

## 3. Flujo entre pantallas (H1 y puntos de extensión H2)

```mermaid
flowchart TD
    Inicio["Inicio (Importar JSON / Ir a Historial)"] --> Importar["Importar por archivo o texto (RF-001, RF-002)"]
    Importar --> Validar["Validación todo o nada (RF-003..RF-014)"]
    Validar -- "Con errores" --> Errores["Informe de errores (RF-006)"]
    Errores --> Importar
    Validar -- "Válido" --> VistaPrevia["Vista previa + toggles aleatorios (RF-015, RF-030, RF-031)"]

    VistaPrevia -- "Estudiar ahora (H1)" --> Sesion["Sesión activa (RF-032..RF-041)"]
    VistaPrevia -. "Guardar como banco (H2)" .-> GuardarBanco["Asignar materia, unidad y tema (RF-019..RF-023)"]

    Sesion -- "Salir y confirmar (RF-043)" --> Inicio
    Sesion -- "Finalizar última pregunta (RF-041)" --> GuardarRes["Guardar resultado en IndexedDB (RF-044, RF-045)"]
    GuardarRes --> Resumen["Resumen de sesión y fallos (RF-042)"]
    Resumen --> Historial["Historial de resultados (RF-047)"]
    Inicio --> Historial
```

## 4. Detalles clave de implementación (H1)

- **Barajado de opciones (`RF-031`):** Al iniciar la sesión, si el usuario activó el orden aleatorio de opciones (desactivado por defecto), `motorCuestionario.ts` permuta las opciones en memoria y recalcula los índices de `respuestaCorrecta` para esa sesión, sin mutar los datos originales.
- **Límite de 50 preguntas (`RF-030`):** Si el orden aleatorio de preguntas está activo y hay más de 50 preguntas, se toma un subconjunto aleatorio de 50 sin repetidos. Si está desactivado, se presentan todas en orden.
- **Abandono de sesión (`RF-043`):** Salir a mitad de sesión pide confirmación explícita; si se confirma, se limpia el estado en memoria y **no** se invoca `resultadosRepo`.
- **Convivencia con código heredado:** Los minijuegos (`BoardGame`, `MazeGame`, `MemoryGame`, `RushGame`) y `src/utils/api.ts` permanecen fuera de la navegación principal de la v1; la clave de API existente debe eliminarse del código fuente (`RNF-015`).

Volver a [sdd/index.md](index.md).
