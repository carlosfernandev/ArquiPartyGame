# T-010: Iniciar cuestionario desde banco guardado con filtros

- **Estado:** borrador
- **Fecha:** 2026-12-02
- **Hito:** H2
- **Prioridad:** Must

## Requisitos cubiertos

- `RF-028`, `RF-029`

## Referencias

- `ADR-0003`
- [arquitectura.md](../sdd/arquitectura.md)

## Alcance técnico

1. Conectar `src/features/bancos/` con `motorCuestionario.ts` para iniciar una sesión leyendo las preguntas de un banco guardado en IndexedDB (`RF-028`).
2. Añadir filtros opcionales previos al inicio de la sesión por `unidad`, `tema`, `dificultad` y `etiquetas` (`RF-029`), mostrando la cantidad resultante de preguntas antes de comenzar y evitando iniciar si el filtro deja 0 preguntas.

## Criterios de aceptación

- Seleccionar un banco guardado e iniciar presenta sus preguntas en la sesión activa.
- Filtrar por dificultad `"media"` presenta únicamente preguntas con esa dificultad; si la combinación devuelve 0 preguntas, se informa y se impide iniciar sesión vacía.
