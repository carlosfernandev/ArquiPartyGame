# ArquiPartyGame

Aplicación web ligera para estudiar con cuestionarios de opción única y múltiple a partir de archivos o texto JSON. Opera completamente en el navegador mediante **IndexedDB**, sin backend ni servicios externos en la v1.

> **Fuente de verdad técnica:** la documentación completa vive en [docs/index.md](docs/index.md).

## Inicio rápido

Requisitos: **Node.js** (v20+ recomendado) y **pnpm** (no usar `npm` ni `yarn`, el repositorio usa `pnpm-lock.yaml` y `pnpm-workspace.yaml`).

```bash
# 1. Instalar dependencias
pnpm install

# 2. Levantar entorno de desarrollo (http://localhost:3000)
pnpm dev

# 3. Verificar tipos y generar build de producción
pnpm build

# 4. Ejecutar análisis estático
pnpm lint
```

## Requisitos y alcance

El proyecto suma **50 requisitos funcionales (`RF-001`–`RF-050`)** y **15 no funcionales (`RNF-001`–`RNF-015`)**, divididos en dos hitos ([docs/requisitos/index.md](docs/requisitos/index.md)):

| Hito | Alcance | Requisitos | Prioridad |
|---|---|---|---|
| **H1 — Cuestionario instantáneo** | Importar JSON (archivo o texto), validar todo o nada, «Estudiar ahora», corrección con colores e íconos, puntaje parcial, resumen e historial sin contenido | 32 RF · 14 RNF | Urgente |
| **H2 — Bancos guardados y gestión** | Guardar bancos por materia/unidad/tema, editar/crear/eliminar preguntas, reemplazo atómico, filtros y rendimiento por categoría | 18 RF · 1 RNF | Posterior |

Restricciones clave de la v1:
- **100% local y offline:** sin backend, sin autenticación y sin integración con GitHub ([ADR-0001](docs/adr/0001-indexeddb-almacenamiento-local.md), [ADR-0002](docs/adr/0002-sin-github-como-almacen.md)).
- **Sin contenido académico fijo:** materias, unidades, temas y etiquetas provienen de los datos del usuario (`RNF-014`).
- **Sin claves en el código:** no se consumen APIs externas ni se embeben credenciales (`RNF-004`, `RNF-015`).

## Arquitectura

Stack base: **React 19 + TypeScript 5.9 + Vite 7 + Tailwind CSS v3**.

La arquitectura v1 ([docs/sdd/arquitectura.md](docs/sdd/arquitectura.md)) separa la lógica pura de dominio, la persistencia en IndexedDB y las pantallas para que **H1** funcione de forma autónoma:

| Capa | Ruta prevista | Responsabilidad |
|---|---|---|
| **Dominio puro** | `src/domain/` | Contratos (`tipos.ts`), validación JSON todo-o-nada (`validadorJson.ts`) y motor de sesión/puntaje (`motorCuestionario.ts`) |
| **Persistencia** | `src/storage/` | Inicialización IndexedDB `arquiparty-estudio` (`db.ts`) y repositorios (`resultadosRepo.ts`, `bancosRepo.ts`, `materiasRepo.ts`) |
| **Interfaz** | `src/features/` | Pantallas de `importacion/`, `cuestionario/`, `historial/` (H1) y `bancos/` (H2) |

```mermaid
flowchart LR
    Importar["Importar JSON (archivo o texto)"] --> Validar["Validación todo o nada (<= 10 MiB)"]
    Validar -- "Válido" --> VistaPrevia["Vista previa + «Estudiar ahora» (H1)"]
    VistaPrevia --> Sesion["Sesión activa (Única / Múltiple)"]
    Sesion -- "Finalizar" --> IndexedDB["Guardar en IndexedDB (resultados)"]
    IndexedDB --> Resumen["Resumen e Historial"]
```

> **Nota sobre código heredado:** el repositorio actual contiene minijuegos previos (`BoardGame`, `MazeGame`, `MemoryGame`, `RushGame` en `src/components/`) acoplados a Arquitectura de Computadoras y una integración previa en `src/utils/api.ts`; ambos quedan fuera de la v1 según el plan de saneamiento ([T-001](docs/tickets/T-001-saneamiento-y-base-indexeddb.md)).

## Configuración de ejemplo

La v1 **no requiere variables de entorno** ni configuración externa para ejecutarse.

- **Puerto de desarrollo:** configurado en `3000` dentro de [vite.config.ts](vite.config.ts) (`base: './'`, alias `@` → `./src`).
- **Variables locales opcionales:** si en el futuro se habilita alguna configuración de entorno local, usar un archivo `.env.local` (ignorado por Git mediante `*.local`; nunca usar `.env` plano para datos sensibles):

```dotenv
# Ejemplo de archivo .env.local (no requerido en la v1)
# VITE_APP_TITLE=ArquiParty
```

## Contratos principales

### 1. Contrato de importación JSON ([formato-json.md](docs/sdd/formato-json.md))

- **Límite de entrada:** `10 MiB` (`10_485_760` bytes) validado antes de `JSON.parse`.
- **Política:** validación en código (sin JSON Schema formal, [ADR-0005](docs/adr/0005-validacion-en-codigo-todo-o-nada.md)) **todo o nada**; si hay al menos un error, se listan todos (`preguntaIndex`, `campo`, `motivo`) y no se carga ninguna pregunta.
- **Raíz aceptada:** un arreglo `PreguntaEntrada[]` o un objeto `{ nombre?, materia?, preguntas: PreguntaEntrada[] }`.
- **Campos por pregunta:**
  - **Obligatorios:** `enunciado` (`string`), `opciones` (`string[]`, mínimo 2), `respuestaCorrecta` (`number[]` en base 0, mínimo 1, sin repetidos) y `justificacion` (`string`).
  - **Opcionales H1:** `tipo` (`'unica' | 'multiple'`, si se omite se deduce de `respuestaCorrecta.length`); cualquier `id` externo se ignora ([ADR-0004](docs/adr/0004-ids-asignados-por-el-sistema.md)); campos desconocidos se ignoran.
  - **Opcionales H2:** `unidad`, `tema`, `etiquetas` (`string[]`), `dificultad` (`'facil' | 'media' | 'dificil'`). En H1 se ignoran sin validar; en H2 se validan al guardar banco.

Ejemplo mínimo válido para cuestionario instantáneo (H1):

```json
[
  {
    "enunciado": "¿Qué componente ejecuta operaciones aritméticas y lógicas?",
    "opciones": ["ALU", "Caché L1", "Bus de direcciones"],
    "respuestaCorrecta": [0],
    "justificacion": "La Unidad Aritmético Lógica (ALU) realiza las operaciones aritméticas y lógicas."
  },
  {
    "enunciado": "¿Cuáles de las siguientes memorias son volátiles?",
    "opciones": ["RAM", "SSD", "Registros de CPU", "ROM"],
    "respuestaCorrecta": [0, 2],
    "justificacion": "RAM y registros pierden su contenido al interrumpir la alimentación."
  }
]
```

### 2. Contrato de almacenamiento en IndexedDB ([modelo-de-datos.md](docs/sdd/modelo-de-datos.md))

Base de datos `arquiparty-estudio` (versión `1`) con 4 object stores:

- **`resultados` (H1 + H2):** `id` autoincremental, `modo` (`'instantaneo' | 'banco'`), `nombreSesion`, `fecha` (ISO-8601), `totalPreguntas`, `puntajeTotal`, `porcentaje`. En `modo: 'instantaneo'` guarda solo `{ posicion, puntaje }[]` sin texto de preguntas; en `modo: 'banco'` guarda `bancoId`, snapshots y `{ preguntaId, unidad, tema, dificultad?, puntaje }[]`.
- **`materias` (H2):** `id`, `nombre`, `nombreNormalizado` (índice único).
- **`bancos` (H2):** `id`, `materiaId`, `nombre`, `nombreNormalizado` (índice único compuesto `[materiaId, nombreNormalizado]`), `totalPreguntas`.
- **`preguntas` (H2):** `id` asignado por IndexedDB, `bancoId`, `enunciado`, `opciones`, `respuestaCorrecta`, `tipo`, `justificacion`, `unidad`, `tema`, `etiquetas`, `dificultad?`.

## Índice de documentación

| Carpeta | Contenido | Entrada |
|---|---|---|
| **Producto** | Visión, alcance y glosario | [docs/producto/index.md](docs/producto/index.md) |
| **Requisitos** | 50 RF, 15 RNF y matriz de trazabilidad | [docs/requisitos/index.md](docs/requisitos/index.md) |
| **Diseño (SDD)** | Formato JSON, modelo de datos IndexedDB y arquitectura | [docs/sdd/index.md](docs/sdd/index.md) |
| **Decisiones (ADR)** | 5 decisiones arquitectónicas aprobadas | [docs/adr/index.md](docs/adr/index.md) |
| **Tickets** | Backlog de implementación (`T-001` a `T-011`) | [docs/tickets/index.md](docs/tickets/index.md) |
| **Interfaz (UI)** | Guía de estilo, paleta sólida y accesibilidad | [docs/ui/index.md](docs/ui/index.md) |
