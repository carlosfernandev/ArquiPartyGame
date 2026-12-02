# T-006: Registro y listado de resultados instantáneos

- **Estado:** borrador
- **Fecha:** 2026-12-02
- **Hito:** H1 (urgente)
- **Prioridad:** Must

## Requisitos cubiertos

- `RF-044`, `RF-045`, `RF-047`, `RNF-002`

## Referencias

- `ADR-0001`, `ADR-0003`
- [modelo-de-datos.md](../sdd/modelo-de-datos.md), [arquitectura.md](../sdd/arquitectura.md)

## Alcance técnico

1. Implementar `src/storage/resultadosRepo.ts` para guardar resultados en el store `resultados` de IndexedDB al finalizar una sesión y listarlos ordenados por `fecha` descendente.
2. En sesiones `modo: 'instantaneo'`, persistir únicamente `fecha`, `nombreSesion`, `totalPreguntas`, `puntajeTotal`, `porcentaje` y `detalleInstantaneo` (`{ posicion, puntaje }[]`), garantizando que no se guarden enunciados, opciones ni justificaciones.
3. Crear la pantalla inicial de `src/features/historial/` mostrando la lista cronológica inversa de sesiones realizadas.

## Criterios de aceptación

- Al finalizar una sesión instantánea y recargar el navegador, el resultado sigue visible en el historial ordenado del más reciente al más antiguo.
- Inspeccionando el registro en IndexedDB (`resultados`), no existe ningún texto de enunciados, opciones ni justificaciones en sesiones instantáneas.
