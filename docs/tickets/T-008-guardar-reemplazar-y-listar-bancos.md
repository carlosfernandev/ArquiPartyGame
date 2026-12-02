# T-008: Guardado atómico, reemplazo, listado y exportación de bancos

- **Estado:** borrador
- **Fecha:** 2026-12-02
- **Hito:** H2
- **Prioridad:** Must

## Requisitos cubiertos

- `RF-019`, `RF-020`, `RF-023`, `RF-024`, `RF-025`, `RF-026`, `RNF-005`

## Referencias

- `ADR-0001`, `ADR-0003`, `ADR-0004`
- [modelo-de-datos.md](../sdd/modelo-de-datos.md), [formato-json.md](../sdd/formato-json.md)

## Alcance técnico

1. Implementar `src/storage/bancosRepo.ts` ejecutando guardado y reemplazo de bancos en una única transacción `readwrite` sobre `['materias', 'bancos', 'preguntas']` (`RNF-005`).
2. Exigir nombre del banco, materia, unidad y tema al guardar, precargando sugerencias del JSON (`RF-008`) y permitiendo asignar un valor común a las preguntas que no lo traigan (`RF-020`).
3. Detectar colisión `[materiaId, nombreNormalizado]` y pedir confirmación antes de reemplazar por completo el banco previo (`RF-023`).
4. Implementar listado jerárquico por materia, unidad y tema (`RF-024`), eliminación con confirmación (`RF-025`) y exportación a archivo JSON compatible sin IDs internos (`RF-026`).

## Criterios de aceptación

- Un fallo simulado durante la escritura de preguntas revierte toda la transacción sin dejar datos parciales ni alterar el banco previo.
- Reemplazar un banco con el mismo nombre y materia solicita confirmación; cancelar mantiene el banco anterior intacto.
- Exportar un banco y reimportarlo produce el mismo conjunto de preguntas sin IDs internos.
