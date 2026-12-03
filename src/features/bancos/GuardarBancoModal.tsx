import { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, Plus, Save, X } from 'lucide-react';
import type {
  ErrorValidacionJson,
  Materia,
  PreguntaEnMemoria,
} from '@/domain/tipos';
import { validarJsonImportacion } from '@/domain/validadorJson';
import {
  existeBancoEnMateria,
  guardarOReemplazarBanco,
} from '@/storage/bancosRepo';
import { crearMateria, listarMaterias } from '@/storage/materiasRepo';

interface GuardarBancoModalProps {
  textoJson: string;
  nombreSugerido?: string;
  materiaSugerida?: string;
  nombreArchivo?: string;
  onCerrar: () => void;
  onGuardado: (nombreBanco: string, reemplazado: boolean) => void;
}

export function GuardarBancoModal({
  textoJson,
  nombreSugerido,
  materiaSugerida,
  nombreArchivo,
  onCerrar,
  onGuardado,
}: GuardarBancoModalProps) {
  const [materias, setMaterias] = useState<Materia[]>([]);
  const [materiaId, setMateriaId] = useState<number | ''>('');
  const [nuevaMateria, setNuevaMateria] = useState(materiaSugerida ?? '');
  const [mostrandoNuevaMateria, setMostrandoNuevaMateria] = useState(false);

  const [nombreBanco, setNombreBanco] = useState(
    nombreSugerido ?? (nombreArchivo ? nombreArchivo.replace(/\.json$/i, '') : ''),
  );
  const [unidadComun, setUnidadComun] = useState('');
  const [temaComun, setTemaComun] = useState('');

  const [preguntasH2, setPreguntasH2] = useState<PreguntaEnMemoria[] | null>(
    null,
  );
  const [erroresH2, setErroresH2] = useState<ErrorValidacionJson[]>([]);
  const [errorForm, setErrorForm] = useState<string | null>(null);
  const [pendienteReemplazo, setPendienteReemplazo] = useState(false);
  const [guardando, setGuardando] = useState(false);

  useEffect(() => {
    let cancelado = false;

    async function inicializar() {
      const validacion = validarJsonImportacion(textoJson, 'banco');
      if (!cancelado) {
        if (!validacion.ok) {
          setErroresH2(validacion.errores);
          setPreguntasH2(null);
        } else {
          setErroresH2([]);
          setPreguntasH2(validacion.preguntas);
        }
      }

      try {
        const lista = await listarMaterias();
        if (cancelado) return;
        setMaterias(lista);

        if (materiaSugerida) {
          const norm = materiaSugerida.trim().toLowerCase();
          const coincidencia = lista.find((m) => m.nombreNormalizado === norm);
          if (coincidencia) {
            setMateriaId(coincidencia.id);
          } else {
            setMostrandoNuevaMateria(true);
            setNuevaMateria(materiaSugerida);
          }
        } else if (lista.length > 0) {
          setMateriaId(lista[0].id);
        } else {
          setMostrandoNuevaMateria(true);
        }
      } catch (err) {
        if (!cancelado) {
          setErrorForm(
            err instanceof Error
              ? err.message
              : 'No se pudieron cargar las materias.',
          );
        }
      }
    }

    void inicializar();
    return () => {
      cancelado = true;
    };
  }, [textoJson, materiaSugerida]);

  const faltanUnidades =
    preguntasH2?.some((p) => !p.unidad || !p.unidad.trim()) ?? false;
  const faltanTemas =
    preguntasH2?.some((p) => !p.tema || !p.tema.trim()) ?? false;

  const handleCrearMateriaRapida = async () => {
    setErrorForm(null);
    try {
      const creada = await crearMateria(nuevaMateria);
      setMaterias((prev) =>
        [...prev, creada].sort((a, b) => a.nombre.localeCompare(b.nombre, 'es')),
      );
      setMateriaId(creada.id);
      setNuevaMateria('');
      setMostrandoNuevaMateria(false);
    } catch (err) {
      setErrorForm(
        err instanceof Error ? err.message : 'No se pudo crear la materia.',
      );
    }
  };

  const ejecutarGuardado = async (confirmarReemplazo: boolean) => {
    if (!preguntasH2) return;
    setErrorForm(null);

    let materiaIdFinal = materiaId;
    if (mostrandoNuevaMateria && nuevaMateria.trim()) {
      try {
        const creada = await crearMateria(nuevaMateria);
        setMaterias((prev) => [...prev, creada]);
        materiaIdFinal = creada.id;
        setMateriaId(creada.id);
        setMostrandoNuevaMateria(false);
      } catch (err) {
        setErrorForm(
          err instanceof Error ? err.message : 'No se pudo crear la materia.',
        );
        return;
      }
    }

    if (typeof materiaIdFinal !== 'number') {
      setErrorForm('Selecciona o crea una materia antes de guardar.');
      return;
    }

    if (!nombreBanco.trim()) {
      setErrorForm('El nombre del banco es obligatorio.');
      return;
    }

    if (faltanUnidades && !unidadComun.trim()) {
      setErrorForm(
        'Hay preguntas sin unidad en el JSON; indica una unidad común.',
      );
      return;
    }

    if (faltanTemas && !temaComun.trim()) {
      setErrorForm('Hay preguntas sin tema en el JSON; indica un tema común.');
      return;
    }

    setGuardando(true);
    try {
      if (!confirmarReemplazo) {
        const colision = await existeBancoEnMateria(
          materiaIdFinal,
          nombreBanco,
        );
        if (colision) {
          setPendienteReemplazo(true);
          setGuardando(false);
          return;
        }
      }

      const res = await guardarOReemplazarBanco({
        nombreBanco,
        materiaId: materiaIdFinal,
        preguntas: preguntasH2,
        unidadComun,
        temaComun,
        confirmarReemplazo,
      });

      onGuardado(res.banco.nombre, res.reemplazado);
    } catch (err) {
      setErrorForm(
        err instanceof Error ? err.message : 'No se pudo guardar el banco.',
      );
    } finally {
      setGuardando(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-guardar-banco-titulo"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/60 p-4"
    >
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-[#CBD5E1] bg-white p-6 text-[#0F172A]">
        <div className="flex items-center justify-between gap-2">
          <h2 id="modal-guardar-banco-titulo" className="text-lg font-bold">
            Guardar como banco
          </h2>
          <button
            type="button"
            onClick={onCerrar}
            aria-label="Cerrar"
            className="rounded-lg p-1.5 text-[#475569] hover:bg-[#F1F5F9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {erroresH2.length > 0 && (
          <div
            role="alert"
            className="mt-4 rounded-xl border-2 border-[#B91C1C] bg-[#FEE2E2] p-4 text-sm text-[#7F1D1D]"
          >
            <div className="mb-2 flex items-center gap-2 font-bold">
              <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              Metadatos opcionales inválidos para guardar banco
            </div>
            <ul className="space-y-1">
              {erroresH2.map((e, i) => (
                <li key={`${e.campo}-${i}`}>
                  Pregunta {e.preguntaIndex ?? '-'}: {e.campo} — {e.motivo}
                </li>
              ))}
            </ul>
          </div>
        )}

        {preguntasH2 && (
          <div className="mt-4 space-y-4">
            <div>
              <label
                htmlFor="banco-nombre-input"
                className="mb-1 block text-sm font-medium text-[#0F172A]"
              >
                Nombre del banco
              </label>
              <input
                id="banco-nombre-input"
                type="text"
                value={nombreBanco}
                onChange={(e) => {
                  setNombreBanco(e.target.value);
                  setPendienteReemplazo(false);
                }}
                placeholder="Ej. Parcial 1 — Repaso"
                className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2 text-sm text-[#0F172A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
              />
            </div>

            <div>
              <div className="mb-1 flex items-center justify-between">
                <label
                  htmlFor="banco-materia-select"
                  className="text-sm font-medium text-[#0F172A]"
                >
                  Materia
                </label>
                <button
                  type="button"
                  onClick={() => setMostrandoNuevaMateria((v) => !v)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#1D4ED8] hover:underline"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  {mostrandoNuevaMateria ? 'Elegir existente' : 'Nueva materia'}
                </button>
              </div>

              {!mostrandoNuevaMateria ? (
                <select
                  id="banco-materia-select"
                  value={materiaId}
                  onChange={(e) => {
                    setMateriaId(e.target.value ? Number(e.target.value) : '');
                    setPendienteReemplazo(false);
                  }}
                  className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2 text-sm text-[#0F172A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
                >
                  <option value="">Selecciona una materia...</option>
                  {materias.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.nombre}
                    </option>
                  ))}
                </select>
              ) : (
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={nuevaMateria}
                    onChange={(e) => setNuevaMateria(e.target.value)}
                    placeholder="Nombre de la nueva materia"
                    className="flex-1 rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2 text-sm text-[#0F172A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
                  />
                  <button
                    type="button"
                    onClick={handleCrearMateriaRapida}
                    className="rounded-xl border border-[#CBD5E1] bg-white px-3 py-2 text-xs font-semibold text-[#0F172A] hover:bg-[#F1F5F9]"
                  >
                    Crear
                  </button>
                </div>
              )}
            </div>

            <div>
              <label
                htmlFor="banco-unidad-input"
                className="mb-1 block text-sm font-medium text-[#0F172A]"
              >
                {faltanUnidades
                  ? 'Unidad común (obligatoria para preguntas sin unidad)'
                  : 'Unidad común (opcional, ya presente en el JSON)'}
              </label>
              <input
                id="banco-unidad-input"
                type="text"
                value={unidadComun}
                onChange={(e) => setUnidadComun(e.target.value)}
                placeholder="Ej. Unidad 1"
                className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2 text-sm text-[#0F172A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
              />
            </div>

            <div>
              <label
                htmlFor="banco-tema-input"
                className="mb-1 block text-sm font-medium text-[#0F172A]"
              >
                {faltanTemas
                  ? 'Tema común (obligatorio para preguntas sin tema)'
                  : 'Tema común (opcional, ya presente en el JSON)'}
              </label>
              <input
                id="banco-tema-input"
                type="text"
                value={temaComun}
                onChange={(e) => setTemaComun(e.target.value)}
                placeholder="Ej. Jerarquía de memoria"
                className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2 text-sm text-[#0F172A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
              />
            </div>

            {errorForm && (
              <div
                role="alert"
                className="rounded-xl border-2 border-[#B91C1C] bg-[#FEE2E2] px-3 py-2.5 text-sm font-medium text-[#7F1D1D]"
              >
                {errorForm}
              </div>
            )}

            {pendienteReemplazo && (
              <div
                role="alert"
                className="rounded-xl border-2 border-[#1D4ED8] bg-[#EFF6FF] p-4 text-sm text-[#0F172A]"
              >
                <p className="font-semibold">
                  Ya existe un banco llamado &quot;{nombreBanco.trim()}&quot; en
                  esta materia.
                </p>
                <p className="mt-1 text-[#475569]">
                  Si confirmas, el banco anterior se reemplazará por completo con
                  estas {preguntasH2.length} preguntas.
                </p>
                <div className="mt-3 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setPendienteReemplazo(false)}
                    className="rounded-xl border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs font-medium text-[#0F172A]"
                  >
                    Cancelar
                  </button>
                  <button
                    type="button"
                    disabled={guardando}
                    onClick={() => void ejecutarGuardado(true)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#1D4ED8] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#1E40AF]"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Confirmar reemplazo
                  </button>
                </div>
              </div>
            )}

            {!pendienteReemplazo && (
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={onCerrar}
                  className="rounded-xl border border-[#CBD5E1] bg-white px-4 py-2 text-sm font-medium text-[#0F172A] hover:bg-[#F1F5F9]"
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  disabled={guardando}
                  onClick={() => void ejecutarGuardado(false)}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#1D4ED8] px-5 py-2 text-sm font-semibold text-white hover:bg-[#1E40AF] disabled:opacity-60"
                >
                  <Save className="h-4 w-4" aria-hidden="true" />
                  {guardando ? 'Guardando...' : 'Guardar banco'}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
