import { useState } from 'react';
import { AlertCircle, Plus, Save, Trash2, X } from 'lucide-react';
import type {
  Dificultad,
  ModoValidacion,
  TipoPregunta,
} from '@/domain/tipos';
import { letraOpcion } from '@/domain/motorCuestionario';
import { validarJsonImportacion } from '@/domain/validadorJson';

export interface DatosPreguntaForm {
  enunciado: string;
  opciones: string[];
  respuestaCorrecta: number[];
  tipo: TipoPregunta;
  justificacion: string;
  unidad?: string;
  tema?: string;
  etiquetas?: string[];
  dificultad?: Dificultad;
}

interface PreguntaFormModalProps {
  preguntaInicial?: DatosPreguntaForm;
  /**
   * `'banco'` exige unidad y tema; `'instantaneo'` los deja opcionales
   * (RF-016, RF-027).
   */
  modo?: ModoValidacion;
  unidadPorDefecto?: string;
  temaPorDefecto?: string;
  onCerrar: () => void;
  onGuardar: (datos: DatosPreguntaForm) => Promise<void>;
}

export function PreguntaFormModal({
  preguntaInicial,
  modo = 'banco',
  unidadPorDefecto = '',
  temaPorDefecto = '',
  onCerrar,
  onGuardar,
}: PreguntaFormModalProps) {
  const [enunciado, setEnunciado] = useState(
    preguntaInicial?.enunciado ?? '',
  );
  const [opciones, setOpciones] = useState<string[]>(
    preguntaInicial?.opciones ?? ['', ''],
  );
  const [correctas, setCorrectas] = useState<number[]>(
    preguntaInicial?.respuestaCorrecta ?? [],
  );
  const [justificacion, setJustificacion] = useState(
    preguntaInicial?.justificacion ?? '',
  );
  const [unidad, setUnidad] = useState(
    preguntaInicial?.unidad ?? unidadPorDefecto,
  );
  const [tema, setTema] = useState(preguntaInicial?.tema ?? temaPorDefecto);
  const [etiquetasTexto, setEtiquetasTexto] = useState(
    (preguntaInicial?.etiquetas ?? []).join(', '),
  );
  const [dificultad, setDificultad] = useState<Dificultad | ''>(
    preguntaInicial?.dificultad ?? '',
  );
  const [errores, setErrores] = useState<string[]>([]);
  const [guardando, setGuardando] = useState(false);

  const toggleCorrecta = (idx: number) => {
    setCorrectas((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx],
    );
  };

  const handleAgregarOpcion = () => {
    setOpciones((prev) => [...prev, '']);
  };

  const handleEliminarOpcion = (idx: number) => {
    if (opciones.length <= 2) return;
    setOpciones((prev) => prev.filter((_, i) => i !== idx));
    setCorrectas((prev) =>
      prev
        .filter((i) => i !== idx)
        .map((i) => (i > idx ? i - 1 : i)),
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const etiquetas = etiquetasTexto
      .split(',')
      .map((t) => t.trim())
      .filter((t) => t.length > 0);

    const candidato: Record<string, unknown> = {
      enunciado,
      opciones,
      respuestaCorrecta: correctas,
      justificacion,
    };
    if (unidad.trim()) {
      candidato.unidad = unidad.trim();
    }
    if (tema.trim()) {
      candidato.tema = tema.trim();
    }
    if (etiquetas.length > 0) {
      candidato.etiquetas = etiquetas;
    }
    if (dificultad) {
      candidato.dificultad = dificultad;
    }

    const validacion = validarJsonImportacion(
      JSON.stringify([candidato]),
      modo,
    );

    const mensajesError: string[] = [];
    if (!validacion.ok) {
      for (const err of validacion.errores) {
        mensajesError.push(`${err.campo}: ${err.motivo}`);
      }
    }
    if (modo === 'banco' && !unidad.trim()) {
      mensajesError.push('unidad: La unidad es obligatoria.');
    }
    if (modo === 'banco' && !tema.trim()) {
      mensajesError.push('tema: El tema es obligatorio.');
    }

    if (mensajesError.length > 0 || !validacion.ok) {
      setErrores(mensajesError);
      return;
    }

    const validada = validacion.preguntas[0];
    const datos: DatosPreguntaForm = {
      enunciado: validada.enunciado,
      opciones: validada.opciones,
      respuestaCorrecta: validada.respuestaCorrecta,
      tipo: validada.tipo,
      justificacion: validada.justificacion,
    };
    if (unidad.trim()) {
      datos.unidad = unidad.trim();
    }
    if (tema.trim()) {
      datos.tema = tema.trim();
    }
    if (etiquetas.length > 0) {
      datos.etiquetas = etiquetas;
    }
    if (dificultad) {
      datos.dificultad = dificultad;
    }

    setErrores([]);
    setGuardando(true);
    try {
      await onGuardar(datos);
    } catch (err) {
      setErrores([
        err instanceof Error ? err.message : 'No se pudo guardar la pregunta.',
      ]);
    } finally {
      setGuardando(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-pregunta-titulo"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/60 p-4"
    >
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#CBD5E1] bg-white p-6 text-[#0F172A]">
        <div className="flex items-center justify-between gap-2">
          <h2 id="modal-pregunta-titulo" className="text-lg font-bold">
            {preguntaInicial ? 'Editar pregunta' : 'Nueva pregunta'}
          </h2>
          <button
            type="button"
            onClick={onCerrar}
            aria-label="Cerrar"
            className="rounded-lg p-1.5 text-[#475569] hover:bg-[#F1F5F9]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          {errores.length > 0 && (
            <div
              role="alert"
              className="rounded-xl border-2 border-[#B91C1C] bg-[#FEE2E2] p-3 text-sm text-[#7F1D1D]"
            >
              <div className="mb-1 flex items-center gap-1.5 font-bold">
                <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                Corrige los siguientes campos:
              </div>
              <ul className="list-inside list-disc space-y-0.5">
                {errores.map((msg, i) => (
                  <li key={i}>{msg}</li>
                ))}
              </ul>
            </div>
          )}

          <div>
            <label
              htmlFor="preg-enunciado"
              className="mb-1 block text-sm font-medium"
            >
              Enunciado
            </label>
            <textarea
              id="preg-enunciado"
              rows={2}
              value={enunciado}
              onChange={(e) => setEnunciado(e.target.value)}
              className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] p-2.5 text-sm"
            />
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between">
              <span className="text-sm font-medium">
                Opciones (marca la o las correctas)
              </span>
              <button
                type="button"
                onClick={handleAgregarOpcion}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#1D4ED8] hover:underline"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                Agregar opción
              </button>
            </div>
            <div className="space-y-2">
              {opciones.map((op, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={correctas.includes(idx)}
                    onChange={() => toggleCorrecta(idx)}
                    aria-label={`Marcar opción ${letraOpcion(idx)} como correcta`}
                    className="h-4 w-4 rounded border-[#CBD5E1]"
                  />
                  <span className="w-6 text-center text-xs font-bold text-[#475569]">
                    {letraOpcion(idx)}
                  </span>
                  <input
                    type="text"
                    value={op}
                    onChange={(e) =>
                      setOpciones((prev) =>
                        prev.map((item, i) =>
                          i === idx ? e.target.value : item,
                        ),
                      )
                    }
                    className="flex-1 rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-1.5 text-sm"
                  />
                  {opciones.length > 2 && (
                    <button
                      type="button"
                      onClick={() => handleEliminarOpcion(idx)}
                      aria-label={`Eliminar opción ${letraOpcion(idx)}`}
                      className="rounded-lg p-1.5 text-[#B91C1C] hover:bg-[#FEE2E2]"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div>
            <label
              htmlFor="preg-justificacion"
              className="mb-1 block text-sm font-medium"
            >
              Justificación
            </label>
            <textarea
              id="preg-justificacion"
              rows={2}
              value={justificacion}
              onChange={(e) => setJustificacion(e.target.value)}
              className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] p-2.5 text-sm"
            />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label
                htmlFor="preg-unidad"
                className="mb-1 block text-sm font-medium"
              >
                Unidad
              </label>
              <input
                id="preg-unidad"
                type="text"
                value={unidad}
                onChange={(e) => setUnidad(e.target.value)}
                className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label
                htmlFor="preg-tema"
                className="mb-1 block text-sm font-medium"
              >
                Tema
              </label>
              <input
                id="preg-tema"
                type="text"
                value={tema}
                onChange={(e) => setTema(e.target.value)}
                className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label
                htmlFor="preg-etiquetas"
                className="mb-1 block text-sm font-medium"
              >
                Etiquetas (separadas por coma)
              </label>
              <input
                id="preg-etiquetas"
                type="text"
                value={etiquetasTexto}
                onChange={(e) => setEtiquetasTexto(e.target.value)}
                placeholder="ej. cache, memoria"
                className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label
                htmlFor="preg-dificultad"
                className="mb-1 block text-sm font-medium"
              >
                Dificultad (opcional)
              </label>
              <select
                id="preg-dificultad"
                value={dificultad}
                onChange={(e) =>
                  setDificultad(e.target.value as Dificultad | '')
                }
                className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2 text-sm"
              >
                <option value="">Sin especificar</option>
                <option value="facil">Fácil</option>
                <option value="media">Media</option>
                <option value="dificil">Difícil</option>
              </select>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onCerrar}
              className="rounded-xl border border-[#CBD5E1] bg-white px-4 py-2 text-sm font-medium text-[#0F172A]"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={guardando}
              className="inline-flex items-center gap-2 rounded-xl bg-[#1D4ED8] px-5 py-2 text-sm font-semibold text-white hover:bg-[#1E40AF] disabled:opacity-60"
            >
              <Save className="h-4 w-4" aria-hidden="true" />
              {guardando ? 'Guardando...' : 'Guardar pregunta'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
