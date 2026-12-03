import { useState } from 'react';
import {
  generarNombreSesionInstantanea,
  prepararSesion,
  type OpcionesSesion,
} from '@/domain/motorCuestionario';
import type {
  ModoValidacion,
  NuevoResultadoSesion,
  PreguntaEnMemoria,
  PreguntaEnSesion,
} from '@/domain/tipos';
import type { BancoConDetalle } from '@/storage/bancosRepo';
import { guardarResultadoSesion } from '@/storage/resultadosRepo';
import { BancosScreen } from '@/features/bancos/BancosScreen';
import { AyudaScreen } from '@/features/ayuda/AyudaScreen';
import { SesionCuestionarioScreen } from '@/features/cuestionario/SesionCuestionarioScreen';
import { HistorialScreen } from '@/features/historial/HistorialScreen';
import { ImportacionScreen } from '@/features/importacion/ImportacionScreen';
import {
  AppShell,
  type PantallaPrincipal,
} from '@/features/shell/AppShell';

type Pantalla = PantallaPrincipal | 'sesion';

interface DatosBancoSesion {
  bancoId: number;
  materiaNombre: string;
  bancoNombre: string;
}

interface SesionActivaState {
  nombreSesion: string;
  preguntas: PreguntaEnSesion[];
  modo: ModoValidacion;
  banco?: DatosBancoSesion;
}

export function App() {
  const [pantalla, setPantalla] = useState<Pantalla>('importacion');
  const [sesionActiva, setSesionActiva] = useState<SesionActivaState | null>(
    null,
  );
  const [bancoDestacadoId, setBancoDestacadoId] = useState<number | null>(null);
  const [versionBancos, setVersionBancos] = useState(0);

  const handleEstudiarAhora = (
    preguntas: PreguntaEnMemoria[],
    opciones: OpcionesSesion,
    nombreSugerido?: string,
    nombreArchivo?: string,
  ) => {
    const preparadas = prepararSesion(preguntas, opciones);
    const nombreSesion = generarNombreSesionInstantanea(
      nombreSugerido,
      nombreArchivo,
    );

    setSesionActiva({
      nombreSesion,
      preguntas: preparadas,
      modo: 'instantaneo',
    });
    setPantalla('sesion');
  };

  const handleIniciarDesdeBanco = (
    preguntas: PreguntaEnMemoria[],
    opciones: OpcionesSesion,
    bancoDetalle: BancoConDetalle,
  ) => {
    const preparadas = prepararSesion(preguntas, opciones);

    setSesionActiva({
      nombreSesion: bancoDetalle.banco.nombre,
      preguntas: preparadas,
      modo: 'banco',
      banco: {
        bancoId: bancoDetalle.banco.id,
        materiaNombre: bancoDetalle.materiaNombre,
        bancoNombre: bancoDetalle.banco.nombre,
      },
    });
    setPantalla('sesion');
  };

  const handleFinalizarSesion = async (resultado: NuevoResultadoSesion) => {
    await guardarResultadoSesion(resultado);
  };

  const handleSalirSinGuardar = () => {
    setSesionActiva(null);
    setPantalla('importacion');
  };

  const notificarBancosCambiados = () => {
    setVersionBancos((valor) => valor + 1);
  };

  const navegar = (destino: PantallaPrincipal) => {
    setPantalla(destino);
    setBancoDestacadoId(null);
  };

  // La sesión se muestra a pantalla completa: sin barra lateral (modo enfoque).
  if (pantalla === 'sesion' && sesionActiva) {
    return (
      <SesionCuestionarioScreen
        nombreSesion={sesionActiva.nombreSesion}
        preguntas={sesionActiva.preguntas}
        modo={sesionActiva.modo}
        datosBanco={sesionActiva.banco}
        onFinalizarSesion={handleFinalizarSesion}
        onSalirSinGuardar={handleSalirSinGuardar}
        onIrHistorial={() => {
          setSesionActiva(null);
          setPantalla('historial');
        }}
      />
    );
  }

  const pantallaPrincipal: PantallaPrincipal =
    pantalla === 'sesion' ? 'importacion' : pantalla;

  const abrirBanco = (bancoId: number) => {
    setBancoDestacadoId(bancoId);
    setPantalla('bancos');
  };

  return (
    <AppShell
      pantalla={pantallaPrincipal}
      versionBancos={versionBancos}
      bancoDestacadoId={bancoDestacadoId}
      onNavegar={navegar}
      onAbrirBanco={abrirBanco}
    >
      {pantallaPrincipal === 'historial' ? (
        <HistorialScreen />
      ) : pantallaPrincipal === 'ayuda' ? (
        <AyudaScreen onNavegar={navegar} />
      ) : pantallaPrincipal === 'bancos' ? (
        <BancosScreen
          bancoDestacadoId={bancoDestacadoId}
          onAbrirBanco={abrirBanco}
          onVolverAlListado={() => setBancoDestacadoId(null)}
          onBancosCambiados={notificarBancosCambiados}
          onIniciarDesdeBanco={handleIniciarDesdeBanco}
        />
      ) : (
        <ImportacionScreen
          onEstudiarAhora={handleEstudiarAhora}
          onBancosCambiados={notificarBancosCambiados}
        />
      )}
    </AppShell>
  );
}

export default App;
