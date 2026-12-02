# T-001: Saneamiento de código heredado y base IndexedDB

- **Estado:** borrador
- **Fecha:** 2026-12-02
- **Hito:** H1 (urgente)
- **Prioridad:** Must

## Requisitos cubiertos

- `RNF-002`, `RNF-003`, `RNF-004`, `RNF-006`, `RNF-014`, `RNF-015`

## Referencias

- `ADR-0001`, `ADR-0002`
- [modelo-de-datos.md](../sdd/modelo-de-datos.md), [arquitectura.md](../sdd/arquitectura.md)

## Alcance técnico

1. Eliminar la clave de API de Gemini en texto plano de `src/utils/api.ts` y desconectar los minijuegos acoplados a Arquitectura de Computadoras de la navegación principal de la v1.
2. Implementar `src/storage/db.ts` para abrir/inicializar la base IndexedDB `arquiparty-estudio` (versión `1`) con los stores `resultados`, `materias`, `bancos` y `preguntas` y sus índices.
3. Verificar que la aplicación arranca sin conexión y sin realizar peticiones a servicios externos ni contener etiquetas académicas fijas en la lógica v1.

## Criterios de aceptación

- Búsqueda de claves de API en el repositorio: 0 coincidencias.
- Búsqueda de términos de dominio fijos (`"CPU"`, `"Pipeline"`) en el código v1: 0 coincidencias.
- Al cargar la aplicación sin red, IndexedDB inicializa `arquiparty-estudio` v1 sin errores en Chrome, Edge, Firefox y Safari.
