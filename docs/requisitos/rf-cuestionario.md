# RF: Cuestionario

- **Estado:** borrador
- **Fecha:** 2026-12-02

Inicio de sesiones, presentación de preguntas, corrección, colores, puntaje y resumen.

Leyenda de **Fuente**: U = pedido por el usuario · D = derivado de decisiones del usuario · P = propuesta pendiente de confirmar. Prioridad según MoSCoW (Must / Should / Could). **Hito**: H1 = cuestionario instantáneo (urgente, se construye primero) · H2 = bancos guardados y gestión.

| ID | Requisito | Hito | Prioridad | Fuente | Verificación |
|---|---|---|---|---|---|
| RF-027 | **Estudiar ahora.** El sistema deberá permitir iniciar un cuestionario instantáneo desde una importación válida, sin guardar las preguntas y sin solicitar materia, unidad, tema, etiquetas ni dificultad, y sin exigir ningún paso de personalización previo. | H1 | Must | U | Importar un JSON mínimo y pulsar «Estudiar ahora»: aparece el primer enunciado sin pantallas de gestión. Al recargar, las preguntas ya no existen. |
| RF-028 | **Iniciar desde un banco.** El sistema deberá permitir iniciar un cuestionario con las preguntas de un banco guardado. | H2 | Must | U | Elegir un banco guardado e iniciar: se presentan sus preguntas. |
| RF-029 | **Filtrar preguntas.** El sistema deberá permitir, al iniciar desde un banco, filtrar las preguntas por unidad, tema, dificultad y etiquetas. | H2 | Should | U | Filtrar por dificultad «media»: solo se presentan preguntas de esa dificultad. |
| RF-030 | **Orden aleatorio de preguntas.** El sistema deberá permitir activar el orden aleatorio de preguntas y, con él activo, incluir como máximo 50 preguntas elegidas al azar por sesión. | H1 | Must | U | Banco de 80 preguntas con aleatorio: sesión de 50 preguntas distintas. Banco de 30: sesión de 30. |
| RF-031 | **Orden aleatorio de opciones.** El sistema deberá permitir activar el orden aleatorio de las opciones, desactivado por defecto. | H1 | Must | U | Por defecto las opciones siguen el orden del JSON. Con la opción activada, el orden varía entre sesiones. |
| RF-032 | **Mostrar pregunta.** El sistema deberá mostrar el enunciado, las opciones con su letra y la posición de la pregunta en la sesión (por ejemplo «3 de 20»). | H1 | Must | U | Iniciar una sesión de 20 preguntas: la tercera muestra «3 de 20». |
| RF-033 | **Tipo de selección visible.** El sistema deberá indicar si la pregunta admite una o varias respuestas. | H1 | Must | D | Una pregunta múltiple muestra «Selecciona todas las correctas»; una única, «Selecciona una». |
| RF-034 | **Selección de opciones.** El sistema deberá permitir seleccionar una sola opción en preguntas únicas (elegir otra reemplaza la anterior) y alternar varias en las múltiples. | H1 | Must | D | En única, elegir B tras A deja solo B. En múltiple, elegir A y C deja ambas. |
| RF-035 | **Botón de confirmación.** El sistema deberá verificar la respuesta solo cuando el usuario pulse un botón de confirmación, deshabilitado mientras no haya al menos una opción seleccionada. | H1 | Must | U | Sin selección el botón está deshabilitado; con selección, al pulsarlo se verifica. |
| RF-036 | **Bloqueo tras confirmar.** El sistema deberá impedir cambiar la respuesta de una pregunta ya confirmada. | H1 | Must | D | Tras confirmar, pulsar otra opción no cambia la selección ni el resultado. |
| RF-037 | **Correcta o incorrecta.** El sistema deberá indicar si la respuesta fue correcta o incorrecta; en preguntas múltiples solo es correcta si el conjunto seleccionado coincide exactamente con el de correctas, aunque haya puntaje parcial. | H1 | Must | U | Correctas A y C: seleccionar A y C es correcta; seleccionar solo A es incorrecta con puntaje parcial. |
| RF-038 | **Colores de corrección.** El sistema deberá pintar, tras confirmar, las opciones según este criterio: si la respuesta es correcta, solo la opción seleccionada en verde; si es incorrecta, la opción seleccionada en rojo y todas las correctas en verde. | H1 | Must | U | Dado que respondo correctamente, cuando confirmo, entonces solo mi opción queda en verde.<br>Dado que respondo incorrectamente, cuando confirmo, entonces mi opción queda en rojo y cada opción correcta en verde.<br>En múltiple correcta, se pintan en verde todas las opciones seleccionadas. |
| RF-039 | **Justificación.** El sistema deberá mostrar la justificación de la pregunta después de confirmar y no antes. | H1 | Must | U | Antes de confirmar la justificación no es visible; después de confirmar sí. |
| RF-040 | **Puntaje parcial.** El sistema deberá puntuar las preguntas únicas con 1 o 0 y las múltiples con `max(0, (aciertos − errores) / total de correctas)`. | H1 | Must | U | Correctas A y C: marcar A da 0,5; A y C da 1; A y B da 0; B da 0. |
| RF-041 | **Avanzar y finalizar.** El sistema deberá permitir pasar a la siguiente pregunta tras confirmar y finalizar la sesión al terminar la última. | H1 | Must | D | Tras confirmar aparece «Siguiente»; en la última aparece «Finalizar». |
| RF-042 | **Resumen de la sesión.** El sistema deberá mostrar al finalizar el puntaje total, el porcentaje y la lista de preguntas con puntaje menor a 1 para su revisión. | H1 | Must | P | Terminar una sesión con 2 fallos de 10: se muestra el puntaje y esas 2 preguntas. |
| RF-043 | **Salir de una sesión.** El sistema deberá permitir salir de una sesión en curso sin guardar su resultado, previa confirmación. | H1 | Must | P | Salir a mitad y confirmar: no aparece ningún resultado nuevo en el historial. |

Volver a [requirements/index.md](index.md).
