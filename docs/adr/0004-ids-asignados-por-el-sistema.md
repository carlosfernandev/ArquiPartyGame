# ADR-0004: IDs de preguntas asignados por el sistema

- **Estado:** aprobado
- **Fecha:** 2026-12-02

## Contexto

Los archivos JSON pueden provenir de distintas fuentes, contener identificadores duplicados, no numéricos o directamente omitir el campo `id`. Confiar en los IDs externos causaría colisiones al importar o al guardar bancos en IndexedDB.

## Decisión

**Todo identificador de pregunta es asignado automáticamente por el sistema** (`RF-009`). Cualquier campo `id` presente en el JSON de entrada se ignora sin generar error. En modo instantáneo (`H1`) se asignan IDs secuenciales en memoria (`1..N`); en bancos guardados (`H2`) los genera IndexedDB mediante `autoIncrement`. Al exportar un banco (`RF-026`), los IDs internos no se incluyen.

## Alternativas descartadas

- **Exigir `id` único en el JSON:** añade fricción al usuario que redacta o genera JSON mínimos y provoca rechazos innecesarios por colisiones entre archivos.

## Consecuencias

- **Positivas:** Elimina colisiones de claves en IndexedDB, simplifica la creación de JSON de entrada y mantiene los IDs desacoplados del archivo origen.
- **Negativas / Tradeoffs:** Al reemplazar un banco (`RF-023`), las nuevas preguntas reciben nuevos IDs internos, por lo que los reportes históricos previos no deben asumir permanencia del `preguntaId` tras un reemplazo.

## Trazabilidad

- **Requisitos:** `RF-009`, `RF-023`, `RF-026`, `RF-046`.
- **SDD:** [formato-json.md](../sdd/formato-json.md), [modelo-de-datos.md](../sdd/modelo-de-datos.md).
