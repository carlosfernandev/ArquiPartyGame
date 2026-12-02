# T-003: Pantalla de importación y vista previa instantánea

- **Estado:** borrador
- **Fecha:** 2026-12-02
- **Hito:** H1 (urgente)
- **Prioridad:** Must

## Requisitos cubiertos

- `RF-001`, `RF-002`, `RF-015`, `RF-027`, `RNF-007`, `RNF-013`

## Referencias

- `ADR-0003`
- [arquitectura.md](../sdd/arquitectura.md), [formato-json.md](../sdd/formato-json.md)

## Alcance técnico

1. Crear la pantalla `src/features/importacion/` con dos métodos equivalentes de entrada: selector de archivo `.json` y área de texto para pegar JSON.
2. Mostrar el informe completo de errores cuando `validadorJson.ts` devuelva fallos (posición de pregunta, campo y motivo).
3. Mostrar la vista previa de preguntas cargadas (enunciado, tipo deducido, cantidad de opciones) con controles opcionales para activar orden aleatorio de preguntas y de opciones (desactivado por defecto).
4. Incluir botón directo **«Estudiar ahora»** que inicie la sesión instantánea sin exigir materia, unidad, tema, etiquetas, dificultad ni personalización previa.

## Criterios de aceptación

- Importar por archivo o por texto pegado con el mismo JSON produce la misma vista previa.
- Con errores de validación, se listan todos los fallos y no habilita «Estudiar ahora».
- Con JSON válido, pulsar «Estudiar ahora» abre de inmediato la primera pregunta; al recargar la página, las preguntas en memoria desaparecen.
- Flujo completo operable con teclado y textos en español.
