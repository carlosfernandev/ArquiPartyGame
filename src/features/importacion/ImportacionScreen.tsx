import { useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Edit2,
  FileText,
  FileUp,
  Play,
  Plus,
  Save,
  Shuffle,
  Trash2,
} from 'lucide-react';
import { GuardarBancoModal } from '@/features/bancos/GuardarBancoModal';
import {
  PreguntaFormModal,
  type DatosPreguntaForm,
} from '@/features/bancos/PreguntaFormModal';
import type {
  ErrorValidacionJson,
  PreguntaEnMemoria,
} from '@/domain/tipos';
import {
  MAX_IMPORT_BYTES,
  validarJsonImportacion,
} from '@/domain/validadorJson';
import type { OpcionesSesion } from '@/domain/motorCuestionario';

function aPreguntaEnMemoria(
  id: number,
  datos: DatosPreguntaForm,
): PreguntaEnMemoria {
  const pregunta: PreguntaEnMemoria = {
    id,
    enunciado: datos.enunciado,
    opciones: datos.opciones,
    respuestaCorrecta: datos.respuestaCorrecta,
    tipo: datos.tipo,
    justificacion: datos.justificacion,
  };
  if (datos.unidad) pregunta.unidad = datos.unidad;
  if (datos.tema) pregunta.tema = datos.tema;
  if (datos.etiquetas) pregunta.etiquetas = datos.etiquetas;
  if (datos.dificultad) pregunta.dificultad = datos.dificultad;
  return pregunta;
}

interface ImportacionScreenProps {
  onEstudiarAhora: (
    preguntas: PreguntaEnMemoria[],
    opciones: OpcionesSesion,
    nombreSugerido?: string,
    nombreArchivo?: string,
  ) => void;
  onBancosCambiados?: () => void;
}

export function ImportacionScreen({
  onEstudiarAhora,
  onBancosCambiados,
}: ImportacionScreenProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [textoJson, setTextoJson] = useState('');
  const [nombreArchivo, setNombreArchivo] = useState<string | undefined>(
    undefined,
  );
  const [errores, setErrores] = useState<ErrorValidacionJson[]>([]);
  const [preguntasCargadas, setPreguntasCargadas] = useState<
    PreguntaEnMemoria[] | null
  >(null);
  const [nombreSugerido, setNombreSugerido] = useState<string | undefined>(
    undefined,
  );
  const [materiaSugerida, setMateriaSugerida] = useState<string | undefined>(
    undefined,
  );
  const [mostrandoGuardarModal, setMostrandoGuardarModal] = useState(false);
  const [avisoBancoGuardado, setAvisoBancoGuardado] = useState<string | null>(
    null,
  );
  const [ordenAleatorioPreguntas, setOrdenAleatorioPreguntas] =
    useState(false);
  const [ordenAleatorioOpciones, setOrdenAleatorioOpciones] = useState(false);
  const [editandoPregunta, setEditandoPregunta] =
    useState<PreguntaEnMemoria | null>(null);
  const [creandoPregunta, setCreandoPregunta] = useState(false);
  const [modoEntrada, setModoEntrada] = useState<'archivo' | 'texto'>('archivo');
  const [tamanoArchivo, setTamanoArchivo] = useState<number | undefined>(
    undefined,
  );

  const tabArchivoRef = useRef<HTMLButtonElement | null>(null);
  const tabTextoRef = useRef<HTMLButtonElement | null>(null);

  const procesarTexto = (
    contenido: string,
    tamanoBytes?: number,
    archivo?: string,
  ) => {
    setEditandoPregunta(null);
    setCreandoPregunta(false);
    const resultado = validarJsonImportacion(
      contenido,
      'instantaneo',
      tamanoBytes,
    );
    if (!resultado.ok) {
      setErrores(resultado.errores);
      setPreguntasCargadas(null);
      setNombreSugerido(undefined);
      setMateriaSugerida(undefined);
      return;
    }

    setErrores([]);
    setAvisoBancoGuardado(null);
    setPreguntasCargadas(resultado.preguntas);
    setNombreSugerido(resultado.nombreSugerido);
    setMateriaSugerida(resultado.materiaSugerida);
    setNombreArchivo(archivo);
  };

  const cargarArchivo = async (file: File) => {
    setErrores([]);
    setPreguntasCargadas(null);
    setNombreSugerido(undefined);
    setMateriaSugerida(undefined);
    setAvisoBancoGuardado(null);

    if (file.size > MAX_IMPORT_BYTES) {
      setTextoJson('');
      setNombreArchivo(undefined);
      setTamanoArchivo(undefined);
      setErrores([
        {
          preguntaIndex: null,
          campo: 'tamano',
          motivo:
            'El archivo supera el límite máximo permitido de 10 MiB (10.485.760 bytes).',
        },
      ]);
      return;
    }

    const contenido = await file.text();
    setTextoJson(contenido);
    setNombreArchivo(file.name);
    setTamanoArchivo(file.size);
  };

  const handleFileChange = async (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;
    await cargarArchivo(file);
  };

  const handleSoltarArchivo = async (
    event: React.DragEvent<HTMLDivElement>,
  ) => {
    event.preventDefault();
    const file = event.dataTransfer.files?.[0];
    if (!file) return;
    await cargarArchivo(file);
  };

  const handleCargar = () => {
    if (modoEntrada === 'archivo' && !nombreArchivo) {
      setErrores([
        {
          preguntaIndex: null,
          campo: 'archivo',
          motivo:
            'Selecciona un archivo .json o cambia a la pestaña «Pegar texto».',
        },
      ]);
      setPreguntasCargadas(null);
      setNombreSugerido(undefined);
      setMateriaSugerida(undefined);
      return;
    }

    if (!textoJson.trim()) {
      setErrores([
        {
          preguntaIndex: null,
          campo: 'entrada',
          motivo: 'Pega un contenido JSON antes de cargar las preguntas.',
        },
      ]);
      setPreguntasCargadas(null);
      setNombreSugerido(undefined);
      setMateriaSugerida(undefined);
      return;
    }

    procesarTexto(
      textoJson,
      modoEntrada === 'archivo' ? tamanoArchivo : undefined,
      modoEntrada === 'archivo' ? nombreArchivo : undefined,
    );
  };

  const seleccionarModoEntrada = (modo: 'archivo' | 'texto') => {
    setModoEntrada(modo);
    setErrores([]);
  };

  const handleTabTeclado = (
    event: React.KeyboardEvent<HTMLButtonElement>,
  ) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;

    event.preventDefault();
    const siguiente = modoEntrada === 'archivo' ? 'texto' : 'archivo';
    seleccionarModoEntrada(siguiente);
    if (siguiente === 'archivo') {
      tabArchivoRef.current?.focus();
    } else {
      tabTextoRef.current?.focus();
    }
  };

  const handleLimpiar = () => {
    setTextoJson('');
    setNombreArchivo(undefined);
    setTamanoArchivo(undefined);
    setErrores([]);
    setAvisoBancoGuardado(null);
    setPreguntasCargadas(null);
    setNombreSugerido(undefined);
    setMateriaSugerida(undefined);
    setEditandoPregunta(null);
    setCreandoPregunta(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleGuardarPregunta = async (datos: DatosPreguntaForm) => {
    if (editandoPregunta) {
      const id = editandoPregunta.id;
      setPreguntasCargadas((prev) =>
        prev
          ? prev.map((pregunta) =>
              pregunta.id === id ? aPreguntaEnMemoria(id, datos) : pregunta,
            )
          : prev,
      );
      setEditandoPregunta(null);
      return;
    }

    setPreguntasCargadas((prev) => {
      const lista = prev ?? [];
      const nuevoId = lista.reduce(
        (mayor, pregunta) => Math.max(mayor, pregunta.id),
        0,
      ) + 1;
      return [...lista, aPreguntaEnMemoria(nuevoId, datos)];
    });
    setCreandoPregunta(false);
  };

  const handleEliminarPregunta = (id: number) => {
    setPreguntasCargadas((prev) => {
      if (!prev || prev.length <= 1) return prev;
      return prev.filter((pregunta) => pregunta.id !== id);
    });
  };

  return (
    <div className="text-[#0F172A]">
        <header className="mb-6">
          <h1 className="text-2xl font-bold text-[#0F172A]">
            Cuestionario instantáneo
          </h1>
          <p className="mt-1 text-sm text-[#475569]">
            Importa un archivo o pega un JSON válido para estudiar de inmediato.
          </p>
        </header>

        <div className="grid gap-6 lg:grid-cols-2 lg:items-start">
          <div className="space-y-6">
            <section className="rounded-2xl border border-[#CBD5E1] bg-white p-6">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-base font-semibold text-[#0F172A]">
                  1. Cargar preguntas (máximo 10 MiB)
                </h2>
                {(textoJson || errores.length > 0 || preguntasCargadas) && (
                  <button
                    type="button"
                    onClick={handleLimpiar}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#CBD5E1] bg-white px-3 py-2 text-sm font-medium text-[#475569] transition hover:bg-[#F1F5F9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                    Limpiar
                  </button>
                )}
              </div>

              <div
                role="tablist"
                aria-label="Origen de las preguntas"
                className="flex gap-6 border-b border-[#CBD5E1]"
              >
                <button
                  ref={tabArchivoRef}
                  type="button"
                  role="tab"
                  id="tab-archivo"
                  aria-selected={modoEntrada === 'archivo'}
                  aria-controls="panel-archivo"
                  tabIndex={modoEntrada === 'archivo' ? 0 : -1}
                  onClick={() => seleccionarModoEntrada('archivo')}
                  onKeyDown={handleTabTeclado}
                  className={`-mb-px inline-flex items-center gap-2 border-b-2 px-1 pb-2.5 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2 ${
                    modoEntrada === 'archivo'
                      ? 'border-[#1D4ED8] text-[#1D4ED8]'
                      : 'border-transparent text-[#475569] hover:text-[#0F172A]'
                  }`}
                >
                  <FileUp className="h-4 w-4" aria-hidden="true" />
                  Subir archivo
                </button>
                <button
                  ref={tabTextoRef}
                  type="button"
                  role="tab"
                  id="tab-texto"
                  aria-selected={modoEntrada === 'texto'}
                  aria-controls="panel-texto"
                  tabIndex={modoEntrada === 'texto' ? 0 : -1}
                  onClick={() => seleccionarModoEntrada('texto')}
                  onKeyDown={handleTabTeclado}
                  className={`-mb-px inline-flex items-center gap-2 border-b-2 px-1 pb-2.5 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2 ${
                    modoEntrada === 'texto'
                      ? 'border-[#1D4ED8] text-[#1D4ED8]'
                      : 'border-transparent text-[#475569] hover:text-[#0F172A]'
                  }`}
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  Pegar texto
                </button>
              </div>

              <div
                id="panel-archivo"
                role="tabpanel"
                aria-labelledby="tab-archivo"
                hidden={modoEntrada !== 'archivo'}
                className="pt-4"
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".json,application/json"
                  onChange={handleFileChange}
                  className="sr-only"
                  id="json-file-input"
                />
                <div
                  onDragOver={(event) => event.preventDefault()}
                  onDrop={(event) => void handleSoltarArchivo(event)}
                  className="flex flex-col items-center gap-3 rounded-xl border-2 border-dashed border-[#CBD5E1] bg-[#F8FAFC] px-6 py-8 text-center"
                >
                  <FileUp
                    className="h-8 w-8 text-[#475569]"
                    aria-hidden="true"
                  />
                  <p className="text-sm font-medium text-[#0F172A]">
                    Arrastra un archivo .json aquí
                  </p>
                  <label
                    htmlFor="json-file-input"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        fileInputRef.current?.click();
                      }
                    }}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#CBD5E1] bg-white px-4 py-2 text-sm font-medium text-[#0F172A] transition hover:bg-[#E2E8F0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
                  >
                    <FileUp className="h-4 w-4" aria-hidden="true" />
                    Elegir archivo
                  </label>
                </div>
                {nombreArchivo && (
                  <p className="mt-3 text-sm font-medium text-[#475569]">
                    Archivo seleccionado:{' '}
                    <span className="text-[#0F172A]">{nombreArchivo}</span>
                  </p>
                )}
              </div>

              <div
                id="panel-texto"
                role="tabpanel"
                aria-labelledby="tab-texto"
                hidden={modoEntrada !== 'texto'}
                className="pt-4"
              >
                <label htmlFor="json-textarea" className="sr-only">
                  Contenido JSON
                </label>
                <textarea
                  id="json-textarea"
                  value={textoJson}
                  onChange={(e) => setTextoJson(e.target.value)}
                  rows={10}
                  placeholder='[{"enunciado": "...", "opciones": ["A", "B"], "respuestaCorrecta": [0], "justificacion": "..."}]'
                  className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] p-3 font-mono text-sm text-[#0F172A] placeholder:text-[#64748B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
                />
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-[#475569]">
                  La validación es todo o nada: si hay un error, no se carga
                  ninguna pregunta.
                </p>
                <button
                  type="button"
                  onClick={handleCargar}
                  className="rounded-xl bg-[#1D4ED8] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1E40AF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
                >
                  Cargar preguntas
                </button>
              </div>
            </section>
          </div>

          <div className="space-y-6">
            {errores.length > 0 ? (
              <section
                role="alert"
                aria-live="polite"
                className="rounded-2xl border-2 border-[#B91C1C] bg-[#FEE2E2] p-6 text-[#7F1D1D]"
              >
                <div className="mb-3 flex items-center gap-2">
                  <AlertCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <h2 className="text-base font-bold">
                    Se encontraron {errores.length} error(es) — no se cargó
                    ninguna pregunta
                  </h2>
                </div>
                <ul className="space-y-2 text-sm">
                  {errores.map((err, idx) => (
                    <li
                      key={`${err.campo}-${idx}`}
                      className="rounded-lg border border-[#FCA5A5] bg-white px-3 py-2 text-[#0F172A]"
                    >
                      <span className="font-semibold text-[#B91C1C]">
                        {err.preguntaIndex !== null
                          ? `Pregunta ${err.preguntaIndex}`
                          : 'Estructura general'}
                      </span>{' '}
                      · Campo{' '}
                      <span className="font-mono font-semibold">
                        {err.campo}
                      </span>
                      : {err.motivo}
                    </li>
                  ))}
                </ul>
              </section>
            ) : preguntasCargadas ? (
              <section className="rounded-2xl border border-[#CBD5E1] bg-white p-6">
                <div className="mb-4 flex items-center gap-2 text-[#14532D]">
                  <CheckCircle2
                    className="h-5 w-5 text-[#15803D]"
                    aria-hidden="true"
                  />
                  <h2 className="text-base font-bold text-[#0F172A]">
                    2. Vista previa ({preguntasCargadas.length} pregunta
                    {preguntasCargadas.length === 1 ? '' : 's'} listas)
                  </h2>
                </div>

                {avisoBancoGuardado && (
              <div
                role="status"
                className="mb-4 rounded-xl border-2 border-[#15803D] bg-[#DCFCE7] px-4 py-3 text-sm font-medium text-[#14532D]"
              >
                {avisoBancoGuardado}
              </div>
            )}

            <div className="mb-5 flex flex-wrap gap-6 rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] p-4">
              <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm font-medium text-[#0F172A]">
                <input
                  type="checkbox"
                  checked={ordenAleatorioPreguntas}
                  onChange={(e) => setOrdenAleatorioPreguntas(e.target.checked)}
                  className="h-4 w-4 rounded border-[#CBD5E1] text-[#1D4ED8] focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
                />
                <Shuffle className="h-4 w-4 text-[#475569]" aria-hidden="true" />
                Orden aleatorio de preguntas (máx. 50)
              </label>

              <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm font-medium text-[#0F172A]">
                <input
                  type="checkbox"
                  checked={ordenAleatorioOpciones}
                  onChange={(e) => setOrdenAleatorioOpciones(e.target.checked)}
                  className="h-4 w-4 rounded border-[#CBD5E1] text-[#1D4ED8] focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
                />
                <Shuffle className="h-4 w-4 text-[#475569]" aria-hidden="true" />
                Orden aleatorio de opciones
              </label>
            </div>

            <ul className="max-h-80 space-y-2 overflow-y-auto pr-1">
              {preguntasCargadas.map((p, idx) => (
                <li
                  key={p.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-3"
                >
                  <div className="min-w-0 flex-1">
                    <span className="mr-2 text-xs font-semibold text-[#475569]">
                      #{idx + 1}
                    </span>
                    <span className="text-sm font-medium text-[#0F172A]">
                      {p.enunciado}
                    </span>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <span className="rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1 text-xs font-medium text-[#0F172A]">
                      {p.tipo === 'unica' ? 'Única' : 'Múltiple'}
                    </span>
                    <span className="rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1 text-xs font-medium text-[#475569]">
                      {p.opciones.length} opciones
                    </span>
                    <button
                      type="button"
                      onClick={() => setEditandoPregunta(p)}
                      aria-label={`Editar pregunta ${idx + 1}`}
                      className="rounded-lg border border-[#CBD5E1] bg-white p-1.5 text-[#0F172A] hover:bg-[#F1F5F9]"
                    >
                      <Edit2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleEliminarPregunta(p.id)}
                      disabled={preguntasCargadas.length <= 1}
                      aria-label={`Eliminar pregunta ${idx + 1}`}
                      title={
                        preguntasCargadas.length <= 1
                          ? 'Debe quedar al menos una pregunta cargada.'
                          : undefined
                      }
                      className="rounded-lg border border-[#CBD5E1] bg-white p-1.5 text-[#B91C1C] hover:bg-[#FEE2E2] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>

                <div className="mt-6 flex flex-wrap items-center justify-end gap-2 border-t border-[#CBD5E1] pt-4">
                  <button
                    type="button"
                    onClick={() => setCreandoPregunta(true)}
                    className="inline-flex items-center gap-2 rounded-xl border border-[#CBD5E1] bg-white px-4 py-3 text-sm font-medium text-[#0F172A] transition hover:bg-[#F1F5F9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                    Nueva pregunta
                  </button>
                  <button
                    type="button"
                    onClick={() => setMostrandoGuardarModal(true)}
                    className="inline-flex items-center gap-2 rounded-xl border border-[#CBD5E1] bg-white px-4 py-3 text-sm font-medium text-[#0F172A] transition hover:bg-[#F1F5F9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
                  >
                    <Save className="h-4 w-4" aria-hidden="true" />
                    Guardar como banco
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onEstudiarAhora(
                        preguntasCargadas,
                        {
                          ordenAleatorioPreguntas,
                          ordenAleatorioOpciones,
                        },
                        nombreSugerido,
                        nombreArchivo,
                      )
                    }
                    className="inline-flex items-center gap-2 rounded-xl bg-[#1D4ED8] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1E40AF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
                  >
                    <Play className="h-4 w-4" aria-hidden="true" />
                    Estudiar ahora
                  </button>
                </div>
              </section>
            ) : (
              <div className="hidden rounded-2xl border-2 border-dashed border-[#CBD5E1] bg-[#F8FAFC] p-10 text-center lg:block">
                <FileText
                  className="mx-auto h-9 w-9 text-[#475569]"
                  aria-hidden="true"
                />
                <p className="mt-3 text-sm font-semibold text-[#0F172A]">
                  La vista previa aparecerá aquí
                </p>
                <p className="mt-1 text-sm text-[#475569]">
                  Carga un JSON válido para revisar los enunciados, los tipos y
                  las opciones antes de estudiar.
                </p>
              </div>
            )}
          </div>
        </div>

      {mostrandoGuardarModal && (
        <GuardarBancoModal
          textoJson={textoJson}
          nombreSugerido={nombreSugerido}
          materiaSugerida={materiaSugerida}
          nombreArchivo={nombreArchivo}
          onCerrar={() => setMostrandoGuardarModal(false)}
          onGuardado={(nombre, reemplazado) => {
            setMostrandoGuardarModal(false);
            setAvisoBancoGuardado(
              reemplazado
                ? `Banco "${nombre}" reemplazado correctamente.`
                : `Banco "${nombre}" guardado correctamente.`,
            );
            onBancosCambiados?.();
          }}
        />
      )}

      {editandoPregunta && (
        <PreguntaFormModal
          preguntaInicial={editandoPregunta}
          modo="instantaneo"
          onCerrar={() => setEditandoPregunta(null)}
          onGuardar={handleGuardarPregunta}
        />
      )}

      {creandoPregunta && (
        <PreguntaFormModal
          modo="instantaneo"
          onCerrar={() => setCreandoPregunta(false)}
          onGuardar={handleGuardarPregunta}
        />
      )}
    </div>
  );
}
