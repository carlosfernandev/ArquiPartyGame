import { useEffect, useState } from 'react';
import { Edit2, Plus, Trash2, X } from 'lucide-react';
import type { PreguntaGuardada } from '@/domain/tipos';
import {
  actualizarPreguntaEnBanco,
  crearPreguntaEnBanco,
  eliminarPreguntaDeBanco,
  obtenerPreguntasDeBanco,
  type BancoConDetalle,
} from '@/storage/bancosRepo';
import { PreguntaFormModal } from './PreguntaFormModal';

interface EditarBancoModalProps {
  bancoDetalle: BancoConDetalle;
  onCerrar: () => void;
  onCambio: () => Promise<void>;
}

export function EditarBancoModal({
  bancoDetalle,
  onCerrar,
  onCambio,
}: EditarBancoModalProps) {
  const [preguntas, setPreguntas] = useState<PreguntaGuardada[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [editando, setEditando] = useState<PreguntaGuardada | null>(null);
  const [creando, setCreando] = useState(false);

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
              : 'No se pudieron cargar las preguntas.',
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

  const refrescar = async () => {
    const lista = await obtenerPreguntasDeBanco(bancoDetalle.banco.id);
    setPreguntas(lista);
    await onCambio();
  };

  const handleEliminar = async (preguntaId: number) => {
    setError(null);
    try {
      await eliminarPreguntaDeBanco(bancoDetalle.banco.id, preguntaId);
      await refrescar();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'No se pudo eliminar la pregunta.',
      );
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-editar-banco-titulo"
      className="fixed inset-0 z-40 flex items-center justify-center bg-[#0F172A]/60 p-4"
    >
      <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#CBD5E1] bg-white p-6 text-[#0F172A]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E8F0] pb-4">
          <div>
            <h2 id="modal-editar-banco-titulo" className="text-lg font-bold">
              Preguntas de &quot;{bancoDetalle.banco.nombre}&quot;
            </h2>
            <p className="text-xs text-[#475569]">
              {bancoDetalle.materiaNombre} · {preguntas.length} pregunta
              {preguntas.length === 1 ? '' : 's'}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCreando(true)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#1D4ED8] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#1E40AF]"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              Nueva pregunta
            </button>
            <button
              type="button"
              onClick={onCerrar}
              aria-label="Cerrar"
              className="rounded-lg p-1.5 text-[#475569] hover:bg-[#F1F5F9]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {error && (
          <div
            role="alert"
            className="mt-4 rounded-xl border-2 border-[#B91C1C] bg-[#FEE2E2] px-4 py-2.5 text-sm font-medium text-[#7F1D1D]"
          >
            {error}
          </div>
        )}

        <div className="mt-4">
          {cargando ? (
            <p className="text-sm text-[#475569]">Cargando preguntas...</p>
          ) : (
            <ul className="space-y-3">
              {preguntas.map((p, idx) => (
                <li
                  key={p.id}
                  className="flex flex-wrap items-start justify-between gap-3 rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] p-4"
                >
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-semibold text-[#0F172A]">
                      #{idx + 1} · {p.enunciado}
                    </div>
                    <div className="mt-1 flex flex-wrap gap-2 text-xs text-[#475569]">
                      <span>{p.tipo === 'unica' ? 'Única' : 'Múltiple'}</span>
                      <span>· {p.unidad}</span>
                      <span>· {p.tema}</span>
                      {p.dificultad && <span>· {p.dificultad}</span>}
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setEditando(p)}
                      className="inline-flex items-center gap-1 rounded-xl border border-[#CBD5E1] bg-white px-2.5 py-1.5 text-xs font-medium text-[#0F172A] hover:bg-[#F1F5F9]"
                    >
                      <Edit2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Editar
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleEliminar(p.id)}
                      className="inline-flex items-center gap-1 rounded-xl border border-[#CBD5E1] bg-white px-2.5 py-1.5 text-xs font-medium text-[#B91C1C] hover:bg-[#FEE2E2]"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Eliminar
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {editando && (
        <PreguntaFormModal
          preguntaInicial={editando}
          onCerrar={() => setEditando(null)}
          onGuardar={async (datos) => {
            await actualizarPreguntaEnBanco({
              enunciado: datos.enunciado,
              opciones: datos.opciones,
              respuestaCorrecta: datos.respuestaCorrecta,
              tipo: datos.tipo,
              justificacion: datos.justificacion,
              unidad: datos.unidad ?? '',
              tema: datos.tema ?? '',
              etiquetas: datos.etiquetas ?? [],
              id: editando.id,
              bancoId: editando.bancoId,
              ...(datos.dificultad ? { dificultad: datos.dificultad } : {}),
            });
            setEditando(null);
            await refrescar();
          }}
        />
      )}

      {creando && (
        <PreguntaFormModal
          unidadPorDefecto={preguntas[0]?.unidad ?? ''}
          temaPorDefecto={preguntas[0]?.tema ?? ''}
          onCerrar={() => setCreando(false)}
          onGuardar={async (datos) => {
            await crearPreguntaEnBanco(bancoDetalle.banco.id, {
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
            await refrescar();
          }}
        />
      )}
    </div>
  );
}
