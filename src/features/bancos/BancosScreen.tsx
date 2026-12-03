import { useCallback, useEffect, useState } from 'react';
import {
  BookOpen,
  Download,
  Edit2,
  FolderPlus,
  ListChecks,
  Play,
  Trash2,
} from 'lucide-react';
import type { Materia, PreguntaEnMemoria } from '@/domain/tipos';
import type { OpcionesSesion } from '@/domain/motorCuestionario';
import {
  eliminarBanco,
  exportarBancoAJson,
  listarBancosConDetalle,
  type BancoConDetalle,
} from '@/storage/bancosRepo';
import {
  crearMateria,
  eliminarMateria,
  listarMaterias,
  renombrarMateria,
} from '@/storage/materiasRepo';
import { EditarBancoModal } from './EditarBancoModal';
import { BancoDetalle } from './BancoDetalle';
import { IniciarDesdeBancoModal } from './IniciarDesdeBancoModal';

interface BancosScreenProps {
  onIniciarDesdeBanco: (
    preguntas: PreguntaEnMemoria[],
    opciones: OpcionesSesion,
    banco: BancoConDetalle,
  ) => void;
  bancoDestacadoId?: number | null;
  onAbrirBanco: (bancoId: number) => void;
  onVolverAlListado: () => void;
  onBancosCambiados?: () => void;
}

export function BancosScreen({
  onIniciarDesdeBanco,
  bancoDestacadoId,
  onAbrirBanco,
  onVolverAlListado,
  onBancosCambiados,
}: BancosScreenProps) {
  const [materias, setMaterias] = useState<Materia[]>([]);
  const [bancos, setBancos] = useState<BancoConDetalle[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [mensaje, setMensaje] = useState<string | null>(null);

  const [nuevaMateria, setNuevaMateria] = useState('');
  const [editandoMateriaId, setEditandoMateriaId] = useState<number | null>(
    null,
  );
  const [nombreEditado, setNombreEditado] = useState('');
  const [confirmarEliminarBanco, setConfirmarEliminarBanco] =
    useState<BancoConDetalle | null>(null);
  const [editandoBanco, setEditandoBanco] = useState<BancoConDetalle | null>(
    null,
  );
  const [iniciandoBanco, setIniciandoBanco] = useState<BancoConDetalle | null>(
    null,
  );

  const recargar = useCallback(async () => {
    try {
      const [mats, bcs] = await Promise.all([
        listarMaterias(),
        listarBancosConDetalle(),
      ]);
      setMaterias(mats);
      setBancos(bcs);
      setError(null);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'No se pudieron cargar los bancos guardados.',
      );
    } finally {
      setCargando(false);
    }
  }, []);

  useEffect(() => {
    let cancelado = false;

    async function cargarInicial() {
      try {
        const [mats, bcs] = await Promise.all([
          listarMaterias(),
          listarBancosConDetalle(),
        ]);
        if (!cancelado) {
          setMaterias(mats);
          setBancos(bcs);
          setError(null);
        }
      } catch (err) {
        if (!cancelado) {
          setError(
            err instanceof Error
              ? err.message
              : 'No se pudieron cargar los bancos guardados.',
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

  const handleCrearMateria = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setMensaje(null);
    try {
      await crearMateria(nuevaMateria);
      setNuevaMateria('');
      await recargar();
      setMensaje('Materia creada correctamente.');
      onBancosCambiados?.();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'No se pudo crear la materia.',
      );
    }
  };

  const handleGuardarRenombre = async (id: number) => {
    setError(null);
    setMensaje(null);
    try {
      await renombrarMateria(id, nombreEditado);
      setEditandoMateriaId(null);
      setNombreEditado('');
      await recargar();
      setMensaje('Materia renombrada.');
      onBancosCambiados?.();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'No se pudo renombrar la materia.',
      );
    }
  };

  const handleEliminarMateria = async (id: number) => {
    setError(null);
    setMensaje(null);
    try {
      await eliminarMateria(id);
      await recargar();
      setMensaje('Materia eliminada.');
      onBancosCambiados?.();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'No se pudo eliminar la materia.',
      );
    }
  };

  const handleExportar = async (bancoId: number) => {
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

  const handleConfirmarEliminarBanco = async () => {
    if (!confirmarEliminarBanco) return;
    setError(null);
    setMensaje(null);
    try {
      await eliminarBanco(confirmarEliminarBanco.banco.id);
      setConfirmarEliminarBanco(null);
      await recargar();
      setMensaje('Banco eliminado correctamente.');
      onBancosCambiados?.();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'No se pudo eliminar el banco.',
      );
    }
  };

  const bancoSeleccionado =
    bancos.find((item) => item.banco.id === bancoDestacadoId) ?? null;

  if (bancoSeleccionado) {
    return (
      <BancoDetalle
        bancoDetalle={bancoSeleccionado}
        onVolver={onVolverAlListado}
        onIniciarSesion={(preguntas, opciones) =>
          onIniciarDesdeBanco(preguntas, opciones, bancoSeleccionado)
        }
        onCambio={async () => {
          await recargar();
          onBancosCambiados?.();
        }}
        onBancoEliminado={onVolverAlListado}
      />
    );
  }

  const bancosPorMateria = new Map<number, BancoConDetalle[]>();
  for (const b of bancos) {
    const lista = bancosPorMateria.get(b.banco.materiaId) ?? [];
    lista.push(b);
    bancosPorMateria.set(b.banco.materiaId, lista);
  }

  return (
    <div className="text-[#0F172A]">
        <header className="mb-6">
          <h1 className="text-2xl font-bold text-[#0F172A]">
            Bancos guardados y materias
          </h1>
          <p className="mt-1 text-sm text-[#475569]">
            Organización local por materia, unidad y tema.
          </p>
        </header>

        {error && (
          <div
            role="alert"
            className="mb-4 rounded-xl border-2 border-[#B91C1C] bg-[#FEE2E2] px-4 py-3 text-sm font-medium text-[#7F1D1D]"
          >
            {error}
          </div>
        )}

        {mensaje && (
          <div
            role="status"
            className="mb-4 rounded-xl border-2 border-[#15803D] bg-[#DCFCE7] px-4 py-3 text-sm font-medium text-[#14532D]"
          >
            {mensaje}
          </div>
        )}

        <section className="mb-6 rounded-2xl border border-[#CBD5E1] bg-white p-6">
          <h2 className="text-base font-bold text-[#0F172A]">
            Nueva materia
          </h2>
          <form
            onSubmit={handleCrearMateria}
            className="mt-3 flex flex-wrap gap-3"
          >
            <input
              type="text"
              value={nuevaMateria}
              onChange={(e) => setNuevaMateria(e.target.value)}
              placeholder="Nombre de la materia (ej. Sistemas Operativos)"
              className="min-w-[240px] flex-1 rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2 text-sm text-[#0F172A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-[#1D4ED8] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1E40AF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
            >
              <FolderPlus className="h-4 w-4" aria-hidden="true" />
              Crear materia
            </button>
          </form>
        </section>

        {cargando ? (
          <p className="text-sm text-[#475569]">Cargando bancos...</p>
        ) : materias.length === 0 ? (
          <section className="rounded-2xl border border-[#CBD5E1] bg-white p-6 text-sm text-[#475569]">
            Todavía no hay materias ni bancos guardados. Importa un JSON en la
            pantalla principal y selecciona «Guardar como banco».
          </section>
        ) : (
          <div className="space-y-6">
            {materias.map((materia) => {
              const listaBancos = bancosPorMateria.get(materia.id) ?? [];
              const enEdicion = editandoMateriaId === materia.id;

              return (
                <section
                  key={materia.id}
                  className="rounded-2xl border border-[#CBD5E1] bg-white p-6"
                >
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E8F0] pb-3">
                    {enEdicion ? (
                      <div className="flex flex-wrap items-center gap-2">
                        <input
                          type="text"
                          value={nombreEditado}
                          onChange={(e) => setNombreEditado(e.target.value)}
                          className="rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-1.5 text-sm font-semibold text-[#0F172A]"
                        />
                        <button
                          type="button"
                          onClick={() => void handleGuardarRenombre(materia.id)}
                          className="rounded-xl bg-[#1D4ED8] px-3 py-1.5 text-xs font-semibold text-white"
                        >
                          Guardar
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditandoMateriaId(null)}
                          className="rounded-xl border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs font-medium text-[#0F172A]"
                        >
                          Cancelar
                        </button>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <BookOpen
                          className="h-5 w-5 text-[#1D4ED8]"
                          aria-hidden="true"
                        />
                        <h2 className="text-lg font-bold text-[#0F172A]">
                          {materia.nombre}
                        </h2>
                        <span className="rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] px-2 py-0.5 text-xs font-medium text-[#475569]">
                          {listaBancos.length} banco
                          {listaBancos.length === 1 ? '' : 's'}
                        </span>
                      </div>
                    )}

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setEditandoMateriaId(materia.id);
                          setNombreEditado(materia.nombre);
                        }}
                        className="inline-flex items-center gap-1 rounded-xl border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs font-medium text-[#0F172A] hover:bg-[#F1F5F9]"
                      >
                        <Edit2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Renombrar
                      </button>
                      <button
                        type="button"
                        onClick={() => void handleEliminarMateria(materia.id)}
                        className="inline-flex items-center gap-1 rounded-xl border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs font-medium text-[#B91C1C] hover:bg-[#FEE2E2]"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Eliminar materia
                      </button>
                    </div>
                  </div>

                  {listaBancos.length === 0 ? (
                    <p className="text-sm text-[#475569]">
                      Esta materia aún no tiene bancos asociados.
                    </p>
                  ) : (
                    <ul className="space-y-3">
                      {listaBancos.map((item) => (
                        <li
                          key={item.banco.id}
                          id={`banco-${item.banco.id}`}
                          className={`flex flex-wrap items-center justify-between gap-4 rounded-xl border bg-[#F8FAFC] p-4 ${
                            item.banco.id === bancoDestacadoId
                              ? 'border-[#1D4ED8] ring-2 ring-[#1D4ED8] ring-offset-2'
                              : 'border-[#CBD5E1]'
                          }`}
                        >
                          <div>
                            <button
                              type="button"
                              onClick={() => onAbrirBanco(item.banco.id)}
                              className="rounded text-left text-base font-semibold text-[#0F172A] underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
                            >
                              {item.banco.nombre}
                            </button>
                            <div className="mt-1 flex flex-wrap gap-2 text-xs text-[#475569]">
                              <span className="rounded-lg border border-[#CBD5E1] bg-white px-2 py-0.5 font-medium text-[#0F172A]">
                                {item.banco.totalPreguntas} preguntas
                              </span>
                              {item.unidades.length > 0 && (
                                <span>
                                  Unidades: {item.unidades.join(', ')}
                                </span>
                              )}
                              {item.temas.length > 0 && (
                                <span>· Temas: {item.temas.join(', ')}</span>
                              )}
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center gap-2">
                            <button
                              type="button"
                              onClick={() => setIniciandoBanco(item)}
                              className="inline-flex items-center gap-1.5 rounded-xl bg-[#1D4ED8] px-3 py-2 text-xs font-semibold text-white hover:bg-[#1E40AF]"
                            >
                              <Play className="h-3.5 w-3.5" aria-hidden="true" />
                              Iniciar cuestionario
                            </button>
                            <button
                              type="button"
                              onClick={() => setEditandoBanco(item)}
                              className="inline-flex items-center gap-1.5 rounded-xl border border-[#CBD5E1] bg-white px-3 py-2 text-xs font-medium text-[#0F172A] hover:bg-[#F1F5F9]"
                            >
                              <ListChecks
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                              Editar preguntas
                            </button>
                            <button
                              type="button"
                              onClick={() => void handleExportar(item.banco.id)}
                              className="inline-flex items-center gap-1.5 rounded-xl border border-[#CBD5E1] bg-white px-3 py-2 text-xs font-medium text-[#0F172A] hover:bg-[#F1F5F9]"
                            >
                              <Download
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                              Exportar JSON
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmarEliminarBanco(item)}
                              className="inline-flex items-center gap-1.5 rounded-xl border border-[#CBD5E1] bg-white px-3 py-2 text-xs font-medium text-[#B91C1C] hover:bg-[#FEE2E2]"
                            >
                              <Trash2
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                              Eliminar
                            </button>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              );
            })}
          </div>
        )}

      {confirmarEliminarBanco && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="dialog-eliminar-banco-titulo"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/60 p-4"
        >
          <div className="w-full max-w-md rounded-2xl border border-[#CBD5E1] bg-white p-6">
            <h2
              id="dialog-eliminar-banco-titulo"
              className="text-lg font-bold text-[#0F172A]"
            >
              ¿Eliminar banco?
            </h2>
            <p className="mt-2 text-sm text-[#475569]">
              Se eliminará el banco &quot;{confirmarEliminarBanco.banco.nombre}
              &quot; y todas sus preguntas. El historial previo se conservará.
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setConfirmarEliminarBanco(null)}
                className="rounded-xl border border-[#CBD5E1] bg-white px-4 py-2 text-sm font-medium text-[#0F172A]"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={() => void handleConfirmarEliminarBanco()}
                className="rounded-xl bg-[#B91C1C] px-4 py-2 text-sm font-semibold text-white hover:bg-[#991B1B]"
              >
                Eliminar banco
              </button>
            </div>
          </div>
        </div>
      )}
      {editandoBanco && (
        <EditarBancoModal
          bancoDetalle={editandoBanco}
          onCerrar={() => setEditandoBanco(null)}
          onCambio={async () => {
            await recargar();
            onBancosCambiados?.();
          }}
        />
      )}

      {iniciandoBanco && (
        <IniciarDesdeBancoModal
          bancoDetalle={iniciandoBanco}
          onCerrar={() => setIniciandoBanco(null)}
          onIniciar={(preguntas, opciones) => {
            const banco = iniciandoBanco;
            setIniciandoBanco(null);
            onIniciarDesdeBanco(preguntas, opciones, banco);
          }}
        />
      )}
    </div>
  );
}
