# Requisitos

- **Estado:** borrador
- **Fecha:** 2026-12-02

50 requisitos funcionales y 15 no funcionales, agrupados por área.

| Documento | Resumen | Estado |
|---|---|---|
| [rf-importacion.md](rf-importacion.md) | Importar por archivo o texto, validar, formato JSON | borrador |
| [rf-gestion-banco.md](rf-gestion-banco.md) | Personalizar preguntas, guardar bancos, materias, unidades y temas | borrador |
| [rf-cuestionario.md](rf-cuestionario.md) | Sesiones, corrección, colores, puntaje, modo instantáneo | borrador |
| [rf-historial.md](rf-historial.md) | Resultados y rendimiento | borrador |
| [rnf.md](rnf.md) | Requisitos no funcionales | borrador |
| [trazabilidad.md](trazabilidad.md) | Necesidad → requisito → ADR → ticket → prueba | borrador |

## Hitos

La prioridad MoSCoW dice qué tan importante es un requisito; el **hito** dice cuándo se construye. El usuario definió como urgente todo lo relacionado con el cuestionario instantáneo.

| Hito | Objetivo | Requisitos |
|---|---|---|
| **H1: Cuestionario instantáneo (urgente)** | Del JSON mínimo al resultado guardado, sin gestión: importar, validar, estudiar, corregir, puntuar y registrar el resultado | 32 funcionales y 14 no funcionales |
| **H2: Bancos guardados y gestión** | Guardar bancos por materia, unidad y tema; personalizar preguntas; filtrar; medir rendimiento por tema | 18 funcionales y 1 no funcional(es) |

Ruta crítica de H1: importación → RF-027 «Estudiar ahora» → sesión (mostrar, confirmar, colores, justificación, puntaje, resumen) → registro del resultado instantáneo.

Cambios de prioridad al fijar H1: «Resumen de la sesión» y «Salir de una sesión» pasan de Should a Must, porque forman parte del flujo completo de una sesión instantánea. Los campos opcionales (`unidad`, `tema`, `etiquetas`, `dificultad`) se validan solo al guardar un banco (H2), para que el modo instantáneo no falle por ellos.

## Convenciones

- Plantilla de RF: «El sistema deberá [capacidad] cuando [condición] para [propósito]». Cada RF es atómico y verificable con una prueba.
- **Fuente:** U = pedido por el usuario · D = derivado de decisiones del usuario · P = propuesta pendiente de confirmar.
- **Hito:** H1 = cuestionario instantáneo (urgente) · H2 = bancos guardados y gestión.
- **Prioridad (MoSCoW):** Must = imprescindible en la v1 · Should = importante · Could = deseable.
- Los IDs no se reutilizan. Un requisito eliminado se marca `obsoleto`, no se borra.

## Decisiones por defecto aplicadas

Estas respuestas no estaban cerradas y se tomaron valores por defecto. Corregirlas implica actualizar los requisitos indicados.

| Tema | Valor aplicado | Afecta |
|---|---|---|
| Etiquetas y dificultad en modo instantáneo | Se ignoran | RF-013 |
| Historial de un instantáneo guardado luego como banco | No se enlaza en la v1 | RF-045 |
| Tamaño máximo «10 MB» | Se interpreta como 10 MiB | RF-003 |
| Valores de dificultad | `facil`, `media`, `dificil` | RF-012 |
| Fórmula de puntaje parcial | `max(0, (aciertos − errores) / total de correctas)` | RF-040 |

## Preguntas abiertas

1. **Límite de 50 sin orden aleatorio:** ¿el máximo de 50 aplica solo con orden aleatorio, como se dijo? Valor aplicado: sí, y sin aleatorio se presentan todas en orden (RF-030).
2. **Abandonar una sesión:** ¿se descarta o se guarda como parcial? Valor aplicado: se descarta (RF-043).
3. **Reemplazar o eliminar un banco:** ¿qué pasa con su historial? Propuesta: el historial se conserva, y el detalle por pregunta queda sin vínculo al banco (RF-023, RF-025).
4. **Asignación de tema:** ¿basta con un valor común para las preguntas sin tema, o se necesita asignarlo pregunta por pregunta? Valor aplicado: valor común, más edición individual (RF-020).
5. **Nombre de la sesión instantánea:** propuesta: el `nombre` del JSON, o el nombre del archivo, o «Instantáneo» más la fecha (RF-045).
6. **Exportar banco:** ¿se confirma como mejora de respaldo? (RF-026).

## Índice maestro

### Funcionales

| ID | Título | Archivo | Hito | Prioridad | Estado |
|---|---|---|---|---|---|
| RF-001 | Importar por archivo | [rf-importacion.md](rf-importacion.md) | H1 | Must | borrador |
| RF-002 | Importar por texto pegado | [rf-importacion.md](rf-importacion.md) | H1 | Must | borrador |
| RF-003 | Límite de tamaño | [rf-importacion.md](rf-importacion.md) | H1 | Must | borrador |
| RF-004 | Error de sintaxis | [rf-importacion.md](rf-importacion.md) | H1 | Must | borrador |
| RF-005 | Validación todo o nada | [rf-importacion.md](rf-importacion.md) | H1 | Must | borrador |
| RF-006 | Informe de errores | [rf-importacion.md](rf-importacion.md) | H1 | Must | borrador |
| RF-007 | Campos obligatorios | [rf-importacion.md](rf-importacion.md) | H1 | Must | borrador |
| RF-008 | Estructura raíz | [rf-importacion.md](rf-importacion.md) | H1 | Must | borrador |
| RF-009 | ID automático | [rf-importacion.md](rf-importacion.md) | H1 | Must | borrador |
| RF-010 | Tipo deducido | [rf-importacion.md](rf-importacion.md) | H1 | Must | borrador |
| RF-011 | Campo tipo opcional | [rf-importacion.md](rf-importacion.md) | H1 | Could | borrador |
| RF-012 | Campos opcionales | [rf-importacion.md](rf-importacion.md) | H2 | Must | borrador |
| RF-013 | Metadatos en modo instantáneo | [rf-importacion.md](rf-importacion.md) | H1 | Must | borrador |
| RF-014 | Campos desconocidos | [rf-importacion.md](rf-importacion.md) | H1 | Should | borrador |
| RF-015 | Vista previa de preguntas | [rf-gestion-banco.md](rf-gestion-banco.md) | H1 | Must | borrador |
| RF-016 | Editar pregunta | [rf-gestion-banco.md](rf-gestion-banco.md) | H2 | Must | borrador |
| RF-017 | Crear pregunta manual | [rf-gestion-banco.md](rf-gestion-banco.md) | H2 | Should | borrador |
| RF-018 | Eliminar pregunta | [rf-gestion-banco.md](rf-gestion-banco.md) | H2 | Should | borrador |
| RF-019 | Guardar banco | [rf-gestion-banco.md](rf-gestion-banco.md) | H2 | Must | borrador |
| RF-020 | Materia, unidad y tema al guardar | [rf-gestion-banco.md](rf-gestion-banco.md) | H2 | Must | borrador |
| RF-021 | Gestión de materias | [rf-gestion-banco.md](rf-gestion-banco.md) | H2 | Must | borrador |
| RF-022 | Eliminar materia vacía | [rf-gestion-banco.md](rf-gestion-banco.md) | H2 | Could | borrador |
| RF-023 | Reemplazo de banco | [rf-gestion-banco.md](rf-gestion-banco.md) | H2 | Must | borrador |
| RF-024 | Listado de bancos | [rf-gestion-banco.md](rf-gestion-banco.md) | H2 | Must | borrador |
| RF-025 | Eliminar banco | [rf-gestion-banco.md](rf-gestion-banco.md) | H2 | Should | borrador |
| RF-026 | Exportar banco a JSON | [rf-gestion-banco.md](rf-gestion-banco.md) | H2 | Could | borrador |
| RF-027 | Estudiar ahora | [rf-cuestionario.md](rf-cuestionario.md) | H1 | Must | borrador |
| RF-028 | Iniciar desde un banco | [rf-cuestionario.md](rf-cuestionario.md) | H2 | Must | borrador |
| RF-029 | Filtrar preguntas | [rf-cuestionario.md](rf-cuestionario.md) | H2 | Should | borrador |
| RF-030 | Orden aleatorio de preguntas | [rf-cuestionario.md](rf-cuestionario.md) | H1 | Must | borrador |
| RF-031 | Orden aleatorio de opciones | [rf-cuestionario.md](rf-cuestionario.md) | H1 | Must | borrador |
| RF-032 | Mostrar pregunta | [rf-cuestionario.md](rf-cuestionario.md) | H1 | Must | borrador |
| RF-033 | Tipo de selección visible | [rf-cuestionario.md](rf-cuestionario.md) | H1 | Must | borrador |
| RF-034 | Selección de opciones | [rf-cuestionario.md](rf-cuestionario.md) | H1 | Must | borrador |
| RF-035 | Botón de confirmación | [rf-cuestionario.md](rf-cuestionario.md) | H1 | Must | borrador |
| RF-036 | Bloqueo tras confirmar | [rf-cuestionario.md](rf-cuestionario.md) | H1 | Must | borrador |
| RF-037 | Correcta o incorrecta | [rf-cuestionario.md](rf-cuestionario.md) | H1 | Must | borrador |
| RF-038 | Colores de corrección | [rf-cuestionario.md](rf-cuestionario.md) | H1 | Must | borrador |
| RF-039 | Justificación | [rf-cuestionario.md](rf-cuestionario.md) | H1 | Must | borrador |
| RF-040 | Puntaje parcial | [rf-cuestionario.md](rf-cuestionario.md) | H1 | Must | borrador |
| RF-041 | Avanzar y finalizar | [rf-cuestionario.md](rf-cuestionario.md) | H1 | Must | borrador |
| RF-042 | Resumen de la sesión | [rf-cuestionario.md](rf-cuestionario.md) | H1 | Must | borrador |
| RF-043 | Salir de una sesión | [rf-cuestionario.md](rf-cuestionario.md) | H1 | Must | borrador |
| RF-044 | Registrar resultado | [rf-historial.md](rf-historial.md) | H1 | Must | borrador |
| RF-045 | Resultado instantáneo sin contenido | [rf-historial.md](rf-historial.md) | H1 | Must | borrador |
| RF-046 | Resultado de banco con detalle | [rf-historial.md](rf-historial.md) | H2 | Must | borrador |
| RF-047 | Listar historial | [rf-historial.md](rf-historial.md) | H1 | Must | borrador |
| RF-048 | Rendimiento por categoría | [rf-historial.md](rf-historial.md) | H2 | Should | borrador |
| RF-049 | Evolución en el tiempo | [rf-historial.md](rf-historial.md) | H2 | Should | borrador |
| RF-050 | Borrar historial | [rf-historial.md](rf-historial.md) | H2 | Could | borrador |

### No funcionales

| ID | Título | Archivo | Hito | Prioridad | Estado |
|---|---|---|---|---|---|
| RNF-001 | Tiempo de importación | [rnf.md](rnf.md) | H1 | Should | borrador |
| RNF-002 | Persistencia local | [rnf.md](rnf.md) | H1 | Must | borrador |
| RNF-003 | Funcionamiento sin conexión | [rnf.md](rnf.md) | H1 | Must | borrador |
| RNF-004 | Sin servicios externos | [rnf.md](rnf.md) | H1 | Must | borrador |
| RNF-005 | Guardado atómico | [rnf.md](rnf.md) | H2 | Must | borrador |
| RNF-006 | Navegadores soportados | [rnf.md](rnf.md) | H1 | Must | borrador |
| RNF-007 | Idioma | [rnf.md](rnf.md) | H1 | Must | borrador |
| RNF-008 | Tipografía | [rnf.md](rnf.md) | H1 | Must | borrador |
| RNF-009 | Forma y trazo | [rnf.md](rnf.md) | H1 | Must | borrador |
| RNF-010 | Colores sólidos | [rnf.md](rnf.md) | H1 | Must | borrador |
| RNF-011 | Contraste | [rnf.md](rnf.md) | H1 | Should | borrador |
| RNF-012 | No depender solo del color | [rnf.md](rnf.md) | H1 | Should | borrador |
| RNF-013 | Uso con teclado | [rnf.md](rnf.md) | H1 | Should | borrador |
| RNF-014 | Sin contenido académico fijo | [rnf.md](rnf.md) | H1 | Must | borrador |
| RNF-015 | Sin claves en el código | [rnf.md](rnf.md) | H1 | Must | borrador |

Volver a [docs/index.md](../index.md).
