# T-007: Gestión de materias y validación de metadatos H2

- **Estado:** borrador
- **Fecha:** 2026-12-02
- **Hito:** H2
- **Prioridad:** Must

## Requisitos cubiertos

- `RF-012`, `RF-021`, `RF-022`, `RNF-014`

## Referencias

- `ADR-0001`
- [modelo-de-datos.md](../sdd/modelo-de-datos.md), [formato-json.md](../sdd/formato-json.md)

## Alcance técnico

1. Implementar `src/storage/materiasRepo.ts` para crear, renombrar y listar materias en el store `materias` de IndexedDB, validando unicidad mediante `nombreNormalizado`.
2. Permitir eliminar una materia únicamente cuando no tenga registros asociados en `bancos`; en caso contrario rechazar con un mensaje claro.
3. Activar el modo `'banco'` en `validadorJson.ts` para validar `unidad`, `tema`, `etiquetas` y `dificultad` (`'facil' | 'media' | 'dificil'`) cuando estén presentes.

## Criterios de aceptación

- Crear, renombrar y listar materias dinámicamente sin ninguna materia fija en el código.
- Intentar eliminar una materia con bancos asociados falla con aviso; eliminar una materia vacía la borra de IndexedDB.
- Dificultad `"extrema"` al guardar banco produce error de validación; `"media"` se acepta.
