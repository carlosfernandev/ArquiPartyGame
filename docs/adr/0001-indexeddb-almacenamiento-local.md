# ADR-0001: IndexedDB como almacenamiento local

- **Estado:** aprobado
- **Fecha:** 2026-12-02

## Contexto

La aplicación funciona completamente en el navegador sin backend ni conexión obligatoria (`RNF-003`, `RNF-004`) y necesita almacenar resultados de sesiones (`H1`) y, posteriormente, materias, bancos y preguntas con consultas e índices (`H2`). El código heredado de los minijuegos usaba `localStorage`, que tiene un límite cercano a 5 MB, API síncrona bloqueante, ausencia de índices y carece de transacciones atómicas.

## Decisión

Utilizar **IndexedDB** (`arquiparty-estudio`) como único mecanismo de almacenamiento local persistente para la v1, en lugar de `localStorage`.

## Alternativas descartadas

- **`localStorage`:** insuficiente en capacidad, sin soporte de índices por materia/unidad/tema/fecha y sin transacciones atómicas (`RNF-005`).
- **Backend remoto / base de datos en la nube:** descartado por los requisitos de funcionamiento sin conexión y sin servicios externos (`RNF-003`, `RNF-004`).

## Consecuencias

- **Positivas:** Permite transacciones `readwrite` atómicas (`RNF-005`), consultas indexadas por fecha, materia, unidad, tema y dificultad, y mayor cuota de almacenamiento.
- **Negativas / Tradeoffs:** API asíncrona más compleja que `localStorage`, encapsulada detrás de repositorios en `src/storage/`. Los datos siguen siendo locales al navegador y se pierden si el usuario limpia los datos del sitio (mitigable en H2 con exportación a JSON, `RF-026`).

## Trazabilidad

- **Requisitos:** `RF-019` a `RF-025`, `RF-044` a `RF-050`, `RNF-002`, `RNF-003`, `RNF-005`, `RNF-014`.
- **SDD:** [modelo-de-datos.md](../sdd/modelo-de-datos.md), [arquitectura.md](../sdd/arquitectura.md).
