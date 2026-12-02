# T-004: Motor de sesión, aleatoriedad y puntaje parcial

- **Estado:** borrador
- **Fecha:** 2026-12-02
- **Hito:** H1 (urgente)
- **Prioridad:** Must

## Requisitos cubiertos

- `RF-030`, `RF-031`, `RF-037`, `RF-040`

## Referencias

- [arquitectura.md](../sdd/arquitectura.md)

## Alcance técnico

1. Implementar `src/domain/motorCuestionario.ts` como módulo puro.
2. Si el orden aleatorio de preguntas está activo, seleccionar hasta `50` preguntas distintas mediante barajado Fisher-Yates; si está desactivado, mantener todas en orden.
3. Si el orden aleatorio de opciones está activo (por defecto `false`), permutar las opciones de cada pregunta en memoria y remapear `respuestaCorrecta`.
4. Evaluar respuesta: en única, `1` si coincide y `0` si no; en múltiple, `correcta` solo si el conjunto seleccionado es exacto, y puntaje parcial `max(0, (aciertos - errores) / totalCorrectas)`.

## Criterios de aceptación

- Pruebas unitarias para: banco de 80 preguntas con aleatorio (devuelve 50 distintas), banco de 30 (devuelve 30), barajado de opciones preservando las respuestas correctas remapeadas y casos de puntaje parcial (`A` de `A,C` = `0.5`; `A,C` = `1`; `A,B` = `0`; `B` = `0`).
