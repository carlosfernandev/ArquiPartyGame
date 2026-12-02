# Documentación del proyecto

- **Estado:** borrador
- **Fecha:** 2026-12-02

Aplicación web ligera para estudiar con cuestionarios de opción única y múltiple a partir de JSON. Todo se guarda en el navegador. Esta carpeta es la fuente de verdad del proyecto; si el código y estos documentos se contradicen, se corrige uno de los dos y se registra en `adr/`.

## Cómo usar este índice (humanos y agentes)

1. Lee este archivo y el `index.md` de la carpeta que necesites.
2. Abre solo los archivos enlazados que sean relevantes para la tarea.
3. Cita siempre los IDs (`RF-001`, `ADR-0001`, `T-001`) al proponer o hacer cambios.

## Carpetas

| Carpeta | Contenido | Índice | Estado |
|---|---|---|---|
| `product/` | Visión, alcance y glosario | [product/index.md](product/index.md) | borrador |
| `requirements/` | Requisitos funcionales y no funcionales, trazabilidad | [requirements/index.md](requirements/index.md) | pendiente |
| `sdd/` | Diseño: modelo de datos, formato JSON, arquitectura | [sdd/index.md](sdd/index.md) | borrador |
| `adr/` | Decisiones de arquitectura | [adr/index.md](adr/index.md) | aprobado |
| `tickets/` | Backlog de trabajo derivado de los requisitos | [tickets/index.md](tickets/index.md) | borrador |
| `ui/` | Guía de estilo e interfaz | [ui/index.md](ui/index.md) | borrador |

## Estructura en arbol 

```
```
docs/
├── index.md                  ← punto de entrada: qué hay en cada carpeta
├── product/
│   ├── index.md
│   ├── vision-y-alcance.md   (qué es, para quién, qué queda fuera de v1)
│   └── glosario.md           (banco, cuestionario instantáneo, materia…)
├── requirements/
│   ├── index.md              (tabla de todos los RF/RNF con estado)
│   ├── rf-importacion.md
│   ├── rf-gestion-banco.md
│   ├── rf-cuestionario.md
│   ├── rf-historial.md
│   ├── rnf.md
│   └── trazabilidad.md       (RF → ticket → ADR → prueba)
├── sdd/
│   ├── index.md
│   ├── modelo-de-datos.md    (tablas de IndexedDB)
│   ├── formato-json.md       (contrato de importación)
│   └── arquitectura.md       (módulos, flujo de pantallas)
├── adr/
│   ├── index.md              (lista de decisiones con estado)
│   └── 0001-….md
├── tickets/
│   ├── index.md              (backlog con estado y RF asociado)
│   └── T-001-….md
└── ui/
    ├── index.md
    └── guia-de-estilo.md     (tu criterio visual y las ideas accesibles)
```
```

## Convenciones

- **Idioma:** español en toda la documentación y en los textos de la interfaz.
- **Cabecera mínima** en cada archivo: título, `Estado` y `Fecha`.
- **Estados:** `borrador` · `aprobado` · `obsoleto`. En los índices también se usa `pendiente` para documentos que aún no existen.
- **IDs estables:** `RF-###`, `RNF-###`, `ADR-####`, `T-###`. Un ID nunca se reutiliza.
- **Un archivo por tema**, no uno por requisito.
- **Cada carpeta tiene un `index.md`** con una tabla: enlace, resumen de una línea y estado. Al crear o cambiar un archivo, se actualiza su índice.
