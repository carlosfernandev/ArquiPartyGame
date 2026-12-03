import { useEffect, useMemo, useState } from 'react';
import { Filter, Play, RotateCcw, Shuffle, X } from 'lucide-react';
import type {
  Dificultad,
  PreguntaEnMemoria,
  PreguntaGuardada,
} from '@/domain/tipos';
import type { OpcionesSesion } from '@/domain/motorCuestionario';
import {
  obtenerPreguntasDeBanco,
  type BancoConDetalle,
} from '@/storage/bancosRepo';

const ETIQUETA_DIFICULTAD: Record<Dificultad, string> = {
  facil: 'Fácil',
  media: 'Media',
  dificil: 'Difícil',
};

interface IniciarDesdeBancoModalProps {
  bancoDetalle: BancoConDetalle;
  opcionesIniciales?: OpcionesSesion;
  onCerrar: () => void;
  onIniciar: (
    preguntas: PreguntaEnMemoria[],
    opciones: OpcionesSesion,
  ) => void;
}

function valoresUnicos(
  preguntas: readonly PreguntaGuardada[],
  obtener: (pregunta: PreguntaGuardada) => string | undefined,
): string[] {
  const valores = new Set<string>();
  for (const pregunta of preguntas) {
    const valor = obtener(pregunta)?.trim();
    if (valor) valores.add(valor);
  }
  return Array.from(valores).sort((a, b) => a.localeCompare(b, 'es'));
}

export function IniciarDesdeBancoModal({
  bancoDetalle,
  opcionesIniciales,
  onCerrar,
  onIniciar,
}: IniciarDesdeBancoModalProps) {
  const [preguntas, setPreguntas] = useState<PreguntaGuardada[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [unidad, setUnidad] = useState('');
  const [tema, setTema] = useState('');
  const [dificultad, setDificultad] = useState<Dificultad | ''>('');
  const [etiquetasSeleccionadas, setEtiquetasSeleccionadas] = useState<string[]>(
    [],
  );
  const [ordenAleatorioPreguntas, setOrdenAleatorioPreguntas] = useState(
    opcionesIniciales?.ordenAleatorioPreguntas ?? false,
  );
  const [ordenAleatorioOpciones, setOrdenAleatorioOpciones] = useState(
    opcionesIniciales?.ordenAleatorioOpciones ?? false,
  );

  useEffect(() => {
    let cancelado = false;

    async function cargar() {
      try {
        const lista = await obtenerPreguntasDeBanco(bancoDetalle.banco.id);
        if (!cancelado) {
          setPreguntas(lista);
        }
      } catch (err) {
        if (!cancelado) {
          setError(
            err instanceof Error
              ? err.message
              : 'No se pudieron cargar las preguntas del banco.',
          );
        }
      } finally {
        if (!cancelado) {
          setCargando(false);
        }
      }
    }

    void cargar();
    return () => {
      cancelado = true;
    };
  }, [bancoDetalle.banco.id]);

  const unidades = useMemo(
    () => valoresUnicos(preguntas, (pregunta) => pregunta.unidad),
    [preguntas],
  );
  const temas = useMemo(
    () => valoresUnicos(preguntas, (pregunta) => pregunta.tema),
    [preguntas],
  );
  const dificultades: Dificultad[] = ['facil', 'media', 'dificil'];
  const etiquetas = useMemo(() => {
    const valores = new Set<string>();
    for (const pregunta of preguntas) {
      for (const etiqueta of pregunta.etiquetas) {
        if (etiqueta.trim()) valores.add(etiqueta.trim());
      }
    }
    return Array.from(valores).sort((a, b) => a.localeCompare(b, 'es'));
  }, [preguntas]);

  const filtradas = useMemo(() => {
    const etiquetasSet = new Set(etiquetasSeleccionadas);
    return preguntas.filter((pregunta) => {
      if (unidad && pregunta.unidad !== unidad) return false;
      if (tema && pregunta.tema !== tema) return false;
      if (dificultad && pregunta.dificultad !== dificultad) return false;
      if (
        etiquetasSet.size > 0 &&
        !pregunta.etiquetas.some((etiqueta) => etiquetasSet.has(etiqueta))
      ) {
        return false;
      }
      return true;
    });
  }, [preguntas, unidad, tema, dificultad, etiquetasSeleccionadas]);

  const hayFiltros =
    unidad !== '' ||
    tema !== '' ||
    dificultad !== '' ||
    etiquetasSeleccionadas.length > 0;

  const cantidadSesion = ordenAleatorioPreguntas
    ? Math.min(50, filtradas.length)
    : filtradas.length;

  const limpiarFiltros = () => {
    setUnidad('');
    setTema('');
    setDificultad('');
    setEtiquetasSeleccionadas([]);
  };

  const alternarEtiqueta = (etiqueta: string) => {
    setEtiquetasSeleccionadas((prev) =>
      prev.includes(etiqueta)
        ? prev.filter((item) => item !== etiqueta)
        : [...prev, etiqueta],
    );
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-iniciar-banco-titulo"
      className="fixed inset-0 z-40 flex items-center justify-center bg-[#0F172A]/60 p-4"
    >
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#CBD5E1] bg-white p-6 text-[#0F172A]">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#E2E8F0] pb-4">
          <div>
            <h2
              id="modal-iniciar-banco-titulo"
              className="text-lg font-bold"
            >
              Iniciar desde &quot;{bancoDetalle.banco.nombre}&quot;
            </h2>
            <p className="text-xs text-[#475569]">
              {bancoDetalle.materiaNombre} · {preguntas.length} pregunta
              {preguntas.length === 1 ? '' : 's'} en el banco
            </p>
          </div>
          <button
            type="button"
            onClick={onCerrar}
            aria-label="Cerrar"
            className="rounded-lg p-1.5 text-[#475569] hover:bg-[#F1F5F9]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {error && (
          <div
            role="alert"
            className="mt-4 rounded-xl border-2 border-[#B91C1C] bg-[#FEE2E2] px-4 py-2.5 text-sm font-medium text-[#7F1D1D]"
          >
            {error}
          </div>
        )}

        {cargando ? (
          <p className="mt-4 text-sm text-[#475569]">
            Cargando preguntas del banco...
          </p>
        ) : (
          <>
            <section className="mt-4">
              <div className="mb-3 flex items-center justify-between gap-2">
                <h3 className="inline-flex items-center gap-2 text-sm font-bold text-[#0F172A]">
                  <Filter className="h-4 w-4 text-[#1D4ED8]" aria-hidden="true" />
                  Filtros de preguntas
                </h3>
                {hayFiltros && (
                  <button
                    type="button"
                    onClick={limpiarFiltros}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#1D4ED8] hover:underline"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    Limpiar filtros
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div>
                  <label
                    htmlFor="filtro-unidad"
                    className="mb-1 block text-xs font-medium text-[#475569]"
                  >
                    Unidad
                  </label>
                  <select
                    id="filtro-unidad"
                    value={unidad}
                    onChange={(e) => setUnidad(e.target.value)}
                    className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2 text-sm"
                  >
                    <option value="">Todas</option>
                    {unidades.map((valor) => (
                      <option key={valor} value={valor}>
                        {valor}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="filtro-tema"
                    className="mb-1 block text-xs font-medium text-[#475569]"
                  >
                    Tema
                  </label>
                  <select
                    id="filtro-tema"
                    value={tema}
                    onChange={(e) => setTema(e.target.value)}
                    className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2 text-sm"
                  >
                    <option value="">Todos</option>
                    {temas.map((valor) => (
                      <option key={valor} value={valor}>
                        {valor}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="filtro-dificultad"
                    className="mb-1 block text-xs font-medium text-[#475569]"
                  >
                    Dificultad
                  </label>
                  <select
                    id="filtro-dificultad"
                    value={dificultad}
                    onChange={(e) =>
                      setDificultad(e.target.value as Dificultad | '')
                    }
                    className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2 text-sm"
                  >
                    <option value="">Todas</option>
                    {dificultades.map((valor) => (
                      <option key={valor} value={valor}>
                        {ETIQUETA_DIFICULTAD[valor]}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {etiquetas.length > 0 && (
                <fieldset className="mt-3">
                  <legend className="mb-1.5 text-xs font-medium text-[#475569]">
                    Etiquetas (al menos una de las seleccionadas)
                  </legend>
                  <div className="flex flex-wrap gap-2">
                    {etiquetas.map((etiqueta) => {
                      const activa = etiquetasSeleccionadas.includes(etiqueta);
                      return (
                        <label
                          key={etiqueta}
                          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium transition ${
                            activa
                              ? 'border-[#1D4ED8] bg-[#EFF6FF] text-[#1E40AF]'
                              : 'border-[#CBD5E1] bg-white text-[#0F172A] hover:bg-[#F1F5F9]'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={activa}
                            onChange={() => alternarEtiqueta(etiqueta)}
                            className="h-3.5 w-3.5 rounded border-[#CBD5E1]"
                          />
                          {etiqueta}
                        </label>
                      );
                    })}
                  </div>
                </fieldset>
              )}
            </section>

            <section className="mt-5 rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] p-4">
              <div className="flex flex-wrap gap-6">
                <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm font-medium text-[#0F172A]">
                  <input
                    type="checkbox"
                    checked={ordenAleatorioPreguntas}
                    onChange={(e) =>
                      setOrdenAleatorioPreguntas(e.target.checked)
                    }
                    className="h-4 w-4 rounded border-[#CBD5E1] text-[#1D4ED8]"
                  />
                  <Shuffle
                    className="h-4 w-4 text-[#475569]"
                    aria-hidden="true"
                  />
                  Orden aleatorio de preguntas (máx. 50)
                </label>
                <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm font-medium text-[#0F172A]">
                  <input
                    type="checkbox"
                    checked={ordenAleatorioOpciones}
                    onChange={(e) =>
                      setOrdenAleatorioOpciones(e.target.checked)
                    }
                    className="h-4 w-4 rounded border-[#CBD5E1] text-[#1D4ED8]"
                  />
                  <Shuffle
                    className="h-4 w-4 text-[#475569]"
                    aria-hidden="true"
                  />
                  Orden aleatorio de opciones
                </label>
              </div>

              <p
                aria-live="polite"
                className={`mt-3 text-sm font-semibold ${
                  filtradas.length === 0 ? 'text-[#B91C1C]' : 'text-[#14532D]'
                }`}
              >
                {filtradas.length === 0
                  ? 'La combinación de filtros no deja preguntas. Ajusta los filtros para iniciar.'
                  : `${filtradas.length} pregunta${
                      filtradas.length === 1 ? '' : 's'
                    } coinciden${
                      ordenAleatorioPreguntas && filtradas.length > 50
                        ? `; se usarán 50 al azar`
                        : ''
                    }.`}
              </p>
            </section>

            <div className="mt-5 flex justify-end gap-3">
              <button
                type="button"
                onClick={onCerrar}
                className="rounded-xl border border-[#CBD5E1] bg-white px-4 py-2 text-sm font-medium text-[#0F172A] hover:bg-[#F1F5F9]"
              >
                Cancelar
              </button>
              <button
                type="button"
                disabled={filtradas.length === 0}
                onClick={() =>
                  onIniciar(filtradas, {
                    ordenAleatorioPreguntas,
                    ordenAleatorioOpciones,
                  })
                }
                className="inline-flex items-center gap-2 rounded-xl bg-[#1D4ED8] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1E40AF] disabled:cursor-not-allowed disabled:bg-[#CBD5E1] disabled:text-[#475569]"
              >
                <Play className="h-4 w-4" aria-hidden="true" />
                Iniciar cuestionario ({cantidadSesion})
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
