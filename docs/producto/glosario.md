# Glosario

- **Estado:** borrador
- **Fecha:** 2026-12-02

| Término | Definición |
|---|---|
| **Banco** | Conjunto de preguntas guardado en la base de datos local, asociado a una materia. Un banco equivale a un cuestionario en la v1. |
| **Cuestionario instantáneo** | Modo aislado: se importa un JSON y se estudia de inmediato sin guardar las preguntas ni asignar materia, tema, etiquetas o dificultad. Solo se guarda el resultado. |
| **Pregunta** | Enunciado con sus opciones, la o las respuestas correctas y una justificación. |
| **Opción** | Cada una de las respuestas posibles de una pregunta. El sistema les asigna letras (A, B, C…). |
| **Tipo de pregunta** | *Única* si tiene una respuesta correcta; *múltiple* si tiene más de una. Se deduce de la cantidad de respuestas correctas. |
| **Justificación** | Explicación que se muestra tras confirmar la respuesta. |
| **Materia** | Asignatura a la que pertenece un banco. Se almacena en la tabla `materias`, no en el código. |
| **Unidad** | División de una materia. |
| **Tema** | División de una unidad. Es el nivel más fino de la jerarquía Materia → Unidad → Tema → Pregunta. |
| **Etiqueta** | Marca libre de una pregunta, independiente de la jerarquía. |
| **Dificultad** | Atributo opcional de una pregunta con 3 niveles. |
| **Confirmar** | Acción explícita (botón) que verifica la respuesta elegida. |
| **Puntaje parcial** | En opción múltiple, puntaje proporcional a los aciertos, penalizando los errores. Fórmula propuesta: `max(0, (aciertos − errores) / total de correctas)`. |
| **Sesión** | Una ejecución de un cuestionario, de principio a fin. |
| **Resultado** | Registro del desempeño de una sesión. Se guarda siempre, incluso en modo instantáneo. |
| **Historial** | Conjunto de resultados guardados, usado para ver el rendimiento. |
| **Importación** | Carga de un JSON por archivo o texto pegado. Es de todo o nada: si hay errores, no se importa nada. |
| **Reemplazo** | Al importar un banco ya existente (mismo par materia y nombre), el nuevo sustituye al anterior por completo, con confirmación. |
| **ID de pregunta** | Identificador numérico asignado automáticamente por el sistema. Los JSON no lo incluyen y, si lo traen, se ignora. |
| **Minijuego** | Juego recreativo del código existente (tablero, laberinto, memoria, rush). Fuera de la v1. |

Volver a [product/index.md](index.md).
