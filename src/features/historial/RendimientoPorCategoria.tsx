import type {
  RendimientoCategoria,
  RendimientoHistorial,
} from '@/domain/analitica';

interface GrupoProps {
  titulo: string;
  descripcion: string;
  categorias: RendimientoCategoria[];
}

function GrupoRendimiento({ titulo, descripcion, categorias }: GrupoProps) {
  return (
    <section className="rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] p-4">
      <h3 className="text-sm font-bold text-[#0F172A]">{titulo}</h3>
      <p className="mt-0.5 text-xs text-[#475569]">{descripcion}</p>

      {categorias.length === 0 ? (
        <p className="mt-3 text-xs text-[#475569]">
          Sin respuestas de banco en esta categoría.
        </p>
      ) : (
        <table className="mt-3 w-full border-collapse text-left text-xs">
          <thead>
            <tr className="text-[#475569]">
              <th scope="col" className="pb-1.5 font-semibold">
                Categoría
              </th>
              <th scope="col" className="pb-1.5 text-right font-semibold">
                Resp.
              </th>
              <th scope="col" className="pb-1.5 text-right font-semibold">
                Promedio
              </th>
            </tr>
          </thead>
          <tbody>
            {categorias.map((categoria) => {
              const porcentaje = Math.round(categoria.promedio * 100);
              return (
                <tr
                  key={categoria.categoria}
                  className="border-t border-[#E2E8F0] text-[#0F172A]"
                >
                  <th scope="row" className="max-w-[11rem] truncate py-1.5 pr-2 font-medium">
                    {categoria.categoria}
                  </th>
                  <td className="py-1.5 text-right text-[#475569]">
                    {categoria.respuestas}
                  </td>
                  <td className="py-1.5 text-right font-semibold">
                    {porcentaje}%
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </section>
  );
}

interface RendimientoPorCategoriaProps {
  rendimiento: RendimientoHistorial;
}

/**
 * Promedio de puntaje por materia, unidad, tema y dificultad usando las
 * sesiones de banco (RF-048).
 */
export function RendimientoPorCategoria({
  rendimiento,
}: RendimientoPorCategoriaProps) {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      <GrupoRendimiento
        titulo="Por materia"
        descripcion="Promedio de todas las respuestas del banco."
        categorias={rendimiento.materia}
      />
      <GrupoRendimiento
        titulo="Por dificultad"
        descripcion="Promedio según la dificultad de cada pregunta."
        categorias={rendimiento.dificultad}
      />
      <GrupoRendimiento
        titulo="Por unidad"
        descripcion="Promedio de las preguntas de cada unidad."
        categorias={rendimiento.unidad}
      />
      <GrupoRendimiento
        titulo="Por tema"
        descripcion="Promedio de las preguntas de cada tema."
        categorias={rendimiento.tema}
      />
    </div>
  );
}
