# Requisitos no funcionales

- **Estado:** borrador
- **Fecha:** 2026-12-02

Atributos de calidad medibles. Plantilla: «El sistema deberá [atributo] [métrica] bajo [condición]».

Leyenda de **Fuente**: U = pedido por el usuario · D = derivado de decisiones del usuario · P = propuesta pendiente de confirmar. Prioridad según MoSCoW (Must / Should / Could). **Hito**: H1 = cuestionario instantáneo (urgente, se construye primero) · H2 = bancos guardados y gestión.

| ID | Requisito | Categoría | Hito | Prioridad | Fuente | Verificación |
|---|---|---|---|---|---|---|
| RNF-001 | **Tiempo de importación.** El sistema deberá validar y cargar una entrada de 10 MiB en menos de 5 segundos en un equipo de gama media. | Rendimiento | H1 | Should | P | Importar un JSON de 10 MiB y cronometrar hasta ver la lista de preguntas. |
| RNF-002 | **Persistencia local.** El sistema deberá conservar bancos, materias y resultados entre recargas y cierres del navegador, usando IndexedDB, mientras el usuario no borre los datos del sitio. | Fiabilidad | H1 | Must | U | Guardar un banco, cerrar el navegador, reabrir: los datos siguen ahí. |
| RNF-003 | **Funcionamiento sin conexión.** El sistema deberá funcionar sin conexión a internet y sin backend una vez cargada la aplicación. | Disponibilidad | H1 | Must | D | Con la aplicación cargada, desconectar la red e importar, estudiar y guardar un banco. |
| RNF-004 | **Sin servicios externos.** El sistema no deberá enviar contenido del usuario a servicios externos en la v1. | Seguridad | H1 | Must | D | Inspeccionar la red durante un uso normal: ninguna petición lleva datos del usuario. |
| RNF-005 | **Guardado atómico.** El sistema deberá guardar o reemplazar un banco en una única transacción, de modo que un fallo no deje datos parciales. | Fiabilidad | H2 | Must | D | Forzar un fallo durante el guardado: el banco anterior permanece intacto. |
| RNF-006 | **Navegadores soportados.** El sistema deberá funcionar en Chrome, Edge, Firefox y Safari, en escritorio y móvil, en sus dos últimas versiones mayores. | Compatibilidad | H1 | Must | P | Ejecutar el flujo importar, estudiar y guardar en cada navegador. |
| RNF-007 | **Idioma.** El sistema deberá presentar todos sus textos de interfaz en español. | Usabilidad | H1 | Must | D | Recorrer todas las pantallas: no hay textos en otro idioma. |
| RNF-008 | **Tipografía.** El sistema deberá usar una tipografía sans-serif limpia, moderna y neutra, y no deberá usar cursiva en ningún texto. | Usabilidad | H1 | Must | U | Revisar los estilos: familia sans-serif y ninguna regla de cursiva. |
| RNF-009 | **Forma y trazo.** El sistema deberá usar bordes redondeados marcados y trazos limpios, evitando la estética genérica de plantillas generadas por IA. | Usabilidad | H1 | Must | U | Revisión visual contra la guía de estilo definida en `ui/`. |
| RNF-010 | **Colores sólidos.** El sistema deberá usar colores sólidos no fosforescentes: verde para lo correcto y rojo para lo incorrecto. | Usabilidad | H1 | Must | U | Comparar los colores con la paleta definida en `ui/`. |
| RNF-011 | **Contraste.** El sistema deberá mantener un contraste mínimo de 4,5:1 en texto normal y 3:1 en componentes de interfaz (WCAG 2.1 AA). | Accesibilidad | H1 | Should | P | Medir los pares de color de texto y fondo con un verificador de contraste. |
| RNF-012 | **No depender solo del color.** El sistema deberá acompañar el verde y el rojo de un ícono o una etiqueta («Correcta», «Incorrecta») para que el resultado no dependa solo del color. | Accesibilidad | H1 | Should | P | Ver una corrección en escala de grises: sigue siendo distinguible. |
| RNF-013 | **Uso con teclado.** El sistema deberá permitir realizar con teclado las acciones principales: importar, seleccionar opciones, confirmar y avanzar. | Accesibilidad | H1 | Should | P | Completar una sesión sin usar el ratón. |
| RNF-014 | **Sin contenido académico fijo.** El sistema no deberá tener materias, unidades, temas ni etiquetas escritos en el código de la lógica del cuestionario; deben provenir de los datos. | Mantenibilidad | H1 | Must | U | Buscar en el código de la v1 etiquetas de dominio como «CPU» o «Pipeline»: 0 coincidencias. Los minijuegos existentes quedan fuera de v1. |
| RNF-015 | **Sin claves en el código.** El sistema no deberá incluir claves de API en el código fuente. | Seguridad | H1 | Must | D | Buscar claves en el repositorio: 0 coincidencias, y la clave anterior rotada. |

Volver a [requirements/index.md](index.md).
