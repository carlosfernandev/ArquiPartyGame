# T-002: Motor de validación JSON todo o nada

- **Estado:** borrador
- **Fecha:** 2026-12-02
- **Hito:** H1 (urgente)
- **Prioridad:** Must

## Requisitos cubiertos

- `RF-003`, `RF-004`, `RF-005`, `RF-006`, `RF-007`, `RF-008`, `RF-009`, `RF-010`, `RF-011`, `RF-013`, `RF-014`, `RNF-001`

## Referencias

- `ADR-0004`, `ADR-0005`
- [formato-json.md](../sdd/formato-json.md)

## Alcance técnico

1. Implementar `src/domain/tipos.ts` y `src/domain/validadorJson.ts` con modo `'instantaneo'` (H1).
2. Validar tamaño máximo de `10 MiB` (`10_485_760` bytes) antes de ejecutar `JSON.parse` y capturar `SyntaxError` con ubicación aproximada.
3. Aceptar raíz como arreglo de preguntas o como objeto `{ nombre?, materia?, preguntas }`.
4. Validar campos obligatorios (`enunciado`, `opciones >= 2`, `respuestaCorrecta` sin repetidos y en rango, `justificacion`), deducir `tipo` (`unica`/`multiple`) o verificar coherencia si se incluye, asignar IDs numéricos propios ignorando `id` externo, e ignorar campos desconocidos y metadatos H2 (`unidad`, `tema`, `etiquetas`, `dificultad`).
5. Acumular todos los errores (`ErrorValidacionJson[]`) y aplicar rechazo todo o nada.

## Criterios de aceptación

- Pruebas unitarias cubriendo: archivo > 10 MiB, sintaxis inválida, 100 válidas + 1 inválida (0 cargadas), errores múltiples acumulados, raíz arreglo vs objeto, IDs externos repetidos, `tipo` contradictorio y presencia de metadatos H2 ignorados sin error.
- Validación de una entrada de 10 MiB en menos de 5 segundos.
