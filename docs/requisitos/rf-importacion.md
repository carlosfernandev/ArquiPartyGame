# RF: Importación

- **Estado:** borrador
- **Fecha:** 2026-12-02

Entrada de preguntas por archivo o texto, validación y reglas del formato JSON. El detalle de campos está en `sdd/formato-json.md` (pendiente).

Leyenda de **Fuente**: U = pedido por el usuario · D = derivado de decisiones del usuario · P = propuesta pendiente de confirmar. Prioridad según MoSCoW (Must / Should / Could). **Hito**: H1 = cuestionario instantáneo (urgente, se construye primero) · H2 = bancos guardados y gestión.

| ID | Requisito | Hito | Prioridad | Fuente | Verificación |
|---|---|---|---|---|---|
| RF-001 | **Importar por archivo.** El sistema deberá permitir seleccionar un archivo `.json` del dispositivo para importar preguntas. | H1 | Must | U | Seleccionar un `.json` válido y comprobar que sus preguntas quedan cargadas. |
| RF-002 | **Importar por texto pegado.** El sistema deberá permitir pegar texto JSON en un área de texto para importar preguntas. | H1 | Must | U | Pegar el mismo JSON del caso anterior y comprobar que el resultado es idéntico. |
| RF-003 | **Límite de tamaño.** El sistema deberá rechazar, antes de procesarla, una entrada mayor a 10 MiB (10 × 1024 × 1024 bytes) e informar el límite. | H1 | Must | U | Importar una entrada de 10 MiB + 1 byte: se muestra el rechazo y no cambia ningún dato. |
| RF-004 | **Error de sintaxis.** El sistema deberá informar el error y su ubicación aproximada cuando el texto no sea JSON válido. | H1 | Must | D | Importar `[{ "enunciado": }]`: se muestra un error de sintaxis con posición y no se carga nada. |
| RF-005 | **Validación todo o nada.** El sistema deberá validar toda la entrada antes de cargar nada y, si hay uno o más errores, no cargar ninguna pregunta. | H1 | Must | U | Importar un JSON con 100 preguntas válidas y 1 inválida: quedan 0 preguntas cargadas. |
| RF-006 | **Informe de errores.** El sistema deberá mostrar todos los errores encontrados indicando, por cada uno, la posición de la pregunta, el campo y el motivo. | H1 | Must | U | Importar un JSON con enunciado vacío en la pregunta 3 y sin opciones en la 7: se listan 2 errores que identifican pregunta, campo y motivo. |
| RF-007 | **Campos obligatorios.** El sistema deberá exigir en cada pregunta: `enunciado` (texto no vacío), `opciones` (al menos 2 textos no vacíos), `respuestaCorrecta` (al menos 1 posición válida y sin repetidos) y `justificacion` (texto no vacío). | H1 | Must | U | Probar cada campo ausente, vacío o fuera de rango (por ejemplo posición 5 con 3 opciones): cada caso produce un error. |
| RF-008 | **Estructura raíz.** El sistema deberá aceptar como raíz un arreglo de preguntas o un objeto con el campo `preguntas`, que puede incluir `nombre` y `materia` como valores sugeridos. | H1 | Must | P | Importar ambas formas con las mismas preguntas: el resultado es el mismo y los valores sugeridos aparecen precargados. |
| RF-009 | **ID automático.** El sistema deberá asignar a cada pregunta un identificador numérico propio e ignorar cualquier `id` incluido en el JSON. | H1 | Must | U | Importar preguntas con `id` repetidos: no hay error y cada pregunta recibe un ID único. |
| RF-010 | **Tipo deducido.** El sistema deberá deducir el tipo de pregunta (única o múltiple) a partir de la cantidad de respuestas correctas. | H1 | Must | U | Una pregunta con 1 respuesta correcta se trata como única; con 2 o más, como múltiple. |
| RF-011 | **Campo tipo opcional.** El sistema deberá aceptar el campo opcional `tipo` (`unica` o `multiple`) y rechazar la pregunta si contradice la cantidad de respuestas correctas. | H1 | Could | P | Pregunta con `tipo: "unica"` y 2 correctas: error de validación. |
| RF-012 | **Campos opcionales.** El sistema deberá aceptar los campos opcionales `unidad`, `tema`, `etiquetas` (lista de textos) y `dificultad` (`facil`, `media` o `dificil`) y validarlos cuando existan al guardar el banco; en el cuestionario instantáneo se ignoran sin validar. | H2 | Must | D | Al guardar un banco, dificultad `"extrema"`: error; `"media"`: se acepta. |
| RF-013 | **Metadatos en modo instantáneo.** El sistema deberá, en el cuestionario instantáneo, ignorar `unidad`, `tema`, `etiquetas` y `dificultad` sin generar errores ni solicitarlos. | H1 | Must | D | Estudiar de inmediato un JSON con esos campos: no se piden ni se guardan. |
| RF-014 | **Campos desconocidos.** El sistema deberá ignorar sin error los campos no reconocidos. | H1 | Should | P | Importar una pregunta con un campo `extra`: se carga sin errores. |

Volver a [requirements/index.md](index.md).
