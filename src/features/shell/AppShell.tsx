import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import {
  BookOpen,
  FolderOpen,
  HelpCircle,
  History,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  Play,
  Search,
  X,
} from 'lucide-react';
import type { BancoConDetalle } from '@/storage/bancosRepo';
import { listarBancosConDetalle } from '@/storage/bancosRepo';

export type PantallaPrincipal = 'importacion' | 'bancos' | 'historial' | 'ayuda';

type OrdenBancos = 'modificados' | 'creados';
type GrupoBancos = 'hoy' | 'semana' | 'anteriores';

const ETIQUETA_PANTALLA: Record<PantallaPrincipal, string> = {
  importacion: 'Inicio',
  bancos: 'Bancos guardados',
  historial: 'Historial',
  ayuda: 'Ayuda',
};

const ORDEN_GRUPOS: GrupoBancos[] = ['hoy', 'semana', 'anteriores'];

const ETIQUETA_GRUPO: Record<GrupoBancos, string> = {
  hoy: 'Hoy',
  semana: 'Esta semana',
  anteriores: 'Anteriores',
};

const CLAVE_PREFERENCIA_BARRA = 'arquiparty-barra-lateral';

function inicioDelDia(fecha: Date): Date {
  return new Date(fecha.getFullYear(), fecha.getMonth(), fecha.getDate());
}

function inicioDeSemana(fecha: Date): Date {
  const inicio = inicioDelDia(fecha);
  const desplazamiento = (inicio.getDay() + 6) % 7;
  inicio.setDate(inicio.getDate() - desplazamiento);
  return inicio;
}

function grupoDeFecha(fechaIso: string): GrupoBancos {
  const fecha = new Date(fechaIso);
  if (Number.isNaN(fecha.getTime())) return 'anteriores';

  const dia = inicioDelDia(fecha).getTime();
  const hoy = inicioDelDia(new Date()).getTime();
  const comienzoSemana = inicioDeSemana(new Date()).getTime();

  if (dia === hoy) return 'hoy';
  if (dia >= comienzoSemana) return 'semana';
  return 'anteriores';
}

function normalizarTexto(texto: string): string {
  return texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase('es');
}

interface AppShellProps {
  pantalla: PantallaPrincipal;
  versionBancos: number;
  bancoDestacadoId: number | null;
  onNavegar: (pantalla: PantallaPrincipal) => void;
  onAbrirBanco: (bancoId: number) => void;
  children: ReactNode;
}

export function AppShell({
  pantalla,
  versionBancos,
  bancoDestacadoId,
  onNavegar,
  onAbrirBanco,
  children,
}: AppShellProps) {
  const [bancos, setBancos] = useState<BancoConDetalle[]>([]);
  const [cargandoBancos, setCargandoBancos] = useState(true);
  const [errorBancos, setErrorBancos] = useState<string | null>(null);
  const [busqueda, setBusqueda] = useState('');
  const [orden, setOrden] = useState<OrdenBancos>('modificados');
  const [barraAbierta, setBarraAbierta] = useState<boolean>(() => {
    try {
      return localStorage.getItem(CLAVE_PREFERENCIA_BARRA) !== 'cerrada';
    } catch {
      return true;
    }
  });
  const [cajonAbierto, setCajonAbierto] = useState(false);

  const botonMenuRef = useRef<HTMLButtonElement | null>(null);
  const botonContraerRef = useRef<HTMLButtonElement | null>(null);
  const botonExpandirRef = useRef<HTMLButtonElement | null>(null);
  const buscadorRef = useRef<HTMLInputElement | null>(null);
  const enfocarAlContraerRef = useRef(false);
  const enfocarAlExpandirRef = useRef(false);

  useEffect(() => {
    let cancelado = false;

    listarBancosConDetalle()
      .then((lista) => {
        if (!cancelado) {
          setBancos(lista);
          setErrorBancos(null);
        }
      })
      .catch((err) => {
        if (!cancelado) {
          setErrorBancos(
            err instanceof Error
              ? err.message
              : 'No se pudieron cargar los bancos guardados.',
          );
        }
      })
      .finally(() => {
        if (!cancelado) {
          setCargandoBancos(false);
        }
      });

    return () => {
      cancelado = true;
    };
  }, [versionBancos]);

  useEffect(() => {
    try {
      localStorage.setItem(
        CLAVE_PREFERENCIA_BARRA,
        barraAbierta ? 'abierta' : 'cerrada',
      );
    } catch {
      // La preferencia es opcional: si el navegador la bloquea, seguimos igual.
    }
  }, [barraAbierta]);

  useEffect(() => {
    if (!cajonAbierto) return;

    buscadorRef.current?.focus();

    const alPresionarTecla = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setCajonAbierto(false);
        botonMenuRef.current?.focus();
      }
    };

    window.addEventListener('keydown', alPresionarTecla);
    return () => window.removeEventListener('keydown', alPresionarTecla);
  }, [cajonAbierto]);

  useEffect(() => {
    if (barraAbierta && enfocarAlContraerRef.current) {
      enfocarAlContraerRef.current = false;
      botonContraerRef.current?.focus();
    } else if (!barraAbierta && enfocarAlExpandirRef.current) {
      enfocarAlExpandirRef.current = false;
      botonExpandirRef.current?.focus();
    }
  }, [barraAbierta]);

  const { grupos, totalVisibles } = useMemo(() => {
    const termino = normalizarTexto(busqueda.trim());

    const filtrados = bancos.filter((item) => {
      if (!termino) return true;
      return (
        normalizarTexto(item.banco.nombre).includes(termino) ||
        normalizarTexto(item.materiaNombre).includes(termino)
      );
    });

    const conFecha = filtrados.map((item) => ({
      item,
      fecha:
        orden === 'creados'
          ? (item.banco.creadoEn ?? item.banco.actualizadoEn)
          : item.banco.actualizadoEn,
    }));

    conFecha.sort(
      (a, b) => new Date(b.fecha).getTime() - new Date(a.fecha).getTime(),
    );

    const agrupados: Record<GrupoBancos, typeof conFecha> = {
      hoy: [],
      semana: [],
      anteriores: [],
    };

    for (const entrada of conFecha) {
      agrupados[grupoDeFecha(entrada.fecha)].push(entrada);
    }

    return { grupos: agrupados, totalVisibles: filtrados.length };
  }, [bancos, busqueda, orden]);

  const cerrarCajon = () => {
    setCajonAbierto(false);
    botonMenuRef.current?.focus();
  };

  const navegar = (destino: PantallaPrincipal) => {
    setCajonAbierto(false);
    onNavegar(destino);
  };

  const abrirBanco = (bancoId: number) => {
    setCajonAbierto(false);
    onAbrirBanco(bancoId);
  };

  const ocultarBarra = () => {
    enfocarAlExpandirRef.current = true;
    setBarraAbierta(false);
  };

  const mostrarBarra = () => {
    enfocarAlContraerRef.current = true;
    setBarraAbierta(true);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] lg:flex">
      {cajonAbierto && (
        <div
          className="fixed inset-0 z-40 bg-[#0F172A]/60 lg:hidden"
          aria-hidden="true"
          onClick={cerrarCajon}
        />
      )}

      <aside
        id="barra-lateral"
        aria-label="Bancos guardados"
        className={`fixed inset-y-0 left-0 z-50 flex w-[280px] shrink-0 flex-col gap-3 overflow-y-auto border-r border-[#CBD5E1] bg-[#EEF2F7] p-4 transition-transform lg:static lg:z-auto lg:translate-x-0 ${
          cajonAbierto ? 'translate-x-0' : '-translate-x-full'
        } ${barraAbierta ? 'lg:flex' : 'lg:hidden'}`}
      >
        <div className="flex items-center justify-between gap-2 px-1.5">
          <div className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-[#1D4ED8]" aria-hidden="true" />
            <span className="text-lg font-bold">Cuestionarios</span>
          </div>

          <button
            type="button"
            onClick={cerrarCajon}
            className="rounded-lg p-1.5 text-[#475569] hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2 lg:hidden"
            aria-label="Cerrar menú"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>

          <button
            ref={botonContraerRef}
            type="button"
            onClick={ocultarBarra}
            className="hidden rounded-lg p-1.5 text-[#475569] hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2 lg:inline-flex"
            aria-label="Ocultar barra lateral"
          >
            <PanelLeftClose className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => navegar('importacion')}
          className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border-2 border-[#1D4ED8] bg-[#1D4ED8] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1E40AF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
        >
          <Play className="h-4 w-4" aria-hidden="true" />
          Estudiar ahora
        </button>

        <div className="relative">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#475569]"
            aria-hidden="true"
          />
          <input
            ref={buscadorRef}
            type="search"
            value={busqueda}
            onChange={(event) => setBusqueda(event.target.value)}
            placeholder="Buscar banco"
            aria-label="Buscar banco"
            className="w-full rounded-xl border-2 border-[#64748B] bg-white py-2 pl-9 pr-3 text-sm text-[#0F172A] placeholder:text-[#64748B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
          />
        </div>

        <div
          role="group"
          aria-label="Ordenar bancos"
          className="flex overflow-hidden rounded-xl border-2 border-[#64748B] bg-white text-sm font-medium"
        >
          <button
            type="button"
            aria-pressed={orden === 'modificados'}
            onClick={() => setOrden('modificados')}
            className={`flex-1 px-2 py-1.5 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1D4ED8] ${
              orden === 'modificados'
                ? 'bg-[#1D4ED8] font-semibold text-white'
                : 'text-[#0F172A] hover:bg-[#F1F5F9]'
            }`}
          >
            Modificados
          </button>
          <button
            type="button"
            aria-pressed={orden === 'creados'}
            onClick={() => setOrden('creados')}
            className={`flex-1 px-2 py-1.5 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1D4ED8] ${
              orden === 'creados'
                ? 'bg-[#1D4ED8] font-semibold text-white'
                : 'text-[#0F172A] hover:bg-[#F1F5F9]'
            }`}
          >
            Creados
          </button>
        </div>

        <div className="min-h-0 flex-1">
          {cargandoBancos ? (
            <p className="px-2 py-3 text-sm text-[#475569]">
              Cargando bancos...
            </p>
          ) : errorBancos ? (
            <p className="px-2 py-3 text-sm text-[#7F1D1D]">{errorBancos}</p>
          ) : bancos.length === 0 ? (
            <p className="px-2 py-3 text-sm text-[#475569]">
              Aún no hay bancos guardados.
            </p>
          ) : totalVisibles === 0 ? (
            <p className="px-2 py-3 text-sm text-[#475569]">
              No hay bancos que coincidan con «{busqueda.trim()}».
            </p>
          ) : (
            <nav aria-label="Lista de bancos" className="space-y-3">
              {ORDEN_GRUPOS.map((grupo) => {
                const entradas = grupos[grupo];
                if (entradas.length === 0) return null;

                return (
                  <div key={grupo}>
                    <h2 className="px-2 pb-1 text-sm font-semibold text-[#475569]">
                      {ETIQUETA_GRUPO[grupo]}
                    </h2>
                    <ul className="space-y-1">
                      {entradas.map(({ item }) => {
                        const seleccionado =
                          pantalla === 'bancos' &&
                          bancoDestacadoId === item.banco.id;

                        return (
                          <li key={item.banco.id}>
                            <button
                              type="button"
                              onClick={() => abrirBanco(item.banco.id)}
                              aria-current={
                                seleccionado ? 'true' : undefined
                              }
                              className={`w-full rounded-xl border-2 px-3 py-2 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2 ${
                                seleccionado
                                  ? 'border-[#1D4ED8] bg-white'
                                  : 'border-transparent hover:bg-white'
                              }`}
                            >
                              <span className="block truncate text-sm font-semibold text-[#0F172A]">
                                {item.banco.nombre}
                              </span>
                              <span className="block truncate text-xs text-[#475569]">
                                {item.materiaNombre} ·{' '}
                                {item.banco.totalPreguntas} preguntas
                              </span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                );
              })}
            </nav>
          )}
        </div>

        <div className="mt-auto space-y-1 border-t border-[#CBD5E1] pt-2">
          <button
            type="button"
            onClick={() => navegar('bancos')}
            aria-current={
              pantalla === 'bancos' && !bancoDestacadoId ? 'page' : undefined
            }
            className={`flex w-full items-center gap-2 rounded-xl border-2 px-3 py-2 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2 ${
              pantalla === 'bancos' && !bancoDestacadoId
                ? 'border-[#1D4ED8] bg-white font-semibold'
                : 'border-transparent hover:bg-white'
            }`}
          >
            <FolderOpen className="h-4 w-4" aria-hidden="true" />
            Bancos guardados
          </button>
          <button
            type="button"
            onClick={() => navegar('historial')}
            aria-current={pantalla === 'historial' ? 'page' : undefined}
            className={`flex w-full items-center gap-2 rounded-xl border-2 px-3 py-2 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2 ${
              pantalla === 'historial'
                ? 'border-[#1D4ED8] bg-white font-semibold'
                : 'border-transparent hover:bg-white'
            }`}
          >
            <History className="h-4 w-4" aria-hidden="true" />
            Historial
          </button>
          <button
            type="button"
            onClick={() => navegar('ayuda')}
            aria-current={pantalla === 'ayuda' ? 'page' : undefined}
            className={`flex w-full items-center gap-2 rounded-xl border-2 px-3 py-2 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2 ${
              pantalla === 'ayuda'
                ? 'border-[#1D4ED8] bg-white font-semibold'
                : 'border-transparent hover:bg-white'
            }`}
          >
            <HelpCircle className="h-4 w-4" aria-hidden="true" />
            Ayuda
          </button>
        </div>
      </aside>

      <div className="flex min-h-screen min-w-0 flex-1 flex-col">
        <header className="flex items-center gap-3 border-b border-[#CBD5E1] bg-white px-4 py-3 lg:hidden">
          <button
            ref={botonMenuRef}
            type="button"
            onClick={() => setCajonAbierto(true)}
            aria-label="Abrir menú"
            aria-expanded={cajonAbierto}
            aria-controls="barra-lateral"
            className="rounded-lg p-1.5 text-[#0F172A] hover:bg-[#F1F5F9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
          <span className="font-bold">Cuestionarios</span>
          <span className="ml-auto truncate text-sm font-medium text-[#475569]">
            {ETIQUETA_PANTALLA[pantalla]}
          </span>
        </header>

        {!barraAbierta && (
          <div className="hidden items-center px-4 pt-4 lg:flex">
            <button
              ref={botonExpandirRef}
              type="button"
              onClick={mostrarBarra}
              aria-label="Mostrar barra lateral"
              className="rounded-lg border border-[#CBD5E1] bg-white p-2 text-[#475569] hover:bg-[#F1F5F9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
            >
              <PanelLeftOpen className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}

        <main className="flex-1">
          <div className="mx-auto w-full max-w-[880px] px-4 py-6 sm:px-6 lg:px-10 lg:py-10">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
