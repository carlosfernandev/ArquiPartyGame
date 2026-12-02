# RF: Historial y rendimiento

- **Estado:** borrador
- **Fecha:** 2026-12-02

Resultados de sesiones y su análisis.

Leyenda de **Fuente**: U = pedido por el usuario · D = derivado de decisiones del usuario · P = propuesta pendiente de confirmar. Prioridad según MoSCoW (Must / Should / Could). **Hito**: H1 = cuestionario instantáneo (urgente, se construye primero) · H2 = bancos guardados y gestión.

| ID | Requisito | Hito | Prioridad | Fuente | Verificación |
|---|---|---|---|---|---|
| RF-044 | **Registrar resultado.** El sistema deberá guardar localmente el resultado de cada sesión finalizada, tanto en modo instantáneo como en banco. | H1 | Must | U | Finalizar una sesión instantánea y una de banco: ambas aparecen en el historial. |
| RF-045 | **Resultado instantáneo sin contenido.** El sistema deberá guardar de una sesión instantánea solo fecha, nombre de la sesión, total de preguntas, puntaje y el puntaje por posición de pregunta, sin enunciados, opciones ni justificaciones. | H1 | Must | U | Inspeccionar los datos guardados tras una sesión instantánea: no hay texto de preguntas. |
| RF-046 | **Resultado de banco con detalle.** El sistema deberá guardar de una sesión de banco la referencia al banco y, por pregunta, su ID, tema, dificultad y puntaje. | H2 | Must | D | Tras una sesión de banco, el detalle permite agrupar el puntaje por tema y dificultad. |
| RF-047 | **Listar historial.** El sistema deberá listar las sesiones del historial por fecha, de la más reciente a la más antigua. | H1 | Must | U | Con 3 sesiones, aparecen ordenadas de la más reciente a la más antigua. |
| RF-048 | **Rendimiento por categoría.** El sistema deberá mostrar el rendimiento promedio por materia, unidad, tema y dificultad con las sesiones de bancos guardados. | H2 | Should | U | Con sesiones en 2 temas distintos, se muestra el promedio de cada tema. |
| RF-049 | **Evolución en el tiempo.** El sistema deberá mostrar la evolución del puntaje a lo largo de las sesiones, incluidas las instantáneas. | H2 | Should | U | Con 5 sesiones, se ve la serie de puntajes en orden cronológico. |
| RF-050 | **Borrar historial.** El sistema deberá permitir borrar el historial de resultados, previa confirmación. | H2 | Could | P | Borrar y confirmar: el historial queda vacío. |

Volver a [requirements/index.md](index.md).
