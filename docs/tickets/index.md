# Tickets

- **Estado:** borrador
- **Fecha:** 2026-12-02

Backlog derivado de los requisitos (`RF-001` a `RF-050` y `RNF-001` a `RNF-015`), priorizando el hito urgente **H1 (Cuestionario instantáneo)**.

## H1 — Cuestionario instantáneo (urgente)

| Ticket | Resumen | Requisitos | Estado |
|---|---|---|---|
| [T-001-saneamiento-y-base-indexeddb.md](T-001-saneamiento-y-base-indexeddb.md) | Retirar clave heredada, aislar minijuegos e inicializar IndexedDB v1 | `RNF-002`..`004`, `RNF-006`, `RNF-014`, `RNF-015` | borrador |
| [T-002-validador-json-importacion.md](T-002-validador-json-importacion.md) | Validador JSON todo o nada en modo instantáneo (hasta 10 MiB) | `RF-003`..`011`, `RF-013`, `RF-014`, `RNF-001` | borrador |
| [T-003-pantalla-importacion-y-vista-previa.md](T-003-pantalla-importacion-y-vista-previa.md) | Importar por archivo/texto, errores, vista previa y «Estudiar ahora» | `RF-001`, `RF-002`, `RF-015`, `RF-027`, `RNF-007`, `RNF-013` | borrador |
| [T-004-motor-cuestionario-y-puntaje.md](T-004-motor-cuestionario-y-puntaje.md) | Orden aleatorio (tope 50), barajado de opciones y puntaje parcial | `RF-030`, `RF-031`, `RF-037`, `RF-040` | borrador |
| [T-005-ui-sesion-activa-y-resumen.md](T-005-ui-sesion-activa-y-resumen.md) | Sesión activa, colores/íconos, justificación, salir y resumen | `RF-032`..`036`, `RF-038`, `RF-039`, `RF-041`..`043`, `RNF-007`..`013` | borrador |
| [T-006-historial-resultados-instantaneo.md](T-006-historial-resultados-instantaneo.md) | Guardar resultado instantáneo sin contenido y listar historial | `RF-044`, `RF-045`, `RF-047`, `RNF-002` | borrador |

## H2 — Bancos guardados y gestión

| Ticket | Resumen | Requisitos | Estado |
|---|---|---|---|
| [T-007-gestion-materias-y-validacion-h2.md](T-007-gestion-materias-y-validacion-h2.md) | CRUD de materias y validación de metadatos H2 al guardar | `RF-012`, `RF-021`, `RF-022`, `RNF-014` | borrador |
| [T-008-guardar-reemplazar-y-listar-bancos.md](T-008-guardar-reemplazar-y-listar-bancos.md) | Guardado/reemplazo atómico, listado jerárquico y exportación | `RF-019`, `RF-020`, `RF-023`..`026`, `RNF-005` | borrador |
| [T-009-edicion-preguntas-cargadas.md](T-009-edicion-preguntas-cargadas.md) | Edición, creación y borrado manual de preguntas | `RF-016`, `RF-017`, `RF-018` | borrador |
| [T-010-cuestionario-desde-banco-y-filtros.md](T-010-cuestionario-desde-banco-y-filtros.md) | Iniciar sesión desde banco guardado con filtros | `RF-028`, `RF-029` | borrador |
| [T-011-analitica-y-gestion-historial-h2.md](T-011-analitica-y-gestion-historial-h2.md) | Detalle por tema/dificultad, evolución y borrado de historial | `RF-046`, `RF-048`, `RF-049`, `RF-050` | borrador |

Volver a [docs/index.md](../index.md).
