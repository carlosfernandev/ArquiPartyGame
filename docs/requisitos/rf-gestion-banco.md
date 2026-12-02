# RF: Gestión del banco

- **Estado:** borrador
- **Fecha:** 2026-12-02

Preguntas cargadas, personalización, bancos guardados y la jerarquía materia, unidad y tema.

Leyenda de **Fuente**: U = pedido por el usuario · D = derivado de decisiones del usuario · P = propuesta pendiente de confirmar. Prioridad según MoSCoW (Must / Should / Could). **Hito**: H1 = cuestionario instantáneo (urgente, se construye primero) · H2 = bancos guardados y gestión.

| ID | Requisito | Hito | Prioridad | Fuente | Verificación |
|---|---|---|---|---|---|
| RF-015 | **Vista previa de preguntas.** El sistema deberá mostrar la lista de preguntas cargadas tras importar y antes de iniciar el cuestionario. | H1 | Must | U | Tras importar, aparece la lista con enunciado, tipo y cantidad de opciones de cada pregunta. |
| RF-016 | **Editar pregunta.** El sistema deberá permitir editar enunciado, opciones, respuestas correctas, justificación, tema, etiquetas y dificultad de una pregunta cargada, aplicando las mismas validaciones de la importación. | H2 | Must | U | Cambiar un enunciado y comprobar que la lista y el cuestionario muestran el cambio; dejarlo vacío bloquea el guardado. |
| RF-017 | **Crear pregunta manual.** El sistema deberá permitir crear una pregunta manualmente en las preguntas cargadas. | H2 | Should | U | Crear una pregunta con datos válidos y verla en la lista. |
| RF-018 | **Eliminar pregunta.** El sistema deberá permitir eliminar una pregunta de las cargadas. | H2 | Should | P | Eliminar una pregunta y comprobar que desaparece de la lista y del cuestionario. |
| RF-019 | **Guardar banco.** El sistema deberá permitir al usuario decidir guardar las preguntas cargadas como banco en la base de datos local, indicando un nombre. | H2 | Must | U | Guardar, recargar la aplicación y comprobar que el banco sigue disponible. |
| RF-020 | **Materia, unidad y tema al guardar.** El sistema deberá exigir materia, unidad y tema al guardar un banco, tomando los valores del JSON cuando existan y permitiendo asignar un valor común a las preguntas que no lo traigan. | H2 | Must | U | Guardar un JSON sin temas: el sistema pide asignarlos y no guarda hasta completarlos. |
| RF-021 | **Gestión de materias.** El sistema deberá almacenar las materias en una tabla propia y permitir crearlas, renombrarlas y listarlas, sin materias fijas en el código. | H2 | Must | U | Crear la materia «Cálculo», guardar un banco con ella y comprobar que aparece en el listado de materias. |
| RF-022 | **Eliminar materia vacía.** El sistema deberá permitir eliminar una materia, unidad o tema solo si no tiene bancos o preguntas asociados. | H2 | Could | P | Eliminar una materia sin bancos: se elimina. Con bancos: se rechaza con un mensaje. |
| RF-023 | **Reemplazo de banco.** El sistema deberá, al guardar un banco con el mismo nombre y materia que uno existente, pedir confirmación y reemplazarlo por completo. | H2 | Must | U | Confirmar: el banco anterior desaparece y queda el nuevo. Cancelar: no cambia nada. |
| RF-024 | **Listado de bancos.** El sistema deberá listar los bancos guardados organizados por materia, unidad y tema. | H2 | Must | U | Con 2 materias guardadas, el listado muestra cada banco bajo su materia. |
| RF-025 | **Eliminar banco.** El sistema deberá permitir eliminar un banco guardado, previa confirmación. | H2 | Should | P | Eliminar y confirmar: el banco ya no aparece en el listado. |
| RF-026 | **Exportar banco a JSON.** El sistema deberá permitir exportar un banco a un archivo JSON con el mismo formato aceptado en la importación. | H2 | Could | P | Exportar un banco y reimportarlo: queda idéntico, sin IDs. |

Volver a [requirements/index.md](index.md).
