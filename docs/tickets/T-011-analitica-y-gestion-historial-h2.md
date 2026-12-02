# T-011: Detalle de resultados de banco, rendimiento y borrado de historial

- **Estado:** borrador
- **Fecha:** 2026-12-02
- **Hito:** H2
- **Prioridad:** Must

## Requisitos cubiertos

- `RF-046`, `RF-048`, `RF-049`, `RF-050`

## Referencias

- `ADR-0003`
- [modelo-de-datos.md](../sdd/modelo-de-datos.md), [arquitectura.md](../sdd/arquitectura.md)

## Alcance técnico

1. Extender `resultadosRepo.ts` para guardar `bancoId`, `materiaNombre`, `bancoNombre` y `detalleBanco` (`preguntaId`, `unidad`, `tema`, `dificultad`, `puntaje`) al finalizar sesiones de banco (`RF-046`).
2. Agregar en `src/features/historial/` el cálculo de rendimiento promedio agrupado por materia, unidad, tema y dificultad (`RF-048`), la vista de evolución cronológica de puntajes incluyendo sesiones instantáneas (`RF-049`), y la acción de borrar historial previa confirmación (`RF-050`).

## Criterios de aceptación

- Tras sesiones en distintos temas y dificultades, la vista de rendimiento muestra el promedio correcto por cada categoría.
- La vista de evolución ordena cronológicamente sesiones de banco e instantáneas.
- Borrar historial solicita confirmación y vacía el store `resultados`.
