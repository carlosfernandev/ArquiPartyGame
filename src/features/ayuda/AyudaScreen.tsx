import {
  AlertCircle,
  ArrowRight,
  ChevronDown,
  FileJson,
  FolderPlus,
  Keyboard,
  Play,
} from 'lucide-react';
import type { PantallaPrincipal } from '@/features/shell/AppShell';

interface AyudaScreenProps {
  onNavegar: (pantalla: PantallaPrincipal) => void;
}

const SECCIONES = [
  { id: 'dos-formas', titulo: 'Un JSON, dos caminos' },
  { id: 'estructura', titulo: 'Estructura del JSON' },
  { id: 'errores', titulo: 'Si algo falla' },
  { id: 'uso', titulo: 'Cómo usar el sistema' },
  { id: 'atajos', titulo: 'Atajos de teclado' },
  { id: 'faq', titulo: 'Preguntas frecuentes' },
];

const CAMPOS = [
  {
    campo: 'enunciado',
    tipo: 'texto',
    obligatorio: 'Sí',
    detalle: 'La pregunta. Debe tener contenido.',
  },
  {
    campo: 'opciones',
    tipo: 'texto[]',
    obligatorio: 'Sí',
    detalle: 'Al menos 2 opciones, ninguna vacía.',
  },
  {
    campo: 'respuestaCorrecta',
    tipo: 'número[]',
    obligatorio: 'Sí',
    detalle: 'Índices en base 0, sin repetir y dentro del rango de opciones.',
  },
  {
    campo: 'justificacion',
    tipo: 'texto',
    obligatorio: 'Sí',
    detalle: 'Explicación que aparece al confirmar la respuesta.',
  },
  {
    campo: 'tipo',
    tipo: '"unica" o "multiple"',
    obligatorio: 'No',
    detalle:
      'Si se omite, se deduce: 1 correcta es única y 2 o más es múltiple.',
  },
  {
    campo: 'unidad / tema',
    tipo: 'texto',
    obligatorio: 'Al guardar',
    detalle:
      'Opcionales para estudiar al instante; obligatorios para guardar un banco.',
  },
  {
    campo: 'etiquetas',
    tipo: 'texto[]',
    obligatorio: 'No',
    detalle: 'Se usan para filtrar sesiones de un banco.',
  },
  {
    campo: 'dificultad',
    tipo: '"facil", "media" o "dificil"',
    obligatorio: 'No',
    detalle: 'Se usa para filtrar sesiones de un banco.',
  },
  {
    campo: 'id',
    tipo: 'cualquiera',
    obligatorio: 'No',
    detalle: 'Se ignora: el sistema asigna su propio identificador.',
  },
];

const ERRORES = [
  {
    mensaje: 'Se esperaba un arreglo de preguntas',
    revision:
      'La raíz del JSON debe ser un arreglo o un objeto con la clave «preguntas».',
  },
  {
    mensaje: 'Debe incluir al menos 2 opciones',
    revision: 'Agrega opciones hasta tener dos o más, todas con texto.',
  },
  {
    mensaje: 'respuestaCorrecta fuera de rango',
    revision:
      'Los índices empiezan en 0 y deben ser menores que la cantidad de opciones.',
  },
  {
    mensaje: 'El tipo no coincide con las respuestas correctas',
    revision:
      'Quita el campo «tipo» para que se deduzca, o ajusta las correctas.',
  },
  {
    mensaje: 'El archivo supera el límite de 10 MiB',
    revision:
      'Divide el contenido en más de un archivo o pega solo lo necesario.',
  },
  {
    mensaje: 'Hay preguntas sin unidad o sin tema',
    revision:
      'Al guardar un banco, agrega esos campos en el JSON o indica una unidad y un tema comunes en el diálogo.',
  },
  {
    mensaje: 'JSON inválido: línea y columna',
    revision: 'Revisa comas, comillas y corchetes en la posición que indica.',
  },
];

const PREGUNTAS_FRECUENTES = [
  {
    pregunta: '¿Necesito guardar un banco para poder estudiar?',
    respuesta:
      'No. Después de cargar el JSON puedes pulsar «Estudiar ahora» y empezar en el momento. El banco es opcional y sirve para conservar las preguntas y repetir la sesión cuando quieras.',
  },
  {
    pregunta: '¿Se guardan las preguntas de un cuestionario instantáneo?',
    respuesta:
      'No. Del cuestionario instantáneo solo queda el resultado en el historial. Si quieres conservar las preguntas, usa «Guardar como banco» en la vista previa.',
  },
  {
    pregunta: '¿Puedo usar el mismo JSON para las dos cosas?',
    respuesta:
      'Sí. Importas una vez y la vista previa ofrece «Estudiar ahora» y «Guardar como banco». No hace falta volver a cargar el archivo, y puedes guardar el banco después de estudiar.',
  },
  {
    pregunta: '¿Puedo volver a importar un banco exportado?',
    respuesta:
      'Sí. «Exportar JSON» genera un archivo con el mismo formato de importación: nombre, materia y preguntas con sus metadatos. Se puede volver a cargar tal cual.',
  },
  {
    pregunta: '¿Cómo se calcula el puntaje?',
    respuesta:
      'En preguntas de respuesta única: 1 punto si aciertas, 0 si no. En preguntas de varias correctas se exige marcar todas las correctas y ninguna incorrecta para darla por correcta; el puntaje es parcial, (aciertos − errores) dividido entre el total de correctas, y nunca es negativo.',
  },
  {
    pregunta: '¿Cuántas preguntas puede tener una sesión?',
    respuesta:
      'Todas las preguntas del archivo. Si activas el orden aleatorio, se usan como máximo 50 preguntas elegidas al azar; el resto queda afuera de esa sesión.',
  },
  {
    pregunta: '¿Puedo corregir una pregunta después de guardar el banco?',
    respuesta:
      'Sí. Abre el banco desde la barra lateral y usa el botón de editar de cada fila. También puedes eliminar preguntas, agregar nuevas y exportar el banco actualizado.',
  },
  {
    pregunta: '¿Dónde se guardan mis bancos e historial?',
    respuesta:
      'En este navegador, en una base de datos local. No hay cuenta ni sincronización entre dispositivos: si borras los datos del sitio, se pierden los bancos y el historial.',
  },
];

export function AyudaScreen({ onNavegar }: AyudaScreenProps) {
  return (
    <div className="text-[#0F172A]">
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-[#0F172A]">Ayuda</h1>
        <p className="mt-1 text-sm text-[#475569]">
          Cómo importar preguntas, cómo se arma el JSON y cómo aprovechar
          bancos, sesiones e historial.
        </p>
      </header>

      <nav
        aria-label="En esta página"
        className="mb-6 rounded-2xl border border-[#CBD5E1] bg-white p-4"
      >
        <h2 className="text-sm font-semibold text-[#475569]">En esta página</h2>
        <ul className="mt-2 grid gap-2 sm:grid-cols-2">
          {SECCIONES.map((seccion) => (
            <li key={seccion.id}>
              <a
                href={`#${seccion.id}`}
                className="inline-flex items-center gap-1.5 rounded text-sm font-medium text-[#1D4ED8] underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
              >
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                {seccion.titulo}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="space-y-6">
        <section
          id="dos-formas"
          aria-labelledby="dos-formas-titulo"
          className="scroll-mt-6 rounded-2xl border border-[#CBD5E1] bg-white p-6"
        >
          <h2
            id="dos-formas-titulo"
            className="text-lg font-bold text-[#0F172A]"
          >
            Un JSON, dos caminos
          </h2>
          <p className="mt-1 text-sm text-[#475569]">
            Importar no es solo para cuestionarios instantáneos. La misma
            importación puede convertirse en un banco guardado. Cargas el
            archivo una vez y después eliges qué hacer con la vista previa.
          </p>

          <div className="mt-4 grid gap-4 lg:grid-cols-2">
            <div className="flex flex-col rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] p-4">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#1D4ED8] text-white">
                  <Play className="h-4 w-4" aria-hidden="true" />
                </span>
                <h3 className="text-base font-semibold text-[#0F172A]">
                  Estudiar ahora (instantáneo)
                </h3>
              </div>
              <ul className="mt-3 flex-1 space-y-2 text-sm text-[#475569]">
                <li>Importas el JSON y pulsas «Estudiar ahora».</li>
                <li>No crea un banco: las preguntas no quedan listadas.</li>
                <li>El resultado sí queda en el historial.</li>
                <li>
                  Ideal para repasar un archivo suelto o hacer una prueba
                  rápida.
                </li>
              </ul>
              <button
                type="button"
                onClick={() => onNavegar('importacion')}
                className="mt-4 inline-flex items-center justify-center gap-2 rounded-xl border border-[#CBD5E1] bg-white px-4 py-2 text-sm font-medium text-[#0F172A] transition hover:bg-[#F1F5F9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
              >
                Ir a importar
              </button>
            </div>

            <div className="flex flex-col rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] p-4">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#14532D] text-white">
                  <FolderPlus className="h-4 w-4" aria-hidden="true" />
                </span>
                <h3 className="text-base font-semibold text-[#0F172A]">
                  Guardar como banco
                </h3>
              </div>
              <ul className="mt-3 flex-1 space-y-2 text-sm text-[#475569]">
                <li>Importas el JSON y pulsas «Guardar como banco».</li>
                <li>
                  Eliges o creas la materia y, si falta, una unidad y un tema
                  comunes.
                </li>
                <li>
                  Queda en la barra lateral para estudiarlo, editarlo,
                  exportarlo y ver sus resultados.
                </li>
                <li>Ideal para el material de la cursada.</li>
              </ul>
              <button
                type="button"
                onClick={() => onNavegar('bancos')}
                className="mt-4 inline-flex items-center justify-center gap-2 rounded-xl border border-[#CBD5E1] bg-white px-4 py-2 text-sm font-medium text-[#0F172A] transition hover:bg-[#F1F5F9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
              >
                Ver bancos guardados
              </button>
            </div>
          </div>
        </section>

        <section
          id="estructura"
          aria-labelledby="estructura-titulo"
          className="scroll-mt-6 rounded-2xl border border-[#CBD5E1] bg-white p-6"
        >
          <h2
            id="estructura-titulo"
            className="flex items-center gap-2 text-lg font-bold text-[#0F172A]"
          >
            <FileJson className="h-5 w-5 text-[#1D4ED8]" aria-hidden="true" />
            Estructura del JSON
          </h2>
          <p className="mt-1 text-sm text-[#475569]">
            Se aceptan dos formas de raíz. El límite de tamaño es de 10 MiB y la
            validación es todo o nada: si una pregunta falla, no se carga
            ninguna.
          </p>

          <div className="mt-4 space-y-4">
            <div>
              <h3 className="text-sm font-semibold text-[#0F172A]">
                Arreglo directo (mínimo)
              </h3>
              <pre className="mt-2 overflow-x-auto rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] p-4 font-mono text-xs leading-relaxed text-[#0F172A]">
                <code>{`[
  {
    "enunciado": "¿Qué componente realiza operaciones aritméticas y lógicas?",
    "opciones": ["ALU", "Caché L1", "Bus de direcciones"],
    "respuestaCorrecta": [0],
    "justificacion": "La ALU ejecuta las operaciones aritméticas y lógicas."
  }
]`}</code>
              </pre>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-[#0F172A]">
                Objeto con metadatos (recomendado para bancos)
              </h3>
              <pre className="mt-2 overflow-x-auto rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] p-4 font-mono text-xs leading-relaxed text-[#0F172A]">
                <code>{`{
  "nombre": "Parcial 1 — Repaso",
  "materia": "Arquitectura de Computadores",
  "preguntas": [
    {
      "enunciado": "¿Qué ventaja aporta la caché L1 integrada en el núcleo?",
      "opciones": [
        "Menor latencia de acceso",
        "Más capacidad que la RAM",
        "Reemplaza a los registros"
      ],
      "respuestaCorrecta": [0],
      "tipo": "unica",
      "justificacion": "Su cercanía al núcleo reduce los ciclos de espera.",
      "unidad": "Unidad 1",
      "tema": "Jerarquía de memoria",
      "etiquetas": ["cache", "rendimiento"],
      "dificultad": "facil"
    }
  ]
}`}</code>
              </pre>
              <p className="mt-2 text-xs text-[#475569]">
                «nombre» y «materia» son sugerencias: se usan para proponer el
                nombre de la sesión o del banco al guardarlo.
              </p>
            </div>
          </div>

          <div className="mt-5 overflow-x-auto rounded-xl border border-[#CBD5E1]">
            <table className="w-full min-w-[560px] border-collapse text-left text-sm">
              <thead className="bg-[#F1F5F9] text-xs font-semibold text-[#475569]">
                <tr>
                  <th scope="col" className="px-3 py-2.5">
                    Campo
                  </th>
                  <th scope="col" className="px-3 py-2.5">
                    Tipo
                  </th>
                  <th scope="col" className="px-3 py-2.5">
                    ¿Obligatorio?
                  </th>
                  <th scope="col" className="px-3 py-2.5">
                    Detalle
                  </th>
                </tr>
              </thead>
              <tbody>
                {CAMPOS.map((fila) => (
                  <tr
                    key={fila.campo}
                    className="border-t border-[#E2E8F0] align-top"
                  >
                    <th
                      scope="row"
                      className="px-3 py-2.5 font-mono text-xs font-semibold text-[#0F172A]"
                    >
                      {fila.campo}
                    </th>
                    <td className="px-3 py-2.5 font-mono text-xs text-[#475569]">
                      {fila.tipo}
                    </td>
                    <td className="px-3 py-2.5 text-[#475569]">
                      {fila.obligatorio}
                    </td>
                    <td className="px-3 py-2.5 text-[#475569]">
                      {fila.detalle}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-4 rounded-xl border-2 border-[#1D4ED8] bg-[#EFF6FF] p-4 text-sm text-[#1E40AF]">
            <p className="font-semibold">Los índices empiezan en 0</p>
            <p className="mt-1">
              En <code className="font-mono">respuestaCorrecta</code>, el
              índice <code className="font-mono">0</code> es la primera opción
              (la que la interfaz muestra como <code className="font-mono">A</code>
              ). Por ejemplo, <code className="font-mono">[0, 2]</code> marca la
              primera y la tercera opción.
            </p>
          </div>
        </section>

        <section
          id="errores"
          aria-labelledby="errores-titulo"
          className="scroll-mt-6 rounded-2xl border border-[#CBD5E1] bg-white p-6"
        >
          <h2
            id="errores-titulo"
            className="flex items-center gap-2 text-lg font-bold text-[#0F172A]"
          >
            <AlertCircle className="h-5 w-5 text-[#B91C1C]" aria-hidden="true" />
            Si algo falla
          </h2>
          <p className="mt-1 text-sm text-[#475569]">
            La pantalla de importación lista todos los problemas encontrados y
            no carga nada hasta que el JSON esté completo. Estos son los
            mensajes más comunes:
          </p>

          <div className="mt-4 space-y-3">
            {ERRORES.map((item) => (
              <div
                key={item.mensaje}
                className="rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] p-3"
              >
                <p className="text-sm font-semibold text-[#7F1D1D]">
                  {item.mensaje}
                </p>
                <p className="mt-0.5 text-sm text-[#475569]">{item.revision}</p>
              </div>
            ))}
          </div>
        </section>

        <section
          id="uso"
          aria-labelledby="uso-titulo"
          className="scroll-mt-6 rounded-2xl border border-[#CBD5E1] bg-white p-6"
        >
          <h2 id="uso-titulo" className="text-lg font-bold text-[#0F172A]">
            Cómo usar el sistema
          </h2>
          <ol className="mt-3 space-y-3 text-sm text-[#475569]">
            <li className="flex gap-3">
              <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#1D4ED8] text-xs font-bold text-white">
                1
              </span>
              <span>
                <span className="font-semibold text-[#0F172A]">
                  Importa las preguntas.
                </span>{' '}
                En Inicio elige «Subir archivo» o «Pegar texto» y pulsa «Cargar
                preguntas».
              </span>
            </li>
            <li className="flex gap-3">
              <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#1D4ED8] text-xs font-bold text-white">
                2
              </span>
              <span>
                <span className="font-semibold text-[#0F172A]">
                  Revisa la vista previa.
                </span>{' '}
                Puedes editar, eliminar o agregar preguntas antes de continuar.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#1D4ED8] text-xs font-bold text-white">
                3
              </span>
              <span>
                <span className="font-semibold text-[#0F172A]">
                  Elige el destino.
                </span>{' '}
                «Estudiar ahora» para una sesión inmediata o «Guardar como
                banco» para conservar las preguntas.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#1D4ED8] text-xs font-bold text-white">
                4
              </span>
              <span>
                <span className="font-semibold text-[#0F172A]">
                  Responde la sesión.
                </span>{' '}
                Marca las opciones y confirma: verás si acertaste y la
                justificación. No se puede volver atrás.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#1D4ED8] text-xs font-bold text-white">
                5
              </span>
              <span>
                <span className="font-semibold text-[#0F172A]">
                  Consulta el historial.
                </span>{' '}
                Cada sesión finalizada queda registrada con su puntaje,
                rendimiento por categoría y evolución en el tiempo.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#1D4ED8] text-xs font-bold text-white">
                6
              </span>
              <span>
                <span className="font-semibold text-[#0F172A]">
                  Gestiona los bancos.
                </span>{' '}
                Abre un banco desde la barra lateral para ver sus preguntas y
                resultados, editarlas, exportarlo o iniciar una sesión con
                filtros por tema y dificultad.
              </span>
            </li>
          </ol>
          <p className="mt-4 rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] p-4 text-sm text-[#475569]">
            Todo se guarda en este navegador. No hay cuenta ni sincronización:
            si borras los datos del sitio, se pierden bancos e historial.
          </p>
        </section>

        <section
          id="atajos"
          aria-labelledby="atajos-titulo"
          className="scroll-mt-6 rounded-2xl border border-[#CBD5E1] bg-white p-6"
        >
          <h2
            id="atajos-titulo"
            className="flex items-center gap-2 text-lg font-bold text-[#0F172A]"
          >
            <Keyboard className="h-5 w-5 text-[#1D4ED8]" aria-hidden="true" />
            Atajos de teclado
          </h2>
          <ul className="mt-3 space-y-2 text-sm text-[#475569]">
            <li>
              Durante la sesión: <Clave>1</Clave> a <Clave>9</Clave> marcan la
              opción correspondiente (según cuántas opciones tenga la
              pregunta), <Clave>Enter</Clave> confirma o avanza y <Clave>Esc</Clave>{' '}
              abre el diálogo de salida.
            </li>
            <li>
              En las pestañas: <Clave>←</Clave> y <Clave>→</Clave> cambian de
              pestaña.
            </li>
            <li>
              Todo el flujo se puede recorrer con <Clave>Tab</Clave> y activar
              con <Clave>Enter</Clave> o <Clave>Espacio</Clave>.
            </li>
            <li>
              En móvil, <Clave>Esc</Clave> cierra el menú lateral.
            </li>
          </ul>
        </section>

        <section
          id="faq"
          aria-labelledby="faq-titulo"
          className="scroll-mt-6 rounded-2xl border border-[#CBD5E1] bg-white p-6"
        >
          <h2 id="faq-titulo" className="text-lg font-bold text-[#0F172A]">
            Preguntas frecuentes
          </h2>
          <div className="mt-3 space-y-2">
            {PREGUNTAS_FRECUENTES.map((item) => (
              <details
                key={item.pregunta}
                className="group rounded-xl border border-[#CBD5E1] bg-[#F8FAFC]"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 text-sm font-semibold text-[#0F172A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                  {item.pregunta}
                  <ChevronDown
                    className="h-4 w-4 shrink-0 text-[#475569] transition group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <div className="border-t border-[#E2E8F0] px-4 py-3 text-sm text-[#475569]">
                  {item.respuesta}
                </div>
              </details>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

function Clave({ children }: { children: string }) {
  return (
    <kbd className="rounded-md border border-[#CBD5E1] bg-white px-1.5 py-0.5 font-mono text-xs font-semibold text-[#0F172A]">
      {children}
    </kbd>
  );
}
