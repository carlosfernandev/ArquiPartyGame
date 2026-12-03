# Guía de estilo e interfaz accesible

- **Estado:** borrador
- **Fecha:** 2026-12-02

Criterios visuales, paleta, tipografía, componentes y reglas de accesibilidad para la v1. Todo texto de interfaz debe estar en español (`RNF-007`).

**Trazabilidad:** `RF-032` a `RF-043`, `RNF-007` a `RNF-013`.

## 1. Principios visuales

- **Sobriedad y foco de estudio:** Interfaz limpia sin animaciones distractoras, brillos neón ni gradientes decorativos (`RNF-009`, `RNF-010`).
- **Jerarquía clara:** Una acción principal por pantalla (ej. «Estudiar ahora» en vista previa; «Confirmar» y luego «Siguiente»/«Finalizar» en sesión).
- **Accesible por diseño:** Contraste WCAG 2.1 AA, redundancia de color + ícono + texto y navegación completa por teclado (`RNF-011`, `RNF-012`, `RNF-013`).

## 2. Tipografía (`RNF-008`)

- **Familia:** `sans-serif` limpia, moderna y neutra (`"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`).
- **Carga:** Inter se solicita desde Google Fonts con `display=swap`; si no hay red, se usa el stack de sistema sin bloquear el render.
- **Prohibición estricta:** No usar cursiva (`font-style: italic` ni etiquetas `<em>` con cursiva) en ningún texto de la aplicación.
- **Escala base:**
  - Título de pantalla: `24px` (`1.5rem`), peso `700`.
  - Enunciado de pregunta: `18px`–`20px` (`1.125rem`–`1.25rem`), peso `600`, interlineado `1.5`.
  - Texto de opciones y cuerpo: `16px` (`1rem`), peso `400`–`500`, interlineado `1.5`.
  - Metadatos / etiquetas («Selecciona una», «3 de 20»): `14px` (`0.875rem`), peso `500`.

## 3. Paleta de colores sólidos (`RNF-010`, `RNF-011`)

Todos los colores son **sólidos** (sin tonos fosforescentes ni transparencias que reduzcan contraste) y cumplen **WCAG 2.1 AA** (`>= 4,5:1` en texto normal; `>= 3:1` en bordes e íconos).

| Rol | Hexadecimal | Uso | Contraste verificado |
|---|---|---|---|
| Fondo principal | `#F8FAFC` | Lienzo general | Base clara |
| Fondo de barra lateral | `#EEF2F7` | Barra lateral de escritorio y cajón móvil | `15,9:1` con texto principal; `6,7:1` con texto secundario |
| Superficie / tarjeta | `#FFFFFF` | Tarjetas de pregunta, modales | `17,8:1` con texto principal |
| Borde neutro | `#CBD5E1` | Contorno de tarjetas y opciones | `>= 3:1` con foco activo `#1E293B` |
| Texto principal | `#0F172A` | Enunciados, opciones, títulos | `17,8:1` sobre `#FFFFFF` |
| Texto secundario | `#475569` | Progreso, subtítulos | `7,5:1` sobre `#FFFFFF` |
| Acción primaria | `#1D4ED8` | Botón «Estudiar ahora», «Confirmar», «Siguiente» | `6,7:1` con texto `#FFFFFF` |
| Correcto (sólido) | `#15803D` | Borde/insignia de opción correcta | `5,1:1` con texto `#FFFFFF` |
| Correcto (fondo tarjeta) | `#DCFCE7` | Fondo de opción correcta (`#14532D` texto) | `9,3:1` (`#14532D` sobre `#DCFCE7`) |
| Incorrecto (sólido) | `#B91C1C` | Borde/insignia de opción incorrecta | `6,4:1` con texto `#FFFFFF` |
| Incorrecto (fondo tarjeta) | `#FEE2E2` | Fondo de opción incorrecta (`#7F1D1D` texto) | `8,5:1` (`#7F1D1D` sobre `#FEE2E2`) |

## 4. Forma y trazo (`RNF-009`)

- **Contenedores / tarjetas:** `border-radius: 16px` (`rounded-2xl`), borde sólido `1px` (`#CBD5E1`), sin sombras pesadas.
- **Botones y opciones de respuesta:** `border-radius: 12px` (`rounded-xl`), borde sólido `2px` en estado seleccionable para distinguir claramente selección y corrección.
- **Insignias de letra (`A`, `B`, `C`...) y estado:** `border-radius: 8px` (`rounded-lg`).

## 5. Criterios de componentes clave (H1)

### 5.1 Opción de respuesta (`RF-032`, `RF-034`, `RF-036`, `RF-038`, `RNF-012`)

- Muestra siempre: letra (`A`, `B`, `C`...) + texto de la opción + control visual (`radio` en única, `checkbox` en múltiple).
- **Regla de pintado tras confirmar (`RF-038`):**
  - **Respuesta correcta:** solo la(s) opción(es) seleccionada(s) se pintan en verde (`#DCFCE7` / borde `#15803D`).
  - **Respuesta incorrecta:** la(s) opción(es) seleccionada(s) erróneamente se pintan en rojo (`#FEE2E2` / borde `#B91C1C`) y **todas** las opciones correctas en verde (`#DCFCE7` / borde `#15803D`).
- **Redundancia accesible (`RNF-012`):** Cada opción marcada tras confirmar incluye ícono (`✓` o `✕`) y etiqueta visible («Correcta» / «Incorrecta») para que no dependa solo del color.
- **Bloqueo (`RF-036`):** Tras confirmar, los controles quedan en estado no interactivo (`disabled` / `aria-disabled="true"`).

### 5.2 Cabecera y acciones de sesión (`RF-032`, `RF-033`, `RF-035`, `RF-039`, `RF-041`, `RF-043`)

- Cabecera con posición (`3 de 20`), etiqueta de tipo («Selecciona una» o «Selecciona todas las correctas») y botón secundario «Salir» (abre diálogo de confirmación).
- Botón «Confirmar» deshabilitado mientras `seleccion.length === 0`.
- Bloque de justificación oculto antes de confirmar; aparece inmediatamente debajo al confirmar con encabezado «Justificación».
- **Escritorio (>= 1024 px):** la pregunta y las opciones ocupan la columna izquierda; el veredicto y la justificación aparecen en una columna derecha fija, sin desplazar las opciones. Barra de progreso bajo la cabecera y atajos visibles en el pie.
- **Modo amplio:** el botón «Vista amplia» de la cabecera expande el contenedor hasta `1600px`, agranda el enunciado y ensancha la columna de veredicto. La preferencia se conserva en `localStorage` (`arquiparty-sesion-vista-amplia`). No se muestra por debajo de `1024px`, donde el ancho ya es completo.
- Botón principal cambia a «Siguiente» (o «Finalizar» en la última pregunta).

### 5.3 Importación (`RF-001`, `RF-002`, `RF-005`, `RF-015`)

- Dos pestañas con `role="tablist"`: «Subir archivo» y «Pegar texto». Cada pestaña es un `role="tab"` con `aria-selected`, `aria-controls` y tabindex móvil (roving tabindex); `←`/`→` alternan y mueven el foco.
- **«Subir archivo»:** zona de arrastre con borde discontinuo, botón «Elegir archivo» y nombre del archivo seleccionado. Solo se acepta `.json` de hasta 10 MiB.
- **«Pegar texto»:** área `textarea` monoespaciada con el ejemplo de estructura JSON.
- Una sola acción primaria «Cargar preguntas»; la validación es todo o nada y solo ocurre al pulsarla (no al seleccionar el archivo).
- **Escritorio (>= 1024 px):** dos columnas; a la izquierda la entrada de datos, a la derecha el resultado. La columna derecha muestra la lista de errores si la validación falla, la vista previa si hay preguntas cargadas, o un marcador de posición si aún no se intentó cargar.
- **Vista previa:** resumen de preguntas válidas, casillas de orden aleatorio, lista editable (editar/eliminar/nueva) y acciones «Estudiar ahora» y «Guardar como banco» al pie.

### 5.4 Banco abierto (`RF-016`, `RF-019` a `RF-026`, `RF-028` a `RF-031`)

- **Ruta:** migaja «Materia › Unidad» donde la materia vuelve al listado de bancos guardados.
- **Cabecera:** nombre del banco, etiquetas con total de preguntas, última modificación y último resultado. A la derecha: «Configurar sesión» (secundario), «Estudiar» (primario) y un menú nativo `<details>` «Más acciones» con «Exportar JSON» y «Eliminar banco».
- **Opciones rápidas:** casillas de orden aleatorio de preguntas y de opciones. Los filtros por unidad, tema, dificultad y etiquetas viven en «Configurar sesión», que hereda las casillas marcadas.
- **Pestañas:** «Preguntas (N)» y «Resultados (N)» con `role="tablist"` y navegación por flechas. La tabla de preguntas muestra número, enunciado, tema, dificultad, tipo y acciones de editar/eliminar por fila; la edición abre el formulario de pregunta y el borrado pide confirmación. La pestaña de resultados lista las sesiones de ese banco.
- **Eliminar la última pregunta:** el botón de borrado se deshabilita; un banco conserva siempre al menos una pregunta.

### 5.5 Historial y rendimiento (`RF-044`, `RF-047` a `RF-049`)

- **Filtros:** materia y período (todo, 30 o 90 días) en una tarjeta sobre el contenido, con contador «N de M sesiones» y «Limpiar filtros». Filtrar por materia oculta las sesiones instantáneas, porque no guardan materia; se avisa en el propio panel.
- **Escritorio (>= 1024 px):** «Puntaje por sesión» y «Resumen» comparten una fila de dos columnas; debajo, a ancho completo, «Rendimiento por categoría» y la tabla de sesiones.
- **Tabla de sesiones:** columnas Sesión, Modo, Puntaje, Fecha y Detalle. Solo las sesiones de banco ofrecen «Ver detalle», que despliega el puntaje por pregunta.
- **Resumen:** sesiones contabilizadas, promedio de acierto, mejor sesión y última sesión. Las sesiones instantáneas cuentan para el puntaje pero no para el rendimiento por categoría.

### 5.6 Ayuda (`RF-001` a `RF-014`, `RF-016`, `RF-037`)

- **Acceso:** botón «Ayuda» con icono en el pie de la barra lateral, debajo de «Historial». Entra como una pantalla más del lienzo (no es un modal) para que se pueda enlazar y desplazar con comodidad.
- **Índice:** navegación «En esta página» con anclas a las seis secciones, en dos columnas desde `sm`.
- **«Un JSON, dos caminos»:** tarjetas lado a lado que explican «Estudiar ahora» (instantáneo, no conserva preguntas) y «Guardar como banco» (conserva, permite editar y exportar), cada una con un botón a la pantalla correspondiente.
- **«Estructura del JSON»:** dos ejemplos (arreglo directo y objeto con `nombre`, `materia` y `preguntas`), tabla de campos con tipo, obligatoriedad y detalle, y aviso destacado de que `respuestaCorrecta` usa índices base 0.
- **«Si algo falla»:** los mensajes de validación más comunes con qué revisar en cada caso. La validación es todo o nada.
- **«Cómo usar el sistema»:** recorrido numerado de seis pasos (importar, previsualizar, elegir destino, responder, historial, bancos) y recordatorio de que todo vive en el navegador.
- **«Preguntas frecuentes»:** acordeones con `<details>`/`<summary>` nativos, sin estado propio, sobre instantáneo vs. banco, reimportación de un banco exportado, puntaje, límite de 50 preguntas con orden aleatorio y persistencia local.

## 6. Estructura de escritorio (>= 1024 px)

- **Barra lateral:** `280px`, colapsable, con fondo `#EEF2F7`. Agrupa los bancos en «Hoy», «Esta semana» y «Anteriores», con búsqueda y orden por modificación o creación. El pie fija el acceso a «Bancos guardados», «Historial» y «Ayuda».
- **Lienzo:** una sola vista a la vez (inicio, banco, sesión, historial o ayuda), con ancho de lectura máximo de `880px` centrado.
- **Modo enfoque:** durante una sesión se oculta la barra lateral.
- **Menos de 1024 px:** la barra lateral pasa a un cajón con fondo atenuado y se conserva la navegación por teclado (`Esc` cierra y devuelve el foco al botón de menú).

## 7. Navegación por teclado (`RNF-013`)

- Todo flujo principal (importar archivo o texto, pulsar «Estudiar ahora», elegir opciones, confirmar, avanzar y confirmar salida) es 100% operable sin ratón.
- **Atajos de sesión:** `1`–`9` marcan la opción correspondiente (hasta la cantidad de opciones de la pregunta), `Enter` confirma o avanza y `Esc` abre (o cierra) el diálogo de salida. Con el foco en un botón, `Enter` respeta la activación nativa.
- **Diálogo de salida:** atrapa el foco con `Tab`/`Shift+Tab`, enfoca «Continuar estudiando» al abrirse y devuelve el foco a «Salir» al cerrarse.
- **Foco visible:** Todos los elementos interactivos usan `:focus-visible` con anillo sólido de `2px` y desplazamiento `2px` en `#1D4ED8` (contraste `>= 3:1`).
- **Semántica ARIA:**
  - Pregunta única usa `role="radiogroup"` o inputs `<input type="radio">`.
  - Pregunta múltiple usa grupo de `<input type="checkbox">`.
  - Diálogo de confirmación de salida usa `role="dialog"` con `aria-modal="true"` y retorno de foco al cancelar.
  - Pestañas de importación y del banco abierto usan `role="tablist"` / `role="tab"` / `role="tabpanel"` con `aria-selected` y navegación por flechas.

Volver a [ui/index.md](index.md).
