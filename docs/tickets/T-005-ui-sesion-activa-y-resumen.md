# T-005: Interfaz de sesión activa, corrección y resumen

- **Estado:** borrador
- **Fecha:** 2026-12-02
- **Hito:** H1 (urgente)
- **Prioridad:** Must

## Requisitos cubiertos

- `RF-032`, `RF-033`, `RF-034`, `RF-035`, `RF-036`, `RF-038`, `RF-039`, `RF-041`, `RF-042`, `RF-043`, `RNF-007`, `RNF-008`, `RNF-009`, `RNF-010`, `RNF-011`, `RNF-012`, `RNF-013`

## Referencias

- [arquitectura.md](../sdd/arquitectura.md)

## Alcance técnico

1. Implementar `src/features/cuestionario/` mostrando indicador de progreso (`X de N`), tipo de selección visible («Selecciona una» / «Selecciona todas las correctas») y opciones con letras (`A`, `B`, `C`...).
2. Gestionar selección única/múltiple, botón «Confirmar» deshabilitado sin selección, y bloqueo completo de cambios tras confirmar.
3. Aplicar retroalimentación visual tras confirmar: verde sólido para correcta(s), rojo sólido para selección incorrecta + verde para las correctas, acompañados siempre de ícono/etiqueta textual (`RNF-012`), y mostrar la justificación solo después de confirmar.
4. Permitir avanzar («Siguiente» / «Finalizar»), salir a mitad de sesión previa confirmación descartando el resultado (`RF-043`), y mostrar el resumen final con puntaje total, porcentaje y lista de preguntas con puntaje `< 1` (`RF-042`).

## Criterios de aceptación

- Navegación completa por teclado (selección, confirmación, avance y salida).
- Al salir y confirmar a mitad de sesión, no se registra ningún resultado en IndexedDB.
- Al finalizar, el resumen muestra el puntaje total, porcentaje y únicamente las preguntas con puntaje menor a `1`.
