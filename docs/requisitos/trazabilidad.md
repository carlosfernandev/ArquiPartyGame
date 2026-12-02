# Trazabilidad

- **Estado:** borrador
- **Fecha:** 2026-12-02

Conecta cada necesidad expresada por el usuario con los requisitos que la cubren. Las columnas de tickets y pruebas se completarán en las Partes 5 y siguientes.

| Necesidad | Descripción | Requisitos | ADR previstos | Tickets | Pruebas |
|---|---|---|---|---|---|
| N-01 | Subir preguntas por archivo o pegando JSON | RF-001, RF-002, RF-003, RF-004, RF-005, RF-006, RF-007, RF-008, RF-009, RF-010, RF-011, RF-012, RF-014, RNF-001 | ADR-0004, ADR-0005 | pendiente | pendiente |
| N-02 | Almacenamiento local (base de datos local, no GitHub) | RF-019, RF-023, RF-024, RF-025, RF-026, RNF-002, RNF-003, RNF-005, RNF-004 | ADR-0001, ADR-0002 | pendiente | pendiente |
| N-03 | Gestionar varias materias, unidades y temas sin etiquetas fijas | RF-020, RF-021, RF-022, RNF-014 | ADR-0001 | pendiente | pendiente |
| N-04 | Elegir dificultad o un banco aleatorio | RF-012, RF-029, RF-030, RF-031 | — | pendiente | pendiente |
| N-05 | Cuestionario esencial: pregunta, opciones, verificación, justificación, colores y botón | RF-032, RF-033, RF-034, RF-035, RF-036, RF-037, RF-038, RF-039, RF-041, RF-042, RF-043 | — | pendiente | pendiente |
| N-06 | Cuestionario instantáneo sin gestión | RF-027, RF-013, RF-009 | ADR-0003 | pendiente | pendiente |
| N-07 | Personalizar las preguntas cargadas | RF-015, RF-016, RF-017, RF-018, RF-028 | ADR-0003 | pendiente | pendiente |
| N-08 | Puntaje parcial en selección múltiple | RF-040, RF-037 | — | pendiente | pendiente |
| N-09 | Historial de resultados y rendimiento | RF-044, RF-045, RF-046, RF-047, RF-048, RF-049, RF-050 | ADR-0003 | pendiente | pendiente |
| N-10 | Estilo visual y accesibilidad | RNF-008, RNF-009, RNF-010, RNF-011, RNF-012, RNF-013, RNF-007 | — | pendiente | pendiente |
| N-11 | Compatibilidad y entorno | RNF-006, RNF-015 | — | pendiente | pendiente |

## Fuera de alcance (sin requisito en la v1)

| Necesidad | Decisión |
|---|---|
| Integración con GitHub (commit, push, pull, sincronización) | Descartada por completo. Ver ADR-0002. |
| Validación de respuestas abiertas con IA | Mejora futura. |
| Minijuegos personalizables y desacoplados de una materia | Mejora futura. |
| Roles de docente y estudiante, autenticación | Fuera de la v1. |


Volver a [requirements/index.md](index.md).
