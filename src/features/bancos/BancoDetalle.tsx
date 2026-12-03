import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ChevronRight,
  Download,
  Edit2,
  MoreHorizontal,
  Play,
  Plus,
  SlidersHorizontal,
  Trash2,
} from 'lucide-react';
import type {
  Dificultad,
  PreguntaEnMemoria,
  PreguntaGuardada,
  ResultadoBanco,
} from '@/domain/tipos';
import type { OpcionesSesion } from '@/domain/motorCuestionario';
import {
  actualizarPreguntaEnBanco,
  crearPreguntaEnBanco,
  eliminarBanco,
  eliminarPreguntaDeBanco,
  exportarBancoAJson,
  obtenerPreguntasDeBanco,
  type BancoConDetalle,
} from '@/storage/bancosRepo';
import { listarResultados } from '@/storage/resultadosRepo';
import { formatearFecha } from '@/features/historial/formato';
import { IniciarDesdeBancoModal } from './IniciarDesdeBancoModal';
import { PreguntaFormModal } from './PreguntaFormModal';

const ETIQUETA_DIFICULTAD: Record<Dificultad, string> = {
  facil: 'Fácil',
  media: 'Media',
  dificil: 'Difícil',
};

type Pestana = 'preguntas' | 'resultados';

interface BancoDetalleProps {
  bancoDetalle: BancoConDetalle;
  onVolver: () => void;
  onIniciarSesion: (
    preguntas: PreguntaEnMemoria[],
    opciones: OpcionesSesion,
  ) => void;
  onCambio: () => Promise<void>;
  onBancoEliminado: () => void;
}

export function BancoDetalle({
  bancoDetalle,
  onVolver,
  onIniciarSesion,
  onCambio,
  onBancoEliminado,
}: BancoDetalleProps) {
  const bancoId = bancoDetalle.banco.id;

  const [preguntas, setPreguntas] = useState<PreguntaGuardada[]>([]);
  const [resultados, setResultados] = useState<ResultadoBanco[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [pestana, setPestana] = useState<Pestana>('preguntas');
  const [ordenAleatorioPreguntas, setOrdenAleatorioPreguntas] = useState(false);
  const [ordenAleatorioOpciones, setOrdenAleatorioOpciones] = useState(false);

  const [editando, setEditando] = useState<PreguntaGuardada | null>(null);
  const [creando, setCreando] = useState(false);
  const [configurando, setConfigurando] = useState(false);
  const [confirmarEliminarBanco, setConfirmarEliminarBanco] = useState(false);
  const [eliminandoPregunta, setEliminandoPregunta] =
    useState<PreguntaGuardada | null>(null);

  const tabPreguntasRef = useRef<HTMLButtonElement | null>(null);
  const tabResultadosRef = useRef<HTMLButtonElement | null>(null);
  const menuAccionesRef = useRef<HTMLDetailsElement | null>(null);

  const cerrarMenuAcciones = () => {
    menuAccionesRef.current?.removeAttribute('open');
  };

  const recargar = useCallback(async () => {
    const [listaPreguntas, listaResultados] = await Promise.all([
      obtenerPreguntasDeBanco(bancoId),
      listarResultados(),
    ]);
    setPreguntas(listaPreguntas);
    setResultados(
      listaResultados.filter(
        (resultado): resultado is ResultadoBanco =>
          resultado.modo === 'banco' && resultado.bancoId === bancoId,
      ),
    );
  }, [bancoId]);

  useEffect(() => {
    let cancelado = false;

    async function cargarInicial() {
      try {
        const [listaPreguntas, listaResultados] = await Promise.all([
          obtenerPreguntasDeBanco(bancoId),
          listarResultados(),
        ]);
        if (!cancelado) {
          setPreguntas(listaPreguntas);
          setResultados(
            listaResultados.filter(
              (resultado): resultado is ResultadoBanco =>
                resultado.modo === 'banco' && resultado.bancoId === bancoId,
            ),
          );
          setError(null);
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

    void cargarInicial();
    return () => {
      cancelado = true;
    };
  }, [bancoId]);

  const refrescarTodo = async () => {
    await recargar();
    await onCambio();
  };

  const handleIniciarRapido = () => {
    if (preguntas.length === 0) return;
    onIniciarSesion(preguntas, {
      ordenAleatorioPreguntas,
      ordenAleatorioOpciones,
    });
  };

  const handleExportar = async () => {
    setError(null);
    try {
      const { nombreArchivo, contenidoJson } = await exportarBancoAJson(bancoId);
      const blob = new Blob([contenidoJson], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = nombreArchivo;
      a.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'No se pudo exportar el banco.',
      );
    }
  };

  const handleEliminarBanco = async () => {
    setError(null);
    try {
      await eliminarBanco(bancoId);
      setConfirmarEliminarBanco(false);
      await onCambio();
      onBancoEliminado();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'No se pudo eliminar el banco.',
      );
    }
  };

  const handleEliminarPregunta = async () => {
    if (!eliminandoPregunta) return;
    setError(null);
    try {
      await eliminarPreguntaDeBanco(bancoId, eliminandoPregunta.id);
      setEliminandoPregunta(null);
      await refrescarTodo();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'No se pudo eliminar la pregunta.',
      );
    }
  };

  const seleccionarPestana = (valor: Pestana) => {
    setPestana(valor);
  };

  const handleTabTeclado = (
    event: React.KeyboardEvent<HTMLButtonElement>,
  ) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;

    event.preventDefault();
    const siguiente: Pestana =
      pestana === 'preguntas' ? 'resultados' : 'preguntas';
    setPestana(siguiente);
    if (siguiente === 'preguntas') {
      tabPreguntasRef.current?.focus();
    } else {
      tabResultadosRef.current?.focus();
    }
  };

  const materia = bancoDetalle.materiaNombre;
  const contextoUnidad =
    bancoDetalle.unidades.length === 1
      ? bancoDetalle.unidades[0]
      : bancoDetalle.unidades.length > 1
        ? `${bancoDetalle.unidades.length} unidades`
        : 'Sin unidad';
  const ultimoResultado = resultados[0];
  const totalPreguntas = preguntas.length || bancoDetalle.banco.totalPreguntas;

  return (
    <div className="text-[#0F172A]">
      <nav aria-label="Ruta de navegación" className="mb-3">
        <ol className="flex flex-wrap items-center gap-1.5 text-sm text-[#475569]">
          <li>
            <button
              type="button"
              onClick={onVolver}
              className="rounded font-medium underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
            >
              {materia}
            </button>
          </li>
          <li aria-hidden="true" className="text-[#94A3B8]">
            <ChevronRight className="h-4 w-4" />
          </li>
          <li className="font-medium">{contextoUnidad}</li>
        </ol>
      </nav>

      <div className="mb-4 flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <h1 className="text-2xl font-bold text-[#0F172A]">
            {bancoDetalle.banco.nombre}
          </h1>
          <div className="mt-2 flex flex-wrap items-center gap-2 text-xs font-medium text-[#475569]">
            <span className="rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1">
              {totalPreguntas} pregunta{totalPreguntas === 1 ? '' : 's'}
            </span>
            <span className="rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1">
              Modificado el {formatearFecha(bancoDetalle.banco.actualizadoEn)}
            </span>
            {ultimoResultado && (
              <span className="rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1">
                Último resultado: {ultimoResultado.puntajeTotal} /{' '}
                {ultimoResultado.totalPreguntas}
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setConfigurando(true)}
            className="inline-flex items-center gap-2 rounded-xl border-2 border-[#64748B] bg-white px-4 py-2.5 text-sm font-medium text-[#0F172A] transition hover:bg-[#F1F5F9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
          >
            <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
            Configurar sesión
          </button>
          <button
            type="button"
            onClick={handleIniciarRapido}
            disabled={preguntas.length === 0}
            className="inline-flex items-center gap-2 rounded-xl bg-[#1D4ED8] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1E40AF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:bg-[#CBD5E1] disabled:text-[#475569]"
          >
            <Play className="h-4 w-4" aria-hidden="true" />
            Estudiar
          </button>

          <details ref={menuAccionesRef} className="relative">
            <summary className="inline-flex cursor-pointer list-none items-center gap-2 rounded-xl border border-[#CBD5E1] bg-white px-3 py-2.5 text-sm font-medium text-[#475569] transition hover:bg-[#F1F5F9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
              <MoreHorizontal className="h-4 w-4" aria-hidden="true" />
              Más acciones
            </summary>
            <div className="absolute right-0 z-20 mt-2 w-56 rounded-xl border border-[#CBD5E1] bg-white p-1.5 shadow-lg">
              <button
                type="button"
                onClick={() => {
                  cerrarMenuAcciones();
                  void handleExportar();
                }}
                className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-[#0F172A] hover:bg-[#F1F5F9]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Exportar JSON
              </button>
              <button
                type="button"
                onClick={() => {
                  cerrarMenuAcciones();
                  setConfirmarEliminarBanco(true);
                }}
                className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-[#B91C1C] hover:bg-[#FEE2E2]"
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
                Eliminar banco
              </button>
            </div>
          </details>
        </div>
      </div>

      {error && (
        <div
          role="alert"
          className="mb-4 flex items-start gap-2 rounded-xl border-2 border-[#B91C1C] bg-[#FEE2E2] px-4 py-3 text-sm font-medium text-[#7F1D1D]"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          {error}
        </div>
      )}

      <section className="mb-5 rounded-2xl border border-[#CBD5E1] bg-white p-4">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm font-medium text-[#0F172A]">
            <input
              type="checkbox"
              checked={ordenAleatorioPreguntas}
              onChange={(e) => setOrdenAleatorioPreguntas(e.target.checked)}
              className="h-4 w-4 rounded border-[#CBD5E1] text-[#1D4ED8] focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
            />
            Orden aleatorio de preguntas (máx. 50)
          </label>
          <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm font-medium text-[#0F172A]">
            <input
              type="checkbox"
              checked={ordenAleatorioOpciones}
              onChange={(e) => setOrdenAleatorioOpciones(e.target.checked)}
              className="h-4 w-4 rounded border-[#CBD5E1] text-[#1D4ED8] focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
            />
            Mezclar las opciones
          </label>
          <p className="text-xs text-[#475569] sm:ml-auto">
            Los filtros por unidad, tema, dificultad y etiquetas se ajustan en
            «Configurar sesión».
          </p>
        </div>
      </section>

      <div
        role="tablist"
        aria-label="Contenido del banco"
        className="mb-4 flex gap-6 border-b border-[#CBD5E1]"
      >
        <button
          ref={tabPreguntasRef}
          type="button"
          role="tab"
          id="tab-preguntas"
          aria-selected={pestana === 'preguntas'}
          aria-controls="panel-preguntas"
          tabIndex={pestana === 'preguntas' ? 0 : -1}
          onClick={() => seleccionarPestana('preguntas')}
          onKeyDown={handleTabTeclado}
          className={`-mb-px border-b-2 px-1 pb-2.5 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2 ${
            pestana === 'preguntas'
              ? 'border-[#1D4ED8] text-[#1D4ED8]'
              : 'border-transparent text-[#475569] hover:text-[#0F172A]'
          }`}
        >
          Preguntas ({totalPreguntas})
        </button>
        <button
          ref={tabResultadosRef}
          type="button"
          role="tab"
          id="tab-resultados"
          aria-selected={pestana === 'resultados'}
          aria-controls="panel-resultados"
          tabIndex={pestana === 'resultados' ? 0 : -1}
          onClick={() => seleccionarPestana('resultados')}
          onKeyDown={handleTabTeclado}
          className={`-mb-px border-b-2 px-1 pb-2.5 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2 ${
            pestana === 'resultados'
              ? 'border-[#1D4ED8] text-[#1D4ED8]'
              : 'border-transparent text-[#475569] hover:text-[#0F172A]'
          }`}
        >
          Resultados ({resultados.length})
        </button>
      </div>

      {pestana === 'preguntas' ? (
        <div
          id="panel-preguntas"
          role="tabpanel"
          aria-labelledby="tab-preguntas"
        >
          <div className="mb-3 flex justify-end">
            <button
              type="button"
              onClick={() => setCreando(true)}
              className="inline-flex items-center gap-2 rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2 text-sm font-medium text-[#0F172A] transition hover:bg-[#F1F5F9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              Nueva pregunta
            </button>
          </div>

          {cargando ? (
            <p className="text-sm text-[#475569]">Cargando preguntas...</p>
          ) : preguntas.length === 0 ? (
            <p className="rounded-xl border border-[#CBD5E1] bg-white p-4 text-sm text-[#475569]">
              Este banco no tiene preguntas cargadas.
            </p>
          ) : (
            <div className="overflow-x-auto rounded-xl border border-[#CBD5E1] bg-white">
              <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                <thead className="bg-[#F1F5F9] text-xs font-semibold text-[#475569]">
                  <tr>
                    <th scope="col" className="w-12 px-3 py-2.5">
                      N.º
                    </th>
                    <th scope="col" className="px-3 py-2.5">
                      Enunciado
                    </th>
                    <th scope="col" className="px-3 py-2.5">
                      Tema
                    </th>
                    <th scope="col" className="px-3 py-2.5">
                      Dificultad
                    </th>
                    <th scope="col" className="px-3 py-2.5">
                      Tipo
                    </th>
                    <th scope="col" className="px-3 py-2.5 text-right">
                      Acciones
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {preguntas.map((pregunta, indice) => (
                    <tr
                      key={pregunta.id}
                      className="border-t border-[#E2E8F0] align-top"
                    >
                      <td className="px-3 py-3 text-xs font-semibold text-[#475569]">
                        {indice + 1}
                      </td>
                      <td className="px-3 py-3 text-[#0F172A]">
                        {pregunta.enunciado}
                      </td>
                      <td className="px-3 py-3 text-[#475569]">
                        {pregunta.tema}
                      </td>
                      <td className="px-3 py-3 text-[#475569]">
                        {pregunta.dificultad
                          ? ETIQUETA_DIFICULTAD[pregunta.dificultad]
                          : 'Sin especificar'}
                      </td>
                      <td className="px-3 py-3 text-[#475569]">
                        {pregunta.tipo === 'unica' ? 'Única' : 'Múltiple'}
                      </td>
                      <td className="px-3 py-3">
                        <div className="flex justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() => setEditando(pregunta)}
                            aria-label={`Editar pregunta ${indice + 1}`}
                            className="rounded-lg border border-[#CBD5E1] bg-white p-1.5 text-[#0F172A] hover:bg-[#F1F5F9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
                          >
                            <Edit2 className="h-4 w-4" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setEliminandoPregunta(pregunta)}
                            disabled={preguntas.length <= 1}
                            aria-label={`Eliminar pregunta ${indice + 1}`}
                            title={
                              preguntas.length <= 1
                                ? 'El banco debe conservar al menos una pregunta.'
                                : undefined
                            }
                            className="rounded-lg border border-[#CBD5E1] bg-white p-1.5 text-[#B91C1C] hover:bg-[#FEE2E2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B91C1C] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40"
                          >
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      ) : (
        <div
          id="panel-resultados"
          role="tabpanel"
          aria-labelledby="tab-resultados"
        >
          {resultados.length === 0 ? (
            <p className="rounded-xl border border-[#CBD5E1] bg-white p-4 text-sm text-[#475569]">
              Aún no hay sesiones completadas de este banco.
            </p>
          ) : (
            <ul className="space-y-2">
              {resultados.map((resultado, indice) => (
                <li
                  key={resultado.id ?? `${resultado.fecha}-${indice}`}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#CBD5E1] bg-white px-4 py-3"
                >
                  <span className="text-sm font-medium text-[#475569]">
                    {formatearFecha(resultado.fecha)}
                  </span>
                  <span className="text-sm font-semibold text-[#0F172A]">
                    {resultado.puntajeTotal} / {resultado.totalPreguntas}
                    <span className="ml-2 text-xs font-medium text-[#475569]">
                      {resultado.porcentaje}% de acierto
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      {configurando && (
        <IniciarDesdeBancoModal
          bancoDetalle={bancoDetalle}
          opcionesIniciales={{
            ordenAleatorioPreguntas,
            ordenAleatorioOpciones,
          }}
          onCerrar={() => setConfigurando(false)}
          onIniciar={(seleccion, opciones) => {
            setConfigurando(false);
            onIniciarSesion(seleccion, opciones);
          }}
        />
      )}

      {editando && (
        <PreguntaFormModal
          preguntaInicial={editando}
          onCerrar={() => setEditando(null)}
          onGuardar={async (datos) => {
            await actualizarPreguntaEnBanco({
              id: editando.id,
              bancoId: editando.bancoId,
              enunciado: datos.enunciado,
              opciones: datos.opciones,
              respuestaCorrecta: datos.respuestaCorrecta,
              tipo: datos.tipo,
              justificacion: datos.justificacion,
              unidad: datos.unidad ?? '',
              tema: datos.tema ?? '',
              etiquetas: datos.etiquetas ?? [],
              ...(datos.dificultad ? { dificultad: datos.dificultad } : {}),
            });
            setEditando(null);
            await refrescarTodo();
          }}
        />
      )}

      {creando && (
        <PreguntaFormModal
          unidadPorDefecto={preguntas[0]?.unidad ?? ''}
          temaPorDefecto={preguntas[0]?.tema ?? ''}
          onCerrar={() => setCreando(false)}
          onGuardar={async (datos) => {
            await crearPreguntaEnBanco(bancoId, {
              enunciado: datos.enunciado,
              opciones: datos.opciones,
              respuestaCorrecta: datos.respuestaCorrecta,
              tipo: datos.tipo,
              justificacion: datos.justificacion,
              unidad: datos.unidad ?? '',
              tema: datos.tema ?? '',
              etiquetas: datos.etiquetas ?? [],
              ...(datos.dificultad ? { dificultad: datos.dificultad } : {}),
            });
            setCreando(false);
            await refrescarTodo();
          }}
        />
      )}

      {eliminandoPregunta && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="dialog-eliminar-pregunta-titulo"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/60 p-4"
        >
          <div className="w-full max-w-md rounded-2xl border border-[#CBD5E1] bg-white p-6">
            <h2
              id="dialog-eliminar-pregunta-titulo"
              className="text-lg font-bold text-[#0F172A]"
            >
              ¿Eliminar esta pregunta?
            </h2>
            <p className="mt-2 text-sm text-[#475569]">
              Se quitará del banco «{bancoDetalle.banco.nombre}». Esta acción no
              se puede deshacer.
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setEliminandoPregunta(null)}
                className="rounded-xl border border-[#CBD5E1] bg-white px-4 py-2 text-sm font-medium text-[#0F172A] hover:bg-[#F1F5F9]"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={() => void handleEliminarPregunta()}
                className="rounded-xl bg-[#B91C1C] px-4 py-2 text-sm font-semibold text-white hover:bg-[#991B1B]"
              >
                Eliminar pregunta
              </button>
            </div>
          </div>
        </div>
      )}

      {confirmarEliminarBanco && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="dialog-eliminar-banco-abierto-titulo"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/60 p-4"
        >
          <div className="w-full max-w-md rounded-2xl border border-[#CBD5E1] bg-white p-6">
            <h2
              id="dialog-eliminar-banco-abierto-titulo"
              className="text-lg font-bold text-[#0F172A]"
            >
              ¿Eliminar banco?
            </h2>
            <p className="mt-2 text-sm text-[#475569]">
              Se eliminará el banco «{bancoDetalle.banco.nombre}» y todas sus
              preguntas. El historial previo se conservará.
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setConfirmarEliminarBanco(false)}
                className="rounded-xl border border-[#CBD5E1] bg-white px-4 py-2 text-sm font-medium text-[#0F172A] hover:bg-[#F1F5F9]"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={() => void handleEliminarBanco()}
                className="rounded-xl bg-[#B91C1C] px-4 py-2 text-sm font-semibold text-white hover:bg-[#991B1B]"
              >
                Eliminar banco
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
