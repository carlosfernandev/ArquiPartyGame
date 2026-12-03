import { useCallback, useEffect, useMemo, useState } from 'react';
import { Filter, Trash2 } from 'lucide-react';
import type { ResultadoSesion } from '@/domain/tipos';
import {
  calcularRendimiento,
  construirEvolucion,
} from '@/domain/analitica';
import {
  eliminarHistorial,
  listarResultados,
} from '@/storage/resultadosRepo';
import { EvolucionSesiones } from './EvolucionSesiones';
import { ListaResultados } from './ListaResultados';
import { RendimientoPorCategoria } from './RendimientoPorCategoria';

type FiltroPeriodo = 'todo' | '30' | '90';

const ETIQUETA_PERIODO: Record<FiltroPeriodo, string> = {
  todo: 'Todo el historial',
  '30': 'Últimos 30 días',
  '90': 'Últimos 90 días',
};

const DIA_MS = 24 * 60 * 60 * 1000;

export function HistorialScreen() {
  const [resultados, setResultados] = useState<ResultadoSesion[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [confirmandoBorrado, setConfirmandoBorrado] = useState(false);
  const [borrando, setBorrando] = useState(false);

  const [filtroPeriodo, setFiltroPeriodo] = useState<FiltroPeriodo>('todo');
  const [filtroMateria, setFiltroMateria] = useState('todas');
  const [momentoCarga, setMomentoCarga] = useState(0);

  const cargar = useCallback(async (): Promise<ResultadoSesion[]> => {
    const lista = await listarResultados();
    setResultados(lista);
    setMomentoCarga(Date.now());
    return lista;
  }, []);

  useEffect(() => {
    let cancelado = false;

    async function cargarInicial() {
      try {
        const lista = await listarResultados();
        if (!cancelado) {
          setResultados(lista);
          setMomentoCarga(Date.now());
          setError(null);
        }
      } catch (err) {
        if (!cancelado) {
          setError(
            err instanceof Error
              ? err.message
              : 'No se pudo cargar el historial de resultados.',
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
  }, []);

  const materias = useMemo(() => {
    const valores = new Set<string>();
    for (const resultado of resultados) {
      if (resultado.modo === 'banco') {
        valores.add(resultado.materiaNombre);
      }
    }
    return Array.from(valores).sort((a, b) => a.localeCompare(b, 'es'));
  }, [resultados]);

  const filtrados = useMemo(() => {
    const limite =
      filtroPeriodo === 'todo' || momentoCarga === 0
        ? null
        : momentoCarga - Number(filtroPeriodo) * DIA_MS;

    return resultados.filter((resultado) => {
      if (limite !== null) {
        const fecha = new Date(resultado.fecha).getTime();
        if (Number.isFinite(fecha) && fecha < limite) return false;
      }
      if (filtroMateria !== 'todas') {
        if (
          resultado.modo !== 'banco' ||
          resultado.materiaNombre !== filtroMateria
        ) {
          return false;
        }
      }
      return true;
    });
  }, [resultados, filtroMateria, filtroPeriodo, momentoCarga]);

  const evolucion = useMemo(() => construirEvolucion(filtrados), [filtrados]);
  const rendimiento = useMemo(() => calcularRendimiento(filtrados), [filtrados]);
  const haySesionesBanco = filtrados.some(
    (resultado) => resultado.modo === 'banco',
  );

  const resumen = useMemo(() => {
    if (filtrados.length === 0) return null;
    const porcentajes = filtrados.map((resultado) => resultado.porcentaje);
    const promedio = Math.round(
      porcentajes.reduce((suma, valor) => suma + valor, 0) /
        porcentajes.length,
    );
    const mejor = Math.round(Math.max(...porcentajes));
    return {
      promedio,
      mejor,
      ultima: filtrados[0],
      cantidad: filtrados.length,
    };
  }, [filtrados]);

  const hayFiltros = filtroPeriodo !== 'todo' || filtroMateria !== 'todas';

  const handleBorrarHistorial = async () => {
    setBorrando(true);
    setError(null);
    try {
      await eliminarHistorial();
      await cargar();
      setConfirmandoBorrado(false);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'No se pudo borrar el historial.',
      );
    } finally {
      setBorrando(false);
    }
  };

  return (
    <div className="text-[#0F172A]">
      <header className="mb-6 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#0F172A]">Rendimiento</h1>
          <p className="mt-1 text-sm text-[#475569]">
            Sesiones finalizadas, rendimiento por categoría y evolución en el
            tiempo.
          </p>
        </div>
        {resultados.length > 0 && (
          <button
            type="button"
            onClick={() => setConfirmandoBorrado(true)}
            className="inline-flex items-center gap-2 rounded-xl border border-[#FCA5A5] bg-white px-4 py-2.5 text-sm font-medium text-[#B91C1C] transition hover:bg-[#FEE2E2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B91C1C] focus-visible:ring-offset-2"
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
            Borrar historial
          </button>
        )}
      </header>

      {error && (
        <div
          role="alert"
          className="mb-6 rounded-xl border-2 border-[#B91C1C] bg-[#FEE2E2] p-4 text-sm font-medium text-[#7F1D1D]"
        >
          {error}
        </div>
      )}

      {cargando ? (
        <p className="text-sm font-medium text-[#475569]">
          Cargando resultados...
        </p>
      ) : resultados.length === 0 ? (
        <section className="rounded-2xl border border-[#CBD5E1] bg-white p-6">
          <p className="text-sm text-[#475569]">
            Aún no tienes sesiones finalizadas. Importa un JSON y completa un
            cuestionario instantáneo, o inicia uno desde un banco guardado, para
            registrar tu primer resultado.
          </p>
        </section>
      ) : (
        <div className="space-y-6">
          <section
            aria-label="Filtros del historial"
            className="rounded-2xl border border-[#CBD5E1] bg-white p-4"
          >
            <div className="flex flex-wrap items-end gap-4">
              <span className="inline-flex items-center gap-2 pb-2 text-sm font-medium text-[#475569]">
                <Filter className="h-4 w-4" aria-hidden="true" />
                Filtrar
              </span>

              <div>
                <label
                  htmlFor="filtro-materia"
                  className="mb-1 block text-xs font-medium text-[#475569]"
                >
                  Materia
                </label>
                <select
                  id="filtro-materia"
                  value={filtroMateria}
                  onChange={(event) => setFiltroMateria(event.target.value)}
                  className="min-w-[180px] rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2 text-sm text-[#0F172A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
                >
                  <option value="todas">Todas las materias</option>
                  {materias.map((materia) => (
                    <option key={materia} value={materia}>
                      {materia}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="filtro-periodo"
                  className="mb-1 block text-xs font-medium text-[#475569]"
                >
                  Período
                </label>
                <select
                  id="filtro-periodo"
                  value={filtroPeriodo}
                  onChange={(event) =>
                    setFiltroPeriodo(event.target.value as FiltroPeriodo)
                  }
                  className="min-w-[180px] rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2 text-sm text-[#0F172A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
                >
                  {(
                    Object.keys(ETIQUETA_PERIODO) as FiltroPeriodo[]
                  ).map((valor) => (
                    <option key={valor} value={valor}>
                      {ETIQUETA_PERIODO[valor]}
                    </option>
                  ))}
                </select>
              </div>

              <p
                aria-live="polite"
                className="pb-2 text-sm font-medium text-[#475569]"
              >
                {filtrados.length} de {resultados.length} sesiones
              </p>

              {hayFiltros && (
                <button
                  type="button"
                  onClick={() => {
                    setFiltroPeriodo('todo');
                    setFiltroMateria('todas');
                  }}
                  className="mb-0.5 rounded-xl border border-[#CBD5E1] bg-white px-3 py-2 text-sm font-medium text-[#1D4ED8] hover:bg-[#F1F5F9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
                >
                  Limpiar filtros
                </button>
              )}
            </div>
            {filtroMateria !== 'todas' && (
              <p className="mt-2 text-xs text-[#475569]">
                Al filtrar por materia solo se muestran sesiones iniciadas desde
                bancos guardados.
              </p>
            )}
          </section>

          {filtrados.length === 0 ? (
            <section className="rounded-2xl border border-[#CBD5E1] bg-white p-6">
              <p className="text-sm text-[#475569]">
                No hay sesiones que coincidan con los filtros seleccionados.
              </p>
            </section>
          ) : (
            <>
              <div className="grid gap-6 lg:grid-cols-2 lg:items-start">
                <section className="rounded-2xl border border-[#CBD5E1] bg-white p-6">
                  <h2 className="mb-4 text-base font-bold text-[#0F172A]">
                    Puntaje por sesión
                  </h2>
                  <EvolucionSesiones puntos={evolucion} />
                </section>

                <section className="rounded-2xl border border-[#CBD5E1] bg-white p-6">
                  <h2 className="mb-4 text-base font-bold text-[#0F172A]">
                    Resumen
                  </h2>
                  {resumen && (
                    <dl className="divide-y divide-[#E2E8F0]">
                      <div className="flex items-center justify-between gap-3 py-2.5">
                        <dt className="text-sm text-[#475569]">
                          Sesiones contabilizadas
                        </dt>
                        <dd className="text-sm font-semibold text-[#0F172A]">
                          {resumen.cantidad}
                        </dd>
                      </div>
                      <div className="flex items-center justify-between gap-3 py-2.5">
                        <dt className="text-sm text-[#475569]">
                          Promedio de acierto
                        </dt>
                        <dd className="text-sm font-semibold text-[#0F172A]">
                          {resumen.promedio}%
                        </dd>
                      </div>
                      <div className="flex items-center justify-between gap-3 py-2.5">
                        <dt className="text-sm text-[#475569]">Mejor sesión</dt>
                        <dd className="text-sm font-semibold text-[#0F172A]">
                          {resumen.mejor}%
                        </dd>
                      </div>
                      <div className="flex items-center justify-between gap-3 py-2.5">
                        <dt className="text-sm text-[#475569]">
                          Última sesión
                        </dt>
                        <dd className="text-right text-sm font-semibold text-[#0F172A]">
                          {resumen.ultima.modo === 'banco'
                            ? resumen.ultima.bancoNombre
                            : resumen.ultima.nombreSesion}
                        </dd>
                      </div>
                    </dl>
                  )}
                  <p className="mt-3 text-xs text-[#475569]">
                    Las sesiones instantáneas cuentan en el puntaje, pero no en
                    el rendimiento por categoría.
                  </p>
                </section>
              </div>

              <section className="rounded-2xl border border-[#CBD5E1] bg-white p-6">
                <h2 className="text-base font-bold text-[#0F172A]">
                  Rendimiento por categoría
                </h2>
                <p className="mt-1 text-sm text-[#475569]">
                  Promedio de acierto de las respuestas en sesiones iniciadas
                  desde bancos guardados.
                </p>
                {haySesionesBanco ? (
                  <div className="mt-4">
                    <RendimientoPorCategoria rendimiento={rendimiento} />
                  </div>
                ) : (
                  <p className="mt-4 rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] p-4 text-sm text-[#475569]">
                    Todavía no hay sesiones de banco. Inicia un cuestionario
                    desde un banco guardado para ver el rendimiento por materia,
                    unidad, tema y dificultad.
                  </p>
                )}
              </section>

              <section className="rounded-2xl border border-[#CBD5E1] bg-white p-6">
                <h2 className="mb-4 text-base font-bold text-[#0F172A]">
                  Sesiones ({filtrados.length})
                </h2>
                <ListaResultados resultados={filtrados} />
              </section>
            </>
          )}
        </div>
      )}

      {confirmandoBorrado && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="dialog-borrar-historial-titulo"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/60 p-4"
        >
          <div className="w-full max-w-md rounded-2xl border border-[#CBD5E1] bg-white p-6">
            <h2
              id="dialog-borrar-historial-titulo"
              className="text-lg font-bold text-[#0F172A]"
            >
              ¿Borrar todo el historial?
            </h2>
            <p className="mt-2 text-sm text-[#475569]">
              Se eliminarán las {resultados.length} sesiones guardadas, tanto
              instantáneas como de banco. Esta acción no se puede deshacer.
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setConfirmandoBorrado(false)}
                disabled={borrando}
                className="rounded-xl border border-[#CBD5E1] bg-white px-4 py-2 text-sm font-medium text-[#0F172A] hover:bg-[#F1F5F9] disabled:opacity-60"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={() => void handleBorrarHistorial()}
                disabled={borrando}
                className="inline-flex items-center gap-2 rounded-xl bg-[#B91C1C] px-4 py-2 text-sm font-semibold text-white hover:bg-[#991B1B] disabled:opacity-60"
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
                {borrando ? 'Borrando...' : 'Borrar historial'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
