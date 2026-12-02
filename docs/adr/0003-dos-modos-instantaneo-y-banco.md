# ADR-0003: Dos modos de uso (cuestionario instantáneo y banco guardado)

- **Estado:** aprobado
- **Fecha:** 2026-12-02

## Contexto

El estudiante necesita poder pegar o subir un JSON mínimo (solo enunciado, opciones, respuesta correcta y justificación) y empezar a estudiar de inmediato sin perder tiempo organizando materias o temas (`RF-027`). Al mismo tiempo, para preparación a largo plazo, necesita guardar bancos organizados por materia, unidad y tema y medir su rendimiento por categoría (`H2`).

## Decisión

El sistema tendrá **dos modos explícitos e independientes** que comparten el mismo formato de entrada JSON:

1. **Cuestionario instantáneo (`H1`):** mantiene las preguntas solo en memoria durante la sesión, ignora metadatos de organización (`unidad`, `tema`, `etiquetas`, `dificultad`) y persiste únicamente el resultado resumido sin contenido de preguntas (`RF-045`).
2. **Banco guardado (`H2`):** persiste materias, bancos y preguntas en IndexedDB, exige materia/unidad/tema al guardar (`RF-020`) y registra resultados con detalle por pregunta para analítica (`RF-046`, `RF-048`).

En la v1, el historial de una sesión instantánea **no se enlaza** posteriormente si el usuario decide guardar ese JSON como banco (`RF-045`).

## Alternativas descartadas

- **Modo único que siempre guarda en base de datos:** obligaría a pedir o inventar materia/unidad/tema antes de estudiar, rompiendo la inmediatez (`RF-027`).
- **Modo únicamente efímero sin guardado:** impediría reutilizar bancos y seguir la evolución por tema (`H2`).

## Consecuencias

- **Positivas:** Permite construir y entregar H1 de forma autónoma y urgente, sin bloquearlo con pantallas de gestión de H2.
- **Negativas / Tradeoffs:** El historial distingue dos formatos de detalle (`detalleInstantaneo` vs `detalleBanco`), y las sesiones instantáneas no alimentan el desglose por tema/dificultad en H2.

## Trazabilidad

- **Requisitos:** `RF-013`, `RF-019`, `RF-020`, `RF-027`, `RF-028`, `RF-044`, `RF-045`, `RF-046`, `RF-048`.
- **SDD:** [modelo-de-datos.md](../sdd/modelo-de-datos.md), [arquitectura.md](../sdd/arquitectura.md).
