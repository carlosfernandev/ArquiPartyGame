import type { PuntoEvolucion } from '@/domain/analitica';

export function formatearFecha(iso: string): string {
  const fecha = new Date(iso);
  if (Number.isNaN(fecha.getTime())) return iso;
  return fecha.toLocaleString('es-ES', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });
}

export function formatearFechaCorta(iso: string): string {
  const fecha = new Date(iso);
  if (Number.isNaN(fecha.getTime())) return iso;
  return fecha.toLocaleDateString('es-ES', {
    day: '2-digit',
    month: 'short',
  });
}

export function construirResumenEvolucion(puntos: readonly PuntoEvolucion[]): string {
  return puntos
    .map(
      (punto, indice) =>
        `Sesión ${indice + 1}: ${formatearFecha(punto.fecha)}, ${punto.nombreSesion}, ${Math.round(
          punto.porcentaje,
        )}%`,
    )
    .join('. ');
}
