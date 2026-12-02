# Formato JSON de importación

- **Estado:** borrador
- **Fecha:** 2026-12-02

Contrato de entrada para importar preguntas por archivo o texto pegado y formato de exportación en v1. No utiliza JSON Schema formal: la validación se implementa en código con rechazo todo o nada (`RF-005`).

**Trazabilidad:** `RF-001` a `RF-014`, `RF-026`, `RNF-001`, `RNF-014`.

## 1. Límites previos al parseo

1. **Tamaño máximo (`RF-003`):** `10 MiB` exactos (`10 * 1024 * 1024 = 10_485_760` bytes). Se verifica sobre `file.size` (archivo) o el tamaño en bytes UTF-8 del texto pegado **antes** de ejecutar `JSON.parse`. Si se supera, se rechaza de inmediato.
2. **Sintaxis (`RF-004`):** Si `JSON.parse` lanza `SyntaxError`, se informa el mensaje y la posición aproximada (línea/columna o desplazamiento de carácter) sin cargar ninguna pregunta.

## 2. Estructuras raíz aceptadas (`RF-008`)

El parser acepta exactamente dos formas de raíz:

1. **Arreglo directo:** `PreguntaEntrada[]` con al menos 1 elemento.
2. **Objeto contenedor:**
   - `preguntas` *(obligatorio)*: `PreguntaEntrada[]` con al menos 1 elemento.
   - `nombre` *(opcional)*: `string` sugerido como nombre de la sesión instantánea (`RF-045`) o del banco al guardar (`RF-019`).
   - `materia` *(opcional)*: `string` sugerido como materia al guardar el banco (`RF-020`).

Cualquier otro tipo en la raíz (primitivo, `null`, arreglo vacío u objeto sin `preguntas` no vacío) produce error de validación.

## 3. Estructura de cada pregunta

| Campo | Tipo | Obligatorio | Regla de validación | Hito |
|---|---|---|---|---|
| `enunciado` | `string` | Sí (`RF-007`) | Texto no vacío tras `.trim()` | H1 / H2 |
| `opciones` | `string[]` | Sí (`RF-007`) | Arreglo con `length >= 2`; cada elemento `string` no vacío tras `.trim()` | H1 / H2 |
| `respuestaCorrecta` | `number[]` | Sí (`RF-007`) | Arreglo con `length >= 1` de enteros en rango `0 <= idx < opciones.length`, sin repetidos | H1 / H2 |
| `justificacion` | `string` | Sí (`RF-007`) | Texto no vacío tras `.trim()` | H1 / H2 |
| `id` | cualquiera | No (`RF-009`) | Se **ignora** siempre; el sistema asigna un ID numérico propio | H1 / H2 |
| `tipo` | `'unica' \| 'multiple'` | No (`RF-010`, `RF-011`) | Si se omite, se deduce: `1` correcta → `'unica'`, `>= 2` → `'multiple'`. Si viene, debe coincidir con la cantidad de correctas | H1 / H2 |
| `unidad` | `string` | No (`RF-012`, `RF-013`) | H1: se ignora sin validar. H2 (al guardar): si existe, debe ser `string` no vacío | H2 |
| `tema` | `string` | No (`RF-012`, `RF-013`) | H1: se ignora sin validar. H2 (al guardar): si existe, debe ser `string` no vacío | H2 |
| `etiquetas` | `string[]` | No (`RF-012`, `RF-013`) | H1: se ignora sin validar. H2 (al guardar): si existe, arreglo de `string` no vacíos | H2 |
| `dificultad` | `'facil' \| 'media' \| 'dificil'` | No (`RF-012`, `RF-013`) | H1: se ignora sin validar. H2 (al guardar): si existe, debe pertenecer a los 3 valores exactos | H2 |
| *(otros)* | cualquiera | No (`RF-014`) | Campos desconocidos se ignoran sin error | H1 / H2 |

> **Nota sobre índices de `respuestaCorrecta`:** El contrato adopta **base 0** (`0` corresponde a la primera opción, que la interfaz muestra como `A`). Si el equipo decide usar base 1 en el archivo de entrada, solo requiere ajustar el rango y el desplazamiento en el validador.

## 4. Diferencia de validación entre H1 y H2

| Contexto | Qué se valida | Comportamiento con `unidad`, `tema`, `etiquetas`, `dificultad` |
|---|---|---|
| **H1 — Importar / Estudiar ahora** | Tamaño, sintaxis JSON, raíz, campos obligatorios y coherencia de `tipo` (si existe) | Se **ignoran sin validar** (`RF-013`), para que un metadato incompleto nunca bloquee el estudio inmediato (`RF-027`) |
| **H2 — Guardar banco / Editar pregunta** | Todo lo anterior más tipos/valores de campos opcionales si están presentes | Se **validan** (`RF-012`). Además, `RF-020` exige materia, unidad y tema completos antes de confirmar el guardado |

## 5. Informe de errores y validación todo o nada (`RF-005`, `RF-006`)

- El validador recorre **todas** las preguntas de la entrada sin detenerse en el primer error.
- Cada error se representa como:

```ts
export interface ErrorValidacionJson {
  preguntaIndex: number | null; // 1-based para mostrar al usuario; null si es error de raíz
  campo: string;                // ej. "enunciado", "respuestaCorrecta", "raiz"
  motivo: string;               // descripción clara en español
}
```

- Si `errores.length > 0`, el resultado de la importación se descarta por completo (0 preguntas cargadas) y la interfaz lista todos los errores encontrados.

## 6. Ejemplos

### Ejemplo mínimo válido (H1 — Cuestionario instantáneo)

```json
[
  {
    "enunciado": "¿Qué componente realiza operaciones aritméticas y lógicas?",
    "opciones": ["ALU", "Caché L1", "Bus de direcciones"],
    "respuestaCorrecta": [0],
    "justificacion": "La Unidad Aritmético Lógica (ALU) ejecuta las operaciones aritméticas y lógicas."
  },
  {
    "enunciado": "¿Cuáles de las siguientes son memorias volátiles?",
    "opciones": ["RAM", "SSD", "Registros de CPU", "ROM"],
    "respuestaCorrecta": [0, 2],
    "justificacion": "Tanto la RAM como los registros pierden su contenido al cortar la energía."
  }
]
```

### Ejemplo completo con metadatos sugeridos (H2 — Banco guardado)

```json
{
  "nombre": "Parcial 1 — Repaso",
  "materia": "Arquitectura de Computadores",
  "preguntas": [
    {
      "enunciado": "¿Qué ventaja aporta la caché L1 integrada en el núcleo?",
      "opciones": ["Menor latencia de acceso", "Mayor capacidad que la RAM", "Elimina la necesidad de registros"],
      "respuestaCorrecta": [0],
      "tipo": "unica",
      "justificacion": "Su cercanía física al núcleo reduce drásticamente los ciclos de espera.",
      "unidad": "Unidad 1",
      "tema": "Jerarquía de memoria",
      "etiquetas": ["cache", "rendimiento"],
      "dificultad": "facil"
    }
  ]
}
```

Volver a [sdd/index.md](index.md).
