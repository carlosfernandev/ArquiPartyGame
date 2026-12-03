import type { PuntoEvolucion } from '@/domain/analitica';
import {
  construirResumenEvolucion,
  formatearFechaCorta,
} from './formato';

interface EvolucionSesionesProps {
  puntos: PuntoEvolucion[];
}

/**
 * Serie cronológica ascendente de puntajes, incluyendo sesiones instantáneas
 * y de banco (RF-049).
 */
export function EvolucionSesiones({ puntos }: EvolucionSesionesProps) {
  const maximo = puntos.reduce(
    (mayor, punto) => Math.max(mayor, punto.porcentaje),
    0,
  );
  const escala = Math.max(100, maximo);

  return (
    <div>
      <figure
        aria-label={construirResumenEvolucion(puntos)}
        className="rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] p-4"
      >
        <div className="flex h-40 items-end gap-2 sm:gap-3">
          {puntos.map((punto, indice) => {
            const altura = Math.max(2, (punto.porcentaje / escala) * 100);
            const esBanco = punto.modo === 'banco';
            return (
              <div
                key={punto.id ?? `${punto.fecha}-${indice}`}
                className="flex min-w-0 flex-1 flex-col items-center justify-end gap-1 self-stretch"
              >
                <span className="text-[10px] font-semibold text-[#475569]">
                  {Math.round(punto.porcentaje)}%
                </span>
                <div
                  className={`w-full rounded-t-md ${
                    esBanco ? 'bg-[#1D4ED8]' : 'bg-[#0F766E]'
                  }`}
                  style={{ height: `${altura}%` }}
                  title={`${punto.nombreSesion}: ${Math.round(
                    punto.porcentaje,
                  )}%`}
                />
                <span className="w-full truncate text-center text-[10px] text-[#475569]">
                  {formatearFechaCorta(punto.fecha)}
                </span>
              </div>
            );
          })}
        </div>
        <figcaption className="mt-3 flex flex-wrap items-center gap-4 text-xs text-[#475569]">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-[#0F766E]" />
            Instantáneo
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-[#1D4ED8]" />
            Banco
          </span>
          <span>Orden cronológico: de la sesión más antigua a la más reciente.</span>
        </figcaption>
      </figure>
    </div>
  );
}
