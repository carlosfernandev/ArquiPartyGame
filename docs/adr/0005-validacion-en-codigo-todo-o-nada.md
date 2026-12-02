# ADR-0005: Validación en código sin JSON Schema formal y carga todo o nada

- **Estado:** aprobado
- **Fecha:** 2026-12-02

## Contexto

El sistema debe validar entradas JSON de hasta 10 MiB (`RF-003`), detectar errores de sintaxis con ubicación aproximada (`RF-004`), acumular todos los errores indicando posición de pregunta, campo y motivo en español (`RF-006`), y aplicar reglas distintas según el contexto (`H1` ignora metadatos opcionales; `H2` los valida al guardar, `RF-012`, `RF-013`). Además debe operar 100% offline con bundle ligero (`RNF-001`, `RNF-003`).

## Decisión

**No se utilizará JSON Schema formal ni librerías externas de esquema** (como Ajv). La validación se implementará directamente en código TypeScript (`src/domain/validadorJson.ts`) y seguirá una política estricta de **todo o nada** (`RF-005`): si existe al menos un error, no se carga ninguna pregunta.

## Alternativas descartadas

- **JSON Schema + validador externo (p. ej. Ajv):** incrementa el tamaño del bundle, requiere compilar esquemas o lidiar con restricciones CSP/eval en navegador y dificulta personalizar mensajes en español y la doble modalidad H1/H2.
- **Carga parcial (importar las válidas e ignorar las inválidas):** descartada porque ocultaría errores al estudiante y dejaría cuestionarios incompletos sin garantía de integridad.

## Consecuencias

- **Positivas:** Control total sobre los mensajes de error en español, cero dependencias externas de validación, fácil separación entre modo `'instantaneo'` (H1) y `'banco'` (H2), y ejecución directa con pruebas unitarias puras.
- **Negativas / Tradeoffs:** La evolución del formato requiere mantener sincronizados el código de `validadorJson.ts` y la especificación en `sdd/formato-json.md`.

## Trazabilidad

- **Requisitos:** `RF-003` a `RF-014`, `RNF-001`, `RNF-003`.
- **SDD:** [formato-json.md](../sdd/formato-json.md), [arquitectura.md](../sdd/arquitectura.md).
