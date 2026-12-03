import { Fragment, useState } from 'react';
import { Calendar, CheckCircle2, ChevronDown, ChevronUp } from 'lucide-react';
import type { Dificultad, ResultadoSesion } from '@/domain/tipos';
import { formatearFecha } from './formato';

const ETIQUETA_DIFICULTAD: Record<Dificultad, string> = {
  facil: 'Fácil',
  media: 'Media',
  dificil: 'Difícil',
};

interface ListaResultadosProps {
  resultados: ResultadoSesion[];
}

export function ListaResultados({ resultados }: ListaResultadosProps) {
  const [abiertos, setAbiertos] = useState<number[]>([]);

  const alternarDetalle = (indice: number) => {
    setAbiertos((prev) =>
      prev.includes(indice)
        ? prev.filter((item) => item !== indice)
        : [...prev, indice],
    );
  };

  return (
    <div className="overflow-x-auto rounded-xl border border-[#CBD5E1]">
      <table className="w-full min-w-[640px] border-collapse text-left text-sm">
        <thead className="bg-[#F1F5F9] text-xs font-semibold text-[#475569]">
          <tr>
            <th scope="col" className="px-3 py-2.5">
              Sesión
            </th>
            <th scope="col" className="px-3 py-2.5">
              Modo
            </th>
            <th scope="col" className="px-3 py-2.5 text-right">
              Puntaje
            </th>
            <th scope="col" className="px-3 py-2.5">
              Fecha
            </th>
            <th scope="col" className="px-3 py-2.5 text-right">
              Detalle
            </th>
          </tr>
        </thead>
        <tbody>
          {resultados.map((item, indice) => {
            const esBanco = item.modo === 'banco';
            const abierto = abiertos.includes(indice);
            const clave = item.id ?? `${item.fecha}-${indice}`;

            return (
              <Fragment key={clave}>
                <tr className="border-t border-[#E2E8F0] align-top">
                  <td className="px-3 py-3">
                    <div className="font-semibold text-[#0F172A]">
                      {item.modo === 'banco'
                        ? item.bancoNombre
                        : item.nombreSesion}
                    </div>
                    {item.modo === 'banco' && (
                      <div className="mt-0.5 text-xs text-[#475569]">
                        {item.materiaNombre}
                      </div>
                    )}
                  </td>
                  <td className="px-3 py-3">
                    <span className="inline-flex items-center gap-1 rounded-lg border border-[#CBD5E1] bg-white px-2 py-0.5 text-xs font-medium text-[#475569]">
                      {esBanco ? (
                        <CheckCircle2
                          className="h-3.5 w-3.5 text-[#15803D]"
                          aria-hidden="true"
                        />
                      ) : null}
                      {esBanco ? 'Banco' : 'Instantáneo'}
                    </span>
                  </td>
                  <td className="px-3 py-3 text-right">
                    <div className="font-semibold text-[#0F172A]">
                      {item.puntajeTotal} / {item.totalPreguntas}
                    </div>
                    <div className="text-xs font-medium text-[#475569]">
                      {item.porcentaje}% de acierto
                    </div>
                  </td>
                  <td className="px-3 py-3 text-[#475569]">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar
                        className="h-3.5 w-3.5 shrink-0"
                        aria-hidden="true"
                      />
                      {formatearFecha(item.fecha)}
                    </span>
                  </td>
                  <td className="px-3 py-3 text-right">
                    {esBanco && (
                      <button
                        type="button"
                        onClick={() => alternarDetalle(indice)}
                        aria-expanded={abierto}
                        className="inline-flex items-center gap-1 rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1.5 text-xs font-medium text-[#0F172A] hover:bg-[#F1F5F9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
                      >
                        {abierto ? (
                          <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <ChevronDown
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                        )}
                        {abierto ? 'Ocultar' : 'Ver detalle'}
                      </button>
                    )}
                  </td>
                </tr>

                {esBanco && abierto && (
                  <tr className="border-t border-[#E2E8F0] bg-[#F8FAFC]">
                    <td colSpan={5} className="px-3 py-3">
                      <div className="overflow-x-auto rounded-lg border border-[#E2E8F0] bg-white">
                        <table className="w-full border-collapse text-left text-xs">
                          <thead className="bg-[#F1F5F9] text-[#475569]">
                            <tr>
                              <th scope="col" className="px-3 py-2 font-semibold">
                                Pregunta
                              </th>
                              <th scope="col" className="px-3 py-2 font-semibold">
                                Unidad
                              </th>
                              <th scope="col" className="px-3 py-2 font-semibold">
                                Tema
                              </th>
                              <th scope="col" className="px-3 py-2 font-semibold">
                                Dificultad
                              </th>
                              <th
                                scope="col"
                                className="px-3 py-2 text-right font-semibold"
                              >
                                Puntaje
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            {item.detalleBanco.map((detalle, posicion) => (
                              <tr
                                key={`${detalle.preguntaId}-${posicion}`}
                                className="border-t border-[#E2E8F0] text-[#0F172A]"
                              >
                                <td className="px-3 py-1.5 text-[#475569]">
                                  {posicion + 1}
                                </td>
                                <td className="px-3 py-1.5">{detalle.unidad}</td>
                                <td className="px-3 py-1.5">{detalle.tema}</td>
                                <td className="px-3 py-1.5">
                                  {detalle.dificultad
                                    ? ETIQUETA_DIFICULTAD[detalle.dificultad]
                                    : 'Sin especificar'}
                                </td>
                                <td className="px-3 py-1.5 text-right font-semibold">
                                  {Number(detalle.puntaje.toFixed(2))}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </td>
                  </tr>
                )}
              </Fragment>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
