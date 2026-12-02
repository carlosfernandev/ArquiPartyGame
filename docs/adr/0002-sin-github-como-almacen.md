# ADR-0002: GitHub no será almacén ni fuente de verdad

- **Estado:** aprobado
- **Fecha:** 2026-12-02

## Contexto

Se evaluó la posibilidad de usar un repositorio de GitHub (mediante commits, push/pull o lectura directa de archivos) para guardar bancos de preguntas y sincronizar el progreso del estudiante.

## Decisión

**GitHub queda descartado por completo** como almacén de datos o fuente de verdad de contenido académico en la v1. La única fuente de verdad de los datos del usuario es IndexedDB en el navegador (`ADR-0001`), y el código fuente no contendrá contenido académico fijo (`RNF-014`).

## Alternativas descartadas

- **Sincronización con GitHub (API / OAuth / commits):** exige conexión, credenciales o tokens (lo cual choca con `RNF-003`, `RNF-004`, `RNF-015`) y añade fricción de configuración contraria al principio de inmediatez.

## Consecuencias

- **Positivas:** Cero dependencias de red o autenticación; privacidad total del contenido importado y de los resultados; arquitectura simple 100% offline.
- **Negativas / Tradeoffs:** No hay sincronización automática entre dispositivos en la v1. El respaldo manual queda sujeto a exportación/importación de archivos JSON (`RF-026` en H2).

## Trazabilidad

- **Requisitos:** `RNF-002`, `RNF-003`, `RNF-004`, `RNF-014`, `RNF-015`, `RF-026`.
- **Producto:** [vision-y-alcance.md](../producto/vision-y-alcance.md).
