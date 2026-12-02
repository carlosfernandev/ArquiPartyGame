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
- Botón principal cambia a «Siguiente» (o «Finalizar» en la última pregunta).

## 6. Navegación por teclado (`RNF-013`)

- Todo flujo principal (importar archivo o texto, pulsar «Estudiar ahora», elegir opciones, confirmar, avanzar y confirmar salida) es 100% operable sin ratón.
- **Foco visible:** Todos los elementos interactivos usan `:focus-visible` con anillo sólido de `2px` y desplazamiento `2px` en `#1D4ED8` (contraste `>= 3:1`).
- **Semántica ARIA:**
  - Pregunta única usa `role="radiogroup"` o inputs `<input type="radio">`.
  - Pregunta múltiple usa grupo de `<input type="checkbox">`.
  - Diálogo de confirmación de salida usa `role="dialog"` con `aria-modal="true"` y retorno de foco al cancelar.

Volver a [ui/index.md](index.md).
