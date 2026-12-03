import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  History,
  Home,
  LogOut,
  Maximize2,
  Minimize2,
  X,
  XCircle,
} from 'lucide-react';
import {
  evaluarRespuesta,
  letraOpcion,
} from '@/domain/motorCuestionario';
import type {
  DetalleBanco,
  ModoValidacion,
  NuevoResultadoSesion,
  PreguntaEnSesion,
  RespuestaRegistrada,
} from '@/domain/tipos';

interface DatosBancoSesion {
  bancoId: number;
  materiaNombre: string;
  bancoNombre: string;
}

interface SesionCuestionarioScreenProps {
  nombreSesion: string;
  preguntas: PreguntaEnSesion[];
  modo: ModoValidacion;
  datosBanco?: DatosBancoSesion;
  onFinalizarSesion: (resultado: NuevoResultadoSesion) => Promise<void>;
  onSalirSinGuardar: () => void;
  onIrHistorial: () => void;
}

const CLAVE_VISTA_AMPLIA = 'arquiparty-sesion-vista-amplia';

function leerVistaAmplia(): boolean {
  try {
    return localStorage.getItem(CLAVE_VISTA_AMPLIA) === 'amplia';
  } catch {
    return false;
  }
}

export function SesionCuestionarioScreen({
  nombreSesion,
  preguntas,
  modo,
  datosBanco,
  onFinalizarSesion,
  onSalirSinGuardar,
  onIrHistorial,
}: SesionCuestionarioScreenProps) {
  const [indiceActual, setIndiceActual] = useState(0);
  const [seleccionadas, setSeleccionadas] = useState<number[]>([]);
  const [confirmada, setConfirmada] = useState(false);
  const [respuestas, setRespuestas] = useState<RespuestaRegistrada[]>([]);
  const [confirmandoSalida, setConfirmandoSalida] = useState(false);
  const [finalizada, setFinalizada] = useState(false);
  const [errorGuardado, setErrorGuardado] = useState<string | null>(null);
  const [guardando, setGuardando] = useState(false);
  const [vistaAmplia, setVistaAmplia] = useState<boolean>(leerVistaAmplia);

  const botonSalirRef = useRef<HTMLButtonElement | null>(null);
  const dialogoSalidaRef = useRef<HTMLDivElement | null>(null);

  const itemActual = preguntas[indiceActual];
  const ultimaRespuesta = confirmada
    ? respuestas[respuestas.length - 1]
    : undefined;

  const toggleOpcion = (idx: number) => {
    if (confirmada || !itemActual) return;

    if (itemActual.pregunta.tipo === 'unica') {
      setSeleccionadas([idx]);
      return;
    }

    setSeleccionadas((prev) =>
      prev.includes(idx) ? prev.filter((item) => item !== idx) : [...prev, idx],
    );
  };

  const handleConfirmar = () => {
    if (confirmada || seleccionadas.length === 0 || !itemActual) return;

    const { esCorrecta, puntaje } = evaluarRespuesta(itemActual, seleccionadas);
    const registro: RespuestaRegistrada = {
      posicion: indiceActual + 1,
      preguntaId: itemActual.pregunta.id,
      enunciado: itemActual.pregunta.enunciado,
      opcionesMostradas: itemActual.opcionesMostradas,
      seleccionadas: [...seleccionadas],
      correctasMostradas: itemActual.correctasMostradas,
      justificacion: itemActual.pregunta.justificacion,
      esCorrecta,
      puntaje,
    };

    setRespuestas((prev) => [...prev, registro]);
    setConfirmada(true);
  };

  const handleSiguienteOFinalizar = async () => {
    if (!confirmada) return;

    if (indiceActual + 1 < preguntas.length) {
      setIndiceActual((prev) => prev + 1);
      setSeleccionadas([]);
      setConfirmada(false);
      return;
    }

    const totalPreguntas = preguntas.length;
    const puntajeTotal = Number(
      respuestas.reduce((acc, r) => acc + r.puntaje, 0).toFixed(2),
    );
    const porcentaje =
      totalPreguntas > 0
        ? Math.round((puntajeTotal / totalPreguntas) * 100)
        : 0;

    setGuardando(true);
    setErrorGuardado(null);
    try {
      const base = {
        nombreSesion,
        fecha: new Date().toISOString(),
        totalPreguntas,
        puntajeTotal,
        porcentaje,
      };

      let resultado: NuevoResultadoSesion;
      if (modo === 'banco' && datosBanco) {
        const detalleBanco: DetalleBanco[] = respuestas.map((respuesta) => {
          const item = preguntas.find(
            (pregunta) => pregunta.pregunta.id === respuesta.preguntaId,
          );
          const pregunta = item?.pregunta;
          const detalle: DetalleBanco = {
            preguntaId: respuesta.preguntaId,
            unidad: pregunta?.unidad?.trim() || 'Sin unidad',
            tema: pregunta?.tema?.trim() || 'Sin tema',
            puntaje: respuesta.puntaje,
          };
          if (pregunta?.dificultad) {
            detalle.dificultad = pregunta.dificultad;
          }
          return detalle;
        });

        resultado = {
          ...base,
          modo: 'banco',
          bancoId: datosBanco.bancoId,
          materiaNombre: datosBanco.materiaNombre,
          bancoNombre: datosBanco.bancoNombre,
          detalleBanco,
        };
      } else {
        resultado = {
          ...base,
          modo: 'instantaneo',
          detalleInstantaneo: respuestas.map((respuesta) => ({
            posicion: respuesta.posicion,
            puntaje: respuesta.puntaje,
          })),
        };
      }

      await onFinalizarSesion(resultado);
    } catch (err) {
      setErrorGuardado(
        err instanceof Error
          ? err.message
          : 'No se pudo guardar el resultado en el navegador.',
      );
    } finally {
      setGuardando(false);
      setFinalizada(true);
    }
  };

  const cerrarDialogoSalida = () => {
    setConfirmandoSalida(false);
    botonSalirRef.current?.focus();
  };

  // Las acciones se leen desde un ref para que el atajo de teclado no dependa
  // de funciones que cambian en cada render.
  const accionesRef = useRef({
    confirmar: handleConfirmar,
    avanzar: handleSiguienteOFinalizar,
    alternar: toggleOpcion,
  });

  useEffect(() => {
    accionesRef.current = {
      confirmar: handleConfirmar,
      avanzar: handleSiguienteOFinalizar,
      alternar: toggleOpcion,
    };
  });

  useEffect(() => {
    try {
      localStorage.setItem(
        CLAVE_VISTA_AMPLIA,
        vistaAmplia ? 'amplia' : 'centrada',
      );
    } catch {
      // La preferencia es opcional: si el navegador la bloquea, seguimos igual.
    }
  }, [vistaAmplia]);

  useEffect(() => {
    if (!confirmandoSalida) return;
    const primero = dialogoSalidaRef.current?.querySelector<HTMLElement>(
      'button:not([disabled])',
    );
    primero?.focus();
  }, [confirmandoSalida]);

  useEffect(() => {
    const alPresionarTecla = (event: KeyboardEvent) => {
      if (event.defaultPrevented) return;
      if (event.metaKey || event.ctrlKey || event.altKey) return;

      if (finalizada) return;

      if (event.key === 'Escape') {
        if (confirmandoSalida) {
          setConfirmandoSalida(false);
          botonSalirRef.current?.focus();
        } else {
          setConfirmandoSalida(true);
        }
        return;
      }

      if (confirmandoSalida) {
        if (event.key !== 'Tab') return;

        const botones = Array.from(
          dialogoSalidaRef.current?.querySelectorAll<HTMLElement>(
            'button:not([disabled])',
          ) ?? [],
        );
        if (botones.length === 0) return;

        const primero = botones[0];
        const ultimo = botones[botones.length - 1];
        const activo = document.activeElement;

        if (event.shiftKey && activo === primero) {
          event.preventDefault();
          ultimo.focus();
        } else if (!event.shiftKey && activo === ultimo) {
          event.preventDefault();
          primero.focus();
        }
        return;
      }

      if (finalizada || !itemActual) return;

      if (event.key === 'Enter') {
        // Si el foco está en un botón, dejamos que su activación nativa actúe.
        const enBoton =
          event.target instanceof HTMLElement &&
          event.target.closest('button') !== null;
        if (enBoton) return;

        event.preventDefault();
        if (confirmada) {
          if (!guardando) void accionesRef.current.avanzar();
        } else {
          accionesRef.current.confirmar();
        }
        return;
      }

      if (!confirmada && /^[1-9]$/.test(event.key)) {
        const idx = Number(event.key) - 1;
        if (idx < itemActual.opcionesMostradas.length) {
          event.preventDefault();
          accionesRef.current.alternar(idx);
        }
      }
    };

    window.addEventListener('keydown', alPresionarTecla);
    return () => window.removeEventListener('keydown', alPresionarTecla);
  }, [confirmada, confirmandoSalida, finalizada, guardando, itemActual]);

  if (finalizada) {
    const totalPreguntas = preguntas.length;
    const puntajeTotal = Number(
      respuestas.reduce((acc, r) => acc + r.puntaje, 0).toFixed(2),
    );
    const porcentaje =
      totalPreguntas > 0
        ? Math.round((puntajeTotal / totalPreguntas) * 100)
        : 0;
    const fallos = respuestas.filter((r) => r.puntaje < 1);

    return (
      <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
        <div
          className={`mx-auto px-4 py-8 ${
            vistaAmplia ? 'max-w-[1400px]' : 'max-w-3xl'
          }`}
        >
          <section className="rounded-2xl border border-[#CBD5E1] bg-white p-6">
            <h1 className="text-2xl font-bold text-[#0F172A]">
              Resumen de la sesión
            </h1>
            <p className="mt-1 text-sm text-[#475569]">{nombreSesion}</p>

            {errorGuardado && (
              <div
                role="alert"
                className="mt-4 rounded-xl border-2 border-[#B91C1C] bg-[#FEE2E2] px-4 py-3 text-sm font-medium text-[#7F1D1D]"
              >
                {errorGuardado}
              </div>
            )}

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] p-4">
                <div className="text-xs font-medium text-[#475569]">
                  Puntaje total
                </div>
                <div className="mt-1 text-2xl font-bold text-[#0F172A]">
                  {puntajeTotal} / {totalPreguntas}
                </div>
              </div>
              <div className="rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] p-4">
                <div className="text-xs font-medium text-[#475569]">
                  Porcentaje
                </div>
                <div className="mt-1 text-2xl font-bold text-[#0F172A]">
                  {porcentaje}%
                </div>
              </div>
              <div className="rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] p-4">
                <div className="text-xs font-medium text-[#475569]">
                  Para repasar (&lt; 1 punto)
                </div>
                <div className="mt-1 text-2xl font-bold text-[#0F172A]">
                  {fallos.length}
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onSalirSinGuardar}
                className="inline-flex items-center gap-2 rounded-xl bg-[#1D4ED8] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1E40AF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
              >
                <Home className="h-4 w-4" aria-hidden="true" />
                Nuevo cuestionario
              </button>
              <button
                type="button"
                onClick={onIrHistorial}
                className="inline-flex items-center gap-2 rounded-xl border border-[#CBD5E1] bg-white px-5 py-2.5 text-sm font-medium text-[#0F172A] transition hover:bg-[#F1F5F9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
              >
                <History className="h-4 w-4" aria-hidden="true" />
                Ver historial
              </button>
            </div>
          </section>

          <section className="mt-6 rounded-2xl border border-[#CBD5E1] bg-white p-6">
            <h2 className="text-base font-bold text-[#0F172A]">
              Preguntas para revisar ({fallos.length})
            </h2>
            {fallos.length === 0 ? (
              <p className="mt-3 text-sm font-medium text-[#14532D]">
                Obtuviste el puntaje máximo en todas las preguntas.
              </p>
            ) : (
              <ul className="mt-4 space-y-4">
                {fallos.map((item) => (
                  <li
                    key={item.posicion}
                    className="rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[#475569]">
                        Pregunta {item.posicion}
                      </span>
                      <span className="rounded-lg border border-[#B91C1C] bg-[#FEE2E2] px-2.5 py-0.5 text-xs font-semibold text-[#7F1D1D]">
                        Puntaje: {Number(item.puntaje.toFixed(2))}
                      </span>
                    </div>
                    <p className="mt-2 text-sm font-semibold text-[#0F172A]">
                      {item.enunciado}
                    </p>
                    <p className="mt-2 text-sm text-[#14532D]">
                      <span className="font-semibold">Correcta(s):</span>{' '}
                      {item.correctasMostradas
                        .map(
                          (idx) =>
                            `${letraOpcion(idx)}) ${item.opcionesMostradas[idx]}`,
                        )
                        .join(' · ')}
                    </p>
                    <p className="mt-1.5 text-sm text-[#475569]">
                      <span className="font-semibold text-[#0F172A]">
                        Justificación:
                      </span>{' '}
                      {item.justificacion}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </div>
    );
  }

  if (!itemActual) {
    return null;
  }

  const esUltima = indiceActual + 1 === preguntas.length;
  const seleccionadasSet = new Set(seleccionadas);
  const correctasSet = new Set(itemActual.correctasMostradas);
  const progreso = Math.round(((indiceActual + 1) / preguntas.length) * 100);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      <div
        className={`mx-auto flex min-h-screen w-full flex-col px-4 py-6 sm:px-6 lg:py-8 ${
          vistaAmplia ? 'max-w-[1600px]' : 'max-w-4xl'
        }`}
      >
        <header className="flex flex-wrap items-center gap-3">
          <button
            ref={botonSalirRef}
            type="button"
            onClick={() => setConfirmandoSalida(true)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2 text-sm font-medium text-[#0F172A] transition hover:bg-[#F1F5F9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
          >
            <LogOut className="h-4 w-4" aria-hidden="true" />
            Salir
          </button>

          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-[#0F172A]">
              {nombreSesion}
            </p>
            <p className="truncate text-xs text-[#475569]">
              {datosBanco
                ? `${datosBanco.materiaNombre} · ${datosBanco.bancoNombre}`
                : 'Cuestionario instantáneo'}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setVistaAmplia((valor) => !valor)}
            aria-pressed={vistaAmplia}
            className="hidden shrink-0 items-center gap-1.5 rounded-xl border border-[#CBD5E1] bg-white px-3 py-2 text-sm font-medium text-[#0F172A] transition hover:bg-[#F1F5F9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2 lg:inline-flex"
          >
            {vistaAmplia ? (
              <Minimize2 className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Maximize2 className="h-4 w-4" aria-hidden="true" />
            )}
            <span className="hidden sm:inline">
              {vistaAmplia ? 'Vista centrada' : 'Vista amplia'}
            </span>
          </button>

          <span className="shrink-0 rounded-lg border border-[#CBD5E1] bg-white px-3 py-1.5 text-sm font-bold text-[#0F172A]">
            {indiceActual + 1} de {preguntas.length}
          </span>
        </header>

        <div
          role="progressbar"
          aria-label="Progreso de la sesión"
          aria-valuemin={1}
          aria-valuemax={preguntas.length}
          aria-valuenow={indiceActual + 1}
          className="mt-4 h-2 w-full overflow-hidden rounded-full bg-[#E2E8F0]"
        >
          <div
            className="h-full rounded-full bg-[#1D4ED8] transition-all duration-300"
            style={{ width: `${progreso}%` }}
          />
        </div>

        <div
          className={`mt-6 grid flex-1 items-start gap-6 ${
            vistaAmplia
              ? 'lg:grid-cols-[minmax(0,1fr)_24rem]'
              : 'lg:grid-cols-[minmax(0,1fr)_20rem]'
          }`}
        >
          <main
            className={`rounded-2xl border border-[#CBD5E1] bg-white p-6 ${
              vistaAmplia ? 'lg:p-8' : ''
            }`}
          >
            <span className="inline-flex rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] px-2.5 py-1 text-xs font-semibold text-[#475569]">
              {itemActual.pregunta.tipo === 'unica'
                ? 'Selecciona una'
                : 'Selecciona todas las correctas'}
            </span>
            <h1
              className={`mt-3 text-lg font-semibold leading-relaxed text-[#0F172A] ${
                vistaAmplia ? 'lg:text-2xl' : 'lg:text-xl'
              }`}
            >
              {itemActual.pregunta.enunciado}
            </h1>

          <div
            role={
              itemActual.pregunta.tipo === 'unica' ? 'radiogroup' : 'group'
            }
            aria-label="Opciones de respuesta"
            className="mt-6 space-y-3"
          >
            {itemActual.opcionesMostradas.map((texto, idx) => {
              const estaSeleccionada = seleccionadasSet.has(idx);
              const esCorrecta = correctasSet.has(idx);

              let estiloTarjeta =
                'border-[#CBD5E1] bg-white text-[#0F172A] hover:bg-[#F8FAFC]';
              let etiquetaEstado: 'correcta' | 'incorrecta' | null = null;

              if (!confirmada && estaSeleccionada) {
                estiloTarjeta =
                  'border-[#1D4ED8] bg-[#EFF6FF] text-[#0F172A]';
              } else if (confirmada && ultimaRespuesta) {
                if (ultimaRespuesta.esCorrecta) {
                  if (estaSeleccionada) {
                    estiloTarjeta =
                      'border-[#15803D] bg-[#DCFCE7] text-[#14532D]';
                    etiquetaEstado = 'correcta';
                  }
                } else {
                  if (esCorrecta) {
                    estiloTarjeta =
                      'border-[#15803D] bg-[#DCFCE7] text-[#14532D]';
                    etiquetaEstado = 'correcta';
                  } else if (estaSeleccionada) {
                    estiloTarjeta =
                      'border-[#B91C1C] bg-[#FEE2E2] text-[#7F1D1D]';
                    etiquetaEstado = 'incorrecta';
                  }
                }
              }

              let estiloLetra = 'border-[#CBD5E1] bg-white text-[#0F172A]';
              if (etiquetaEstado === 'correcta') {
                estiloLetra = 'border-[#15803D] bg-[#15803D] text-white';
              } else if (etiquetaEstado === 'incorrecta') {
                estiloLetra = 'border-[#B91C1C] bg-[#B91C1C] text-white';
              } else if (!confirmada && estaSeleccionada) {
                estiloLetra = 'border-[#1D4ED8] bg-[#1D4ED8] text-white';
              }

              return (
                <button
                  key={`${itemActual.pregunta.id}-${idx}`}
                  type="button"
                  role={
                    itemActual.pregunta.tipo === 'unica'
                      ? 'radio'
                      : 'checkbox'
                  }
                  aria-checked={estaSeleccionada}
                  disabled={confirmada}
                  onClick={() => toggleOpcion(idx)}
                  className={`flex w-full items-center justify-between gap-3 rounded-xl border-2 px-4 py-3.5 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2 disabled:cursor-default ${
                    vistaAmplia ? 'lg:px-5 lg:py-4' : ''
                  } ${estiloTarjeta}`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border text-sm font-bold transition ${estiloLetra}`}
                    >
                      {letraOpcion(idx)}
                    </span>
                    <span className="text-base font-medium">{texto}</span>
                  </div>

                  {etiquetaEstado === 'correcta' && (
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-[#15803D] px-2.5 py-1 text-xs font-semibold text-white">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      Correcta
                    </span>
                  )}

                  {etiquetaEstado === 'incorrecta' && (
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-[#B91C1C] px-2.5 py-1 text-xs font-semibold text-white">
                      <X className="h-3.5 w-3.5" aria-hidden="true" />
                      Incorrecta
                    </span>
                  )}
                </button>
              );
            })}
          </div>
          </main>

          <aside aria-live="polite" className="lg:sticky lg:top-8">
            {confirmada && ultimaRespuesta ? (
              <div
                className={`rounded-2xl border-2 p-5 ${
                  ultimaRespuesta.esCorrecta
                    ? 'border-[#15803D] bg-[#DCFCE7] text-[#14532D]'
                    : 'border-[#B91C1C] bg-[#FEE2E2] text-[#7F1D1D]'
                }`}
              >
                <div className="flex items-center gap-2 text-base font-bold">
                  {ultimaRespuesta.esCorrecta ? (
                    <>
                      <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                      <span>Correcta</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="h-5 w-5" aria-hidden="true" />
                      <span>Incorrecta</span>
                    </>
                  )}
                </div>
                <p className="mt-1 text-sm font-semibold">
                  Puntaje: {Number(ultimaRespuesta.puntaje.toFixed(2))} / 1
                </p>

                <div className="mt-3 rounded-lg border border-[#CBD5E1] bg-white p-3 text-sm text-[#0F172A]">
                  <span className="font-bold">Justificación: </span>
                  {ultimaRespuesta.justificacion}
                </div>
              </div>
            ) : (
              <div className="hidden rounded-2xl border border-dashed border-[#CBD5E1] bg-white/60 p-5 lg:block">
                <p className="text-sm font-semibold text-[#0F172A]">
                  Aún sin confirmar
                </p>
                <p className="mt-1 text-sm text-[#475569]">
                  Elige tu respuesta y confirma para ver aquí el veredicto y la
                  justificación.
                </p>
              </div>
            )}
          </aside>
        </div>

        <footer className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <p className="hidden flex-wrap items-center gap-1.5 text-xs text-[#475569] lg:flex">
            <span>Atajos:</span>
            <kbd className="rounded border border-[#CBD5E1] bg-white px-1.5 py-0.5 font-mono text-[0.7rem] font-semibold text-[#0F172A]">
              1
            </kbd>
            <span>a</span>
            <kbd className="rounded border border-[#CBD5E1] bg-white px-1.5 py-0.5 font-mono text-[0.7rem] font-semibold text-[#0F172A]">
              {itemActual.opcionesMostradas.length}
            </kbd>
            <span>elegir</span>
            <span aria-hidden="true">·</span>
            <kbd className="rounded border border-[#CBD5E1] bg-white px-1.5 py-0.5 font-mono text-[0.7rem] font-semibold text-[#0F172A]">
              Enter
            </kbd>
            <span>confirmar o avanzar</span>
            <span aria-hidden="true">·</span>
            <kbd className="rounded border border-[#CBD5E1] bg-white px-1.5 py-0.5 font-mono text-[0.7rem] font-semibold text-[#0F172A]">
              Esc
            </kbd>
            <span>salir</span>
          </p>

          <div className="ml-auto">
            {!confirmada ? (
              <button
                type="button"
                disabled={seleccionadas.length === 0}
                onClick={handleConfirmar}
                className="rounded-xl bg-[#1D4ED8] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1E40AF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:bg-[#CBD5E1] disabled:text-[#475569]"
              >
                Confirmar
              </button>
            ) : (
              <button
                type="button"
                disabled={guardando}
                onClick={handleSiguienteOFinalizar}
                className="inline-flex items-center gap-2 rounded-xl bg-[#1D4ED8] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1E40AF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2 disabled:opacity-60"
              >
                <span>{esUltima ? 'Finalizar' : 'Siguiente'}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </footer>
      </div>

      {confirmandoSalida && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="dialog-salir-titulo"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/60 p-4"
        >
          <div
            ref={dialogoSalidaRef}
            className="w-full max-w-md rounded-2xl border border-[#CBD5E1] bg-white p-6"
          >
            <h2
              id="dialog-salir-titulo"
              className="text-lg font-bold text-[#0F172A]"
            >
              ¿Salir de la sesión?
            </h2>
            <p className="mt-2 text-sm text-[#475569]">
              Si sales ahora, esta sesión se descartará y no se guardará ningún
              resultado en el historial.
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={cerrarDialogoSalida}
                className="rounded-xl border border-[#CBD5E1] bg-white px-4 py-2 text-sm font-medium text-[#0F172A] transition hover:bg-[#F1F5F9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
              >
                Continuar estudiando
              </button>
              <button
                type="button"
                onClick={onSalirSinGuardar}
                className="rounded-xl bg-[#B91C1C] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#991B1B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B91C1C] focus-visible:ring-offset-2"
              >
                Salir sin guardar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
