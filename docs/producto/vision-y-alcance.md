# Visión y alcance

- **Estado:** borrador
- **Fecha:** 2026-12-02

## Propósito

Permitir estudiar con cuestionarios de opción única y múltiple partiendo de un JSON, con la menor fricción posible, y conservar localmente el historial de resultados para ver el rendimiento.

## Usuario

Un único usuario: el propio estudiante. No hay roles, cuentas ni autenticación.

## Necesidad principal

> "Tener una estructura de preguntas JSON con solo la pregunta, opciones, respuestas y la justificación, y poder estudiarla de inmediato sin gastar tiempo en gestión."

De ahí salen dos modos de uso con el mismo formato de entrada:

| Modo | Para qué | Qué exige | Qué guarda |
|---|---|---|---|
| **Cuestionario instantáneo** | Estudiar ya, por ejemplo un repaso de un solo día | Solo enunciado, opciones, respuesta correcta y justificación | Solo el resultado, no las preguntas |
| **Banco guardado** | Mantener preguntas a largo plazo y medir rendimiento por materia, unidad y tema | Además, materia, unidad y tema (se asignan en la interfaz) | Preguntas y resultados |

## Prioridad de construcción

El **cuestionario instantáneo es lo urgente** (hito H1): es el flujo que da valor inmediato y se construye primero. Los bancos guardados y la gestión (H2) vienen después. El detalle por requisito está en `requirements/index.md`.

## Principios

1. **Inmediatez:** del JSON al primer enunciado en el menor número de pasos.
2. **Local primero:** sin backend ni conexión obligatoria. Los datos viven en el navegador.
3. **Sin materia fija:** ninguna materia, unidad, tema o etiqueta está escrita en el código.
4. **Interfaz en español**, sobria y accesible (ver `ui/`).

## Dentro de la v1

- Importar un JSON por archivo o pegando texto, con validación y errores claros.
- Cuestionario instantáneo con preguntas de opción única y múltiple.
- Retroalimentación tras confirmar: correcta o incorrecta, colores y justificación.
- Puntaje parcial en opción múltiple.
- Guardar un banco en la base de datos local, organizado por materia, unidad y tema.
- Personalizar preguntas (editar, crear, eliminar) y filtrar por dificultad opcional de 3 niveles.
- Orden aleatorio de preguntas (máximo 50 por sesión) y de opciones (configurable, desactivado por defecto).
- Historial de resultados y vista de rendimiento.

## Fuera de la v1

- Minijuegos (existentes en el código, acoplados a Arquitectura de Computadoras; se tratarán como mejora futura).
- Validación de respuestas abiertas con un modelo de IA.
- Roles de docente y estudiante, y cualquier tipo de autenticación.
- **Integración con GitHub:** descartada por completo. No se usa como fuente de verdad ni como almacén; la base de datos local es la única fuente.

## Restricciones

- Archivos de importación de hasta 10 MB.
- Navegadores modernos con soporte de IndexedDB (ver RNF cuando existan en `requirements/`).
- Sin JSON Schema formal: la estructura se documenta en `sdd/` y se valida en código.
- Importar un JSON inválido rechaza todo el archivo (todo o nada) y muestra los errores.

## Riesgos conocidos

| Riesgo | Mitigación propuesta |
|---|---|
| Se pierden los datos al limpiar el navegador, porque el almacenamiento es solo local | Exportar un banco a JSON como respaldo manual (propuesto, pendiente de confirmar) |
| El código existente contiene una clave de Gemini en texto plano | Retirarla del código y rotarla (ticket pendiente) |
| El código existente está acoplado a una materia | Los minijuegos quedan fuera de v1; el resto se diseña sin materia fija |

## Preguntas abiertas

1. ¿Los minijuegos existentes se ocultan del menú en la v1 o se dejan intactos?
2. ¿Se confirma la exportación de un banco a JSON como respaldo (propuesta)?
3. Etiquetas y dificultad en el modo instantáneo: se ignoran por defecto. ¿Se confirma?
4. El historial de un instantáneo que luego se guarda como banco no se enlaza en la v1. ¿Se confirma?

Volver a [product/index.md](index.md).
