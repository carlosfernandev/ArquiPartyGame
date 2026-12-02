# T-009: Edición, creación y eliminación manual de preguntas

- **Estado:** borrador
- **Fecha:** 2026-12-02
- **Hito:** H2
- **Prioridad:** Must

## Requisitos cubiertos

- `RF-016`, `RF-017`, `RF-018`

## Referencias

- [arquitectura.md](../sdd/arquitectura.md), [formato-json.md](../sdd/formato-json.md)

## Alcance técnico

1. Agregar en `src/features/bancos/` (y sobre la lista cargada en vista previa H2) formularios para editar `enunciado`, `opciones`, `respuestaCorrecta`, `justificacion`, `unidad`, `tema`, `etiquetas` y `dificultad` de una pregunta (`RF-016`).
2. Permitir crear una pregunta manual con asignación automática de ID (`RF-017`) y eliminar preguntas existentes (`RF-018`).
3. Reutilizar las mismas reglas de validación de `validadorJson.ts` en cada cambio antes de aceptar el guardado.

## Criterios de aceptación

- Editar una pregunta con datos válidos actualiza la lista y el cuestionario; dejar `enunciado` vacío bloquea el guardado.
- Crear y eliminar preguntas refleja los cambios inmediatamente en el listado y en la persistencia del banco.
