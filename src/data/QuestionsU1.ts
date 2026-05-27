import type { Question } from "@/interfaces/Question.interface";

export const questionsU1: Question[] = [
  {
    id: 1,
    unit: 1,
    question:
      "¿Qué diferencia principal establece la arquitectura Harvard sobre el modelo tradicional de Von Neumann?",
    options: [
      {
        label: "A",
        text: "Emplea un solo bus fisico multiplexado.",
      },
      {
        label: "B",
        text: "Fusiona instrucciones y datos en una memoria.",
      },
      {
        label: "C",
        text: "Separa memorias y buses para datos e instrucciones.",
      },
      {
        label: "D",
        text: "Requiere algoritmos de wear leveling en la caché.",
      },
    ],
    correctAnswer: "C",
    justification:
      "Harvard separa fisicamente el almacenamiento y los buses para instrucciones y datos, posibilitando el paralelismo y mayor ancho de banda.",
    type: "single",
    difficulty: "medium",
    topic: "Modelos Arquitectónicos",
  },
  {
    id: 2,
    unit: 1,
    question:
      "En la arquitectura RISC, ¿cuáles de estas características mejoran su eficiencia en la segmentación (pipelining)?",
    options: [
      {
        label: "A",
        text: "Complejidad extrema en decodificadores.",
      },
      {
        label: "B",
        text: "Longitud de instrucción fija.",
      },
      {
        label: "C",
        text: "Gran cantidad de modos de direccionamiento indirecto.",
      },
      {
        label: "D",
        text: "Instrucciones orientadas al modelo Load/Store.",
      },
    ],
    correctAnswer: "B, D",
    justification:
      "Las instrucciones simples, de tamaño fijo y el modelo Load/Store facilitan la decodificación y optimizan el cauce del pipeline.",
    type: "multiple",
    difficulty: "medium",
    topic: "Modelos Arquitectónicos",
  },
  {
    id: 6,
    unit: 1,
    question:
      '¿Qué síntomas caracterizan el problema denominado "Cuello de botella de Von Neumann"?',
    options: [
      {
        label: "A",
        text: "La CPU permanece inactiva esperando datos.",
      },
      {
        label: "B",
        text: "Se genera saturación por tráfico en PCI Express.",
      },
      {
        label: "C",
        text: "El bus único no permite lectura simultánea de datos e instrucciones.",
      },
      {
        label: "D",
        text: "Fallos catastróficos en clústeres de servidores espejo.",
      },
    ],
    correctAnswer: "A, C",
    justification:
      "El uso de un bus y memoria compartida causa que la CPU rápida espere inactiva por la latencia lenta del canal unificado.",
    type: "multiple",
    difficulty: "medium",
    topic: "Modelos Arquitectónicos",
  },
  {
    id: 8,
    unit: 1,
    question:
      "En arquitecturas CISC, ¿cuáles de las siguientes premisas son válidas?",
    options: [
      {
        label: "A",
        text: "Buscan igualar la longitud de la instrucción a un byte estándar.",
      },
      {
        label: "B",
        text: "Reducen la distancia semántica entre ensamblador y lenguajes de alto nivel.",
      },
      {
        label: "C",
        text: "Requieren compiladores mucho más complejos y densos.",
      },
      {
        label: "D",
        text: "Emplean hardware de decodificación más sofisticado con alto consumo.",
      },
    ],
    correctAnswer: "B, D",
    justification:
      "CISC prioriza instrucciones semánticamente densas (parecidas al alto nivel), lo que compacta el código pero requiere decodificadores hardware complejos que generan más calor.",
    type: "multiple",
    difficulty: "medium",
    topic: "Modelos Arquitectónicos",
  },
  {
    id: 12,
    unit: 1,
    question:
      '¿Qué factores forman parte de la métrica conocida como "Ley de Hierro" del rendimiento del procesador?',
    options: [
      {
        label: "A",
        text: "Número total de Instrucciones del programa.",
      },
      {
        label: "B",
        text: "El ancho de banda en megabytes por segundo del disco NVMe.",
      },
      {
        label: "C",
        text: "Ciclos Por Instrucción (CPI).",
      },
      {
        label: "D",
        text: "Tiempo del Ciclo de Reloj.",
      },
    ],
    correctAnswer: "A, C, D",
    justification:
      "La ley de hierro calcula el tiempo de CPU multiplicando el número de instrucciones por el CPI y por el tiempo de ciclo de reloj.",
    type: "multiple",
    difficulty: "medium",
    topic: "Métricas de Rendimiento",
  },
  {
    id: 13,
    unit: 1,
    question:
      "¿En qué nivel de abstracción del computador intervienen directamente los compiladores?",
    options: [
      {
        label: "A",
        text: "Nivel 1: Lógica Digital.",
      },
      {
        label: "B",
        text: "Nivel 2: Microarquitectura.",
      },
      {
        label: "C",
        text: "Nivel 3: Arquitectura del Conjunto de Instrucciones (ISA).",
      },
      {
        label: "D",
        text: "Nivel 5: Lenguaje de alto nivel a Nivel 4.",
      },
    ],
    correctAnswer: "D",
    justification:
      "Los compiladores operan traduciendo los lenguajes de alto nivel (Nivel 5) a lenguaje ensamblador o de máquina (Nivel 4).",
    type: "single",
    difficulty: "medium",
    topic: "Niveles de Abstracción",
  },
  {
    id: 16,
    unit: 1,
    question:
      "En la virtualización computacional, ¿qué propiedades corresponden a un monitor de máquinas virtuales de Tipo 1 (Bare-metal)?",
    options: [
      {
        label: "A",
        text: "Interacciona directamente con el hardware sin requerir SO anfitrión.",
      },
      {
        label: "B",
        text: "Presenta un menor rendimiento respecto a hipervisores alojados.",
      },
      {
        label: "C",
        text: "Multiplexa el hardware real directamente entre las máquinas virtuales.",
      },
      {
        label: "D",
        text: "Ejecuta Windows como capa primaria subyacente para funcionar.",
      },
    ],
    correctAnswer: "A, C",
    justification:
      "Los hipervisores Tipo 1 carecen de sistema anfitrión intermedio, interactuando directamente con la máquina para ofrecer rendimiento superior y multiplexado nativo.",
    type: "multiple",
    difficulty: "medium",
    topic: "Niveles de Abstracción",
  },
  {
    id: 18,
    unit: 1,
    question:
      "¿Cuáles son los riesgos o peligros que puede generar un cauce (Pipelining) profundo en la arquitectura de CPU?",
    options: [
      {
        label: "A",
        text: "Riesgos Estructurales por competencia de recursos paralelos.",
      },
      {
        label: "B",
        text: "Disminución irreversible de los GHz totales del reloj de cuarzo.",
      },
      {
        label: "C",
        text: "Riesgos de Datos cuando un valor depende de instrucciones no completadas.",
      },
      {
        label: "D",
        text: "Riesgos de Control debidos a la ejecución errónea por saltos condicionales.",
      },
    ],
    correctAnswer: "A, C, D",
    justification:
      "El pipeline incrementa el rendimiento pero introduce colisiones de hardware (estructural), dependencias (datos) y bifurcaciones (control).",
    type: "multiple",
    difficulty: "medium",
    topic: "Diseño de Cauces (Pipelining)",
  },
  {
    id: 24,
    unit: 1,
    question:
      "¿De qué formas impacta la arquitectura RISC en la proliferación actual de dispositivos móviles inteligentes?",
    options: [
      {
        label: "A",
        text: "Exige ventiladores de alto rendimiento impidiendo la reducción de tamaño.",
      },
      {
        label: "B",
        text: "Su bajo consumo de energía multiplica significativamente las horas de autonomia.",
      },
      {
        label: "C",
        text: "Su simplicidad de decodificación baja la disipación térmica facilitando empaquetados SoC.",
      },
      {
        label: "D",
        text: "Emula de forma nativa binarios x86 asegurando la compatibilidad universal inmediata.",
      },
    ],
    correctAnswer: "B, C",
    justification:
      "Procesadores tipo ARM (RISC) lideran gracias a eficientes pipelines y decodificadores que bajan el consumo y reducen el calor emitido.",
    type: "multiple",
    difficulty: "medium",
    topic: "Modelos Arquitectónicos",
  },
  {
    id: 25,
    unit: 1,
    question:
      '¿Qué tecnología pionera planteaba originalmente a los "Programas como Datos" permitiendo el concepto de Sistema Operativo moderno?',
    options: [
      {
        label: "A",
        text: "La máquina diferencial de Babbage.",
      },
      {
        label: "B",
        text: "El modelo computacional de Harvard.",
      },
      {
        label: "C",
        text: "El diseño teórico de John Von Neumann.",
      },
      {
        label: "D",
        text: "La arquitectura masiva de núcleos SIMD.",
      },
    ],
    correctAnswer: "C",
    justification:
      "Von Neumann planteó que la memoria albergaba al unísono programa y datos en idéntica forma, posibilitando a un código manipular e instruir a otro código (SO).",
    type: "single",
    difficulty: "medium",
    topic: "Modelos Arquitectónicos",
  },
  {
    id: 27,
    unit: 1,
    question:
      'Según el contenido de rendimiento en microprocesadores, ¿qué describe "Throughput"?',
    options: [
      {
        label: "A",
        text: "El tiempo de espera individual desde el inicio de un proceso hasta el fin de la respuesta.",
      },
      {
        label: "B",
        text: "La cantidad exacta de tareas globales que el sistema computacional completa en un período.",
      },
      {
        label: "C",
        text: "El voltaje que tolera el procesador en estado sólido.",
      },
      {
        label: "D",
        text: "La velocidad pico en la memoria caché L2.",
      },
    ],
    correctAnswer: "B",
    justification:
      "El throughput describe qué volumen total de instrucciones finalizan durante un intervalo, no el retraso individual de una sola instrucción (latencia).",
    type: "single",
    difficulty: "medium",
    topic: "Métricas de Rendimiento",
  },
  {
    id: 28,
    unit: 1,
    question:
      '¿Qué acciones involucran el mecanismo del "Forwarding" en el contexto de control de Cauces (Pipelining)?',
    options: [
      {
        label: "A",
        text: "Enviar preventivamente variables internas de la ALU a instrucciones subyacentes saltando escrituras.",
      },
      {
        label: "B",
        text: "Traducir el código fuente para generar ensamblador no dependiente.",
      },
      {
        label: "C",
        text: 'Solventar posibles "Riesgos de Datos" (Dependencias verdaderas) detectados.',
      },
      {
        label: "D",
        text: "Desconectar secciones enteras de caché L3 para optimizar el reloj térmicamente.",
      },
    ],
    correctAnswer: "A, C",
    justification:
      "El forwarding o adelantamiento provee los datos calculados tempranamente a etapas posteriores eliminando bloqueos paralizantes derivados de dependencias.",
    type: "multiple",
    difficulty: "medium",
    topic: "Diseño de Cauces (Pipelining)",
  },
  {
    id: 29,
    unit: 1,
    question:
      "¿Cómo se conoce matemáticamente al límite en silicio por el cual los procesadores dejaron de crecer exponencialmente en Frecuencia GHz?",
    options: [
      {
        label: "A",
        text: "Cuello de botella E/S.",
      },
      {
        label: "B",
        text: "Muro de Potencia (Power Wall).",
      },
      {
        label: "C",
        text: "Paridad de latencia L1.",
      },
      {
        label: "D",
        text: "Handshaking virtual.",
      },
    ],
    correctAnswer: "B",
    justification:
      "El límite fisico de disipación térmica y pérdida capacitiva derivado de elevar frecuencias, denominado Muro de Potencia, forzó la adopción multicore sobre aumentar MHz puros.",
    type: "single",
    difficulty: "medium",
    topic: "Métricas de Rendimiento",
  },
  {
    id: 31,
    unit: 1,
    question:
      "¿Qué característica representa una debilidad estructural persistente (Desventaja) del modelo Von Neumann?",
    options: [
      {
        label: "A",
        text: "Riesgos de bloqueos por escritura defectuosa sobre una instrucción activa.",
      },
      {
        label: "B",
        text: "Separación perimetral excesiva de las unidades de registro interno de punto flotante.",
      },
      {
        label: "C",
        text: "Costos económicos prohibitivos al fabricar procesadores duales.",
      },
      {
        label: "D",
        text: "Dificultad para incorporar más de un dispositivo PCI simultáneamente.",
      },
    ],
    correctAnswer: "A",
    justification:
      "Al no distinguir memoria de datos e instrucciones, el programa activo está expuesto a corrupciones o escrituras en bucle de la RAM, trabando el software.",
    type: "single",
    difficulty: "medium",
    topic: "Modelos Arquitectónicos",
  },
  {
    id: 33,
    unit: 1,
    question:
      "Según la Ley de Moore empírica, ¿qué crecimiento computacional pronosticaba su fundador originalmente?",
    options: [
      {
        label: "A",
        text: "El consumo decrece a un factor constante cada milisegundo de ejecución.",
      },
      {
        label: "B",
        text: "El número de transistores y la densidad por chip se duplicaría en plazos de unos dos años.",
      },
      {
        label: "C",
        text: "La caché de microarquitecturas desplazaría a los registros MIPS integrados al núcleo.",
      },
      {
        label: "D",
        text: "Las frecuencias llegarían a barreras de 10 GHz para el año 2026 empleando Von Neumann puro.",
      },
    ],
    correctAnswer: "B",
    justification:
      "Gordon Moore anticipó en su Ley que la integración de transistores sobre el silicio del chip doblaría su capacidad reduciendo precios cada dos años o similar.",
    type: "single",
    difficulty: "medium",
    topic: "Métricas de Rendimiento",
  },
  {
    id: 34,
    unit: 1,
    question:
      "Al detallar el procesamiento paralelo, ¿qué significan típicamente las siglas MIMD de categorización topológica?",
    options: [
      {
        label: "A",
        text: "Múltiples Instrucciones sobre un Flujo de Dato Único sincronizado.",
      },
      {
        label: "B",
        text: "Memoria Inmanente Multiplexada Dinámicamente para buffers asociativos L2.",
      },
      {
        label: "C",
        text: "Múltiples Flujos de Instrucción procesando Múltiples Flujos de Datos independientes.",
      },
      {
        label: "D",
        text: "Procesadores de uso concurrente presentes en clústeres modernos y multinúcleos.",
      },
    ],
    correctAnswer: "C, D",
    justification:
      "MIMD (Multiple Instruction, Multiple Data) ejecuta en simultáneo tareas totalmente diferentes sobre variados juegos de datos, propio de entornos multicore o clúster.",
    type: "multiple",
    difficulty: "medium",
    topic: "Procesamiento Paralelo",
  },
  {
    id: 35,
    unit: 1,
    question:
      '¿Cuál es el papel fundamental del Nivel 5 "Lenguaje de Alto Nivel" frente al Hardware subyacente?',
    options: [
      {
        label: "A",
        text: "Interactuar con señales electromagnéticas que viajan por el Address Bus.",
      },
      {
        label: "B",
        text: "Crear una abstracción amigable al desarrollo independiente del modelo base de arquitectura.",
      },
      {
        label: "C",
        text: "Codificar instrucciones rígidas de 32 bits de tipo binario exclusivas de Intel.",
      },
      {
        label: "D",
        text: "Realizar multiplexaciones en el tiempo a frecuencias fijas.",
      },
    ],
    correctAnswer: "B",
    justification:
      "Provee una semántica abstracta e interpretativa (ej. C, Python) lejana al silicio que fomenta un desarrollo eficiente con notación natural, abstrayéndose de la arquitectura fina.",
    type: "single",
    difficulty: "medium",
    topic: "Niveles de Abstracción",
  },
  {
    id: 38,
    unit: 1,
    question:
      'Dentro del contexto de las microarquitecturas, ¿cuáles de las aseveraciones delimitan la esencia de la "Arquitectura del Conjunto de Instrucciones" (ISA)?',
    options: [
      {
        label: "A",
        text: "Establece una barrera o contrato invariable entre diseño de Software general y circuitos Hardware.",
      },
      {
        label: "B",
        text: "Determina detalladamente cómo una placa base refrigera los voltajes con la topología PCL.",
      },
      {
        label: "C",
        text: "Muestra la implementación física minuciosa de cuántas compuertas lógicas operan el cauce.",
      },
      {
        label: "D",
        text: "Informa a compiladores qué operaciones, registros lógicos y tipos primitivos puede manipular la máquina.",
      },
    ],
    correctAnswer: "A, D",
    justification:
      "La ISA (Nivel 3) es la especificación o capa de modelo conceptual y de formato de instrucciones de cara al software, no la implementación física real (microarquitectura).",
    type: "multiple",
    difficulty: "medium",
    topic: "Niveles de Abstracción",
  },
  {
    id: 39,
    unit: 1,
    question:
      '¿Qué modelo del pipeline es severamente susceptible a una instrucción de "Salto Condicional" originando ciclos perdidos?',
    options: [
      {
        label: "A",
        text: "Localidad Temporal del arreglo magnético masivo RAID 10.",
      },
      {
        label: "B",
        text: "Diseño unificado de Von Neumann para caché exclusiva tipo Bare-metal.",
      },
      {
        label: "C",
        text: "Riesgo de Control (Branch Hazard), el cual trunca instrucciones ya insertadas al flujo.",
      },
      {
        label: "D",
        text: "Lenguaje de alto nivel en Hypervisor Tipo 2 con multiplexación.",
      },
    ],
    correctAnswer: "C",
    justification:
      'Un salto condicional en ensamblador corrompe la secuencialidad pre-buscada en las etapas IF e ID del cauce, incurriendo en el clásico "Riesgo de Control" o "Branch Hazard".',
    type: "single",
    difficulty: "medium",
    topic: "Diseño de Cauces (Pipelining)",
  },
  {
    id: 40,
    unit: 1,
    question:
      'Al discutir métricas de eficiencia en la CPU, ¿qué interventions buscan optimizar el "N° de Instrucciones" variables de un programa específico?',
    options: [
      {
        label: "A",
        text: "Ampliar los relojes de cristal a más gigahertz.",
      },
      {
        label: "B",
        text: "Minimizar la litografia del semiconductor a rangos nanométricos.",
      },
      {
        label: "C",
        text: "Mejores algoritmos codificados minuciosamente por el Desarrollador de Software.",
      },
      {
        label: "D",
        text: "Optimizaciones de flujo dictadas al traducir lenguaje superior desde un Compilador eficiente.",
      },
    ],
    correctAnswer: "C, D",
    justification:
      "Reducir el total nominal de instrucciones solicitadas es competencia directa del software: el desarrollador y el programa compilador optimizan sentencias antes de llegar al hardware.",
    type: "multiple",
    difficulty: "medium",
    topic: "Métricas de Rendimiento",
  },
  {
    id: 41,
    unit: 1,
    question:
      "¿Cuál es el nombre del pequeño software o memoria no volátil imprescindible para dotar de servicios primarios e iniciales a una Máquina Virtual Anfitriona simulada?",
    options: [
      {
        label: "A",
        text: "Pipelining.",
      },
      {
        label: "B",
        text: "El reloj temporizador.",
      },
      {
        label: "C",
        text: "La memoria RAM alojada de tipo síncrona.",
      },
      {
        label: "D",
        text: "La BIOS.",
      },
    ],
    correctAnswer: "D",
    justification:
      "A pesar de ser virtuales, las computadoras en hipervisores requieren un entorno base (BIOS ficticia), memoria virtual y discos para simular por completo el hardware original real.",
    type: "single",
    difficulty: "medium",
    topic: "Niveles de Abstracción",
  },
  {
    id: 44,
    unit: 1,
    question:
      "¿Cuáles de los componentes siguientes componen a cabalidad un escenario de Computación Paralela Multiprocesador moderna?",
    options: [
      {
        label: "A",
        text: "Clústeres de computadoras interconectadas dividiendo masivamente los datos concurrentes.",
      },
      {
        label: "B",
        text: "Procesamiento mediante cintas magnéticas de arquitectura Von Neumann mono-hilo.",
      },
      {
        label: "C",
        text: "Microprocesadores Multicore conteniendo docenas de ALU en el mismo silicio.",
      },
      {
        label: "D",
        text: "Simuladores del nivel ensamblador de un sistema operativo tipo MS-DOS básico.",
      },
    ],
    correctAnswer: "A, C",
    justification:
      "La respuesta contemporánea al cuello de botella de rendimiento ha sido colocar múltiples núcleos (Multicore) u orquestar equipos paralelos comunicados en Clúster.",
    type: "multiple",
    difficulty: "medium",
    topic: "Procesamiento Paralelo",
  },
  {
    id: 46,
    unit: 1,
    question:
      'En la segmentación, se detecta que no es posible continuar la lectura en paralelo porque se requieren recursos estructurales en uso. ¿Qué soluciones se adaptan a tales "Riesgos"?',
    options: [
      {
        label: "A",
        text: "Eliminar compuertas lógicas NAND a nivel cero.",
      },
      {
        label: "B",
        text: "Frenar bloqueando etapas dinámicamente o insertando esperas (Stall/burbujas).",
      },
      {
        label: "C",
        text: "Incorporar hardware paralelo físico interno duplicando componentes.",
      },
      {
        label: "D",
        text: "Modificar la longitud del Opcode variable tipo CISC por fijo en caliente.",
      },
    ],
    correctAnswer: "B, C",
    justification:
      "Ante colisiones estructurales del pipeline, la CPU detiene ciclos temporalmente (Stalls o burbujas lógicas) o se invierte rediseñando con duplicación de componentes o hardware exclusivo.",
    type: "multiple",
    difficulty: "medium",
    topic: "Diseño de Cauces (Pipelining)",
  },
  {
    id: 48,
    unit: 1,
    question:
      "¿En qué áreas predominan las arquitecturas RISC con diseños como los SoC (System on a Chip) basados en ARM?",
    options: [
      {
        label: "A",
        text: "Servidores Mainframe Z enfocados en retrocompatibilidad empresarial.",
      },
      {
        label: "B",
        text: "Teléfonos inteligentes y tabletas digitales requiriendo autonomía profunda y refrigeración pasiva.",
      },
      {
        label: "C",
        text: "Sistemas integrados (IoT) compuestos por sensores telemáticos operando a baterías por ciclos largos.",
      },
      {
        label: "D",
        text: "Simulaciones climáticas empleando jerarquías Von Neumann no concurrentes con bus clásico.",
      },
    ],
    correctAnswer: "B, C",
    justification:
      "Al demandar muy poco de las fuentes de poder y generar bajísimo calor, los diseños RISC ARM resultan idóneos en móviles, tabletas y domótica embebida (IoT).",
    type: "multiple",
    difficulty: "medium",
    topic: "Modelos Arquitectónicos",
  },
  {
    id: 49,
    unit: 1,
    question:
      "¿Cuál es un postulado básico que rige a la arquitectura de CISC limitando inherentemente a sus procesadores iniciales?",
    options: [
      {
        label: "A",
        text: "La necesidad del bus de control se disolvió en favor de instrucciones MIPS asíncronas.",
      },
      {
        label: "B",
        text: "Incorporan muchísimos registros generales para descargar variables en caliente a memoria L1.",
      },
      {
        label: "C",
        text: "Dispone de longitud de ejecución completamente variable, requiriendo hasta decenas de bytes para representar un macro-cálculo.",
      },
      {
        label: "D",
        text: "Su instrucción solo puede ocupar y demandar un ciclo del reloj nominal sin excepción.",
      },
    ],
    correctAnswer: "C",
    justification:
      "CISC aloja instrucciones heterogéneas de extrema versatilidad, pero cuyo tamaño en máquina oscila impredeciblemente (ej. de 1 a más bytes), lo que puede requerir múltiples ciclos internos sucesivos.",
    type: "single",
    difficulty: "medium",
    topic: "Modelos Arquitectónicos",
  },
  {
    id: 51,
    unit: 1,
    question:
      "¿Qué tipo de arquitectura de computadoras inspiró históricamente el esquema de memorias separadas en microcontroladores modernos?",
    options: [
      {
        label: "A",
        text: "ARM.",
      },
      {
        label: "B",
        text: "Harvard.",
      },
      {
        label: "C",
        text: "CISC.",
      },
      {
        label: "D",
        text: "Multi-hilo.",
      },
    ],
    correctAnswer: "B",
    justification:
      "La arquitectura Harvard separó instrucción y dato históricamente, siendo la matriz de diseño de microcontroladores modernos.",
    type: "single",
    difficulty: "medium",
    topic: "Modelos Arquitectónicos",
  },
  {
    id: 52,
    unit: 1,
    question:
      "¿Qué factores restringen el rendimiento total del procesamiento en modelos SISD tradicionales?",
    options: [
      {
        label: "A",
        text: "La ejecución asincrónica extrema del disco duro SSD.",
      },
      {
        label: "B",
        text: "La secuencialidad obligada inherente de flujos únicos de máquina ejecutados.",
      },
      {
        label: "C",
        text: "Retrasos al competir continuamente en buses únicos sin memorias intermedias optimizadas.",
      },
      {
        label: "D",
        text: "Limitación de latencia puramente paralela en multiprocesador.",
      },
    ],
    correctAnswer: "B, C",
    justification:
      "SISD representa procesamiento monolítico o clásico que padece la ejecución lineal uno a uno y los retrasos (overhead) del cuello de botella básico.",
    type: "multiple",
    difficulty: "medium",
    topic: "Procesamiento Paralelo",
  },
  {
    id: 56,
    unit: 1,
    question:
      "¿Cuáles métricas se mejoran enormemente si se opta por codificación usando el método Data-Oriented Design (Diseño Orientado a Datos)?",
    options: [
      {
        label: "A",
        text: "Menor calor emitido en la compilación y aumento de velocidad en transistores fijos.",
      },
      {
        label: "B",
        text: "La latencia y localidad logrando acelerar procesos al explotar al máximo la jerarquía RAM-Caché.",
      },
      {
        label: "C",
        text: "El Hit Rate general de lecturas, mitigando los vaciados y fallos (miss) concurrentes.",
      },
      {
        label: "D",
        text: "Las frecuencias base de oscilador local interno.",
      },
    ],
    correctAnswer: "B, C",
    justification:
      "Un algoritmo diseñado consciente de la organización de los datos respeta la contigüidad en memoria, aprovechando el hardware de la Caché, elevando los aciertos (Hit Rate) y el throughput.",
    type: "multiple",
    difficulty: "medium",
    topic: "Métricas de Rendimiento",
  },
  {
    id: 57,
    unit: 1,
    question:
      'Al usar máquinas virtuales en una computadora ¿Qué se conoce tradicionalmente bajo el nombre de "Anfitrión"?',
    options: [
      {
        label: "A",
        text: "El Firmware incrustado base tipo BIOS operando.",
      },
      {
        label: "B",
        text: "El sistema operativo alojado en el hipervisor virtual.",
      },
      {
        label: "C",
        text: "El Sistema Operativo fisicamente instalado en el hardware local original.",
      },
      {
        label: "D",
        text: "Las interrupciones en el hipervisor distribuido tipo 1.",
      },
    ],
    correctAnswer: "C",
    justification:
      'El SO anfitrión rige directamente sobre la computadora controlando el hardware y entregando recursos a los hipervisores Tipo 2 instalados e "Invitados" virtuales.',
    type: "single",
    difficulty: "medium",
    topic: "Niveles de Abstracción",
  },
  {
    id: 58,
    unit: 1,
    question:
      "Si existe una dificultad para el Pipelining dictada por la complejidad de las instrucciones CISC, ¿qué medidas toman los fabricantes x86 históricamente para resolver esta disyuntiva en la ejecución?",
    options: [
      {
        label: "A",
        text: "Migran el 100% de la compatibilidad base de servidores al núcleo RISC-V simplificando la memoria virtual.",
      },
      {
        label: "B",
        text: 'Fragmentan lógicamente las instrucciones complejas en partes denominadas internamente "micro-ops" simples tratables por un pipeline.',
      },
      {
        label: "C",
        text: "Desarrollan la implementación de caché de decodificación o rastreo interno (Trace Cache) insertando operaciones a cauces superescalares.",
      },
      {
        label: "D",
        text: "Incrementan la RAM principal virtual para absorber todas las interrupciones externas.",
      },
    ],
    correctAnswer: "B, C",
    justification:
      "El núcleo CISC (x86) emula internamente ventajas del procesamiento RISC fraccionando instrucciones complejas en micro-ops operables bajo cauces optimizados.",
    type: "multiple",
    difficulty: "medium",
    topic: "Diseño de Cauces (Pipelining)",
  },
  {
    id: 60,
    unit: 1,
    question:
      "En relación al nivel de lenguaje Ensamblador (Nivel 4), ¿Cuáles premisas lo caracterizan estructuralmente frente al desarrollo de software?",
    options: [
      {
        label: "A",
        text: "Dispone de variables universales dinámicas anidadas automáticamente de alto nivel independiente.",
      },
      {
        label: "B",
        text: "Cada sentencia programada se traduce directamente a instrucciones mecánicas dependientes de la arquitectura del fabricante (ISA).",
      },
      {
        label: "C",
        text: 'Sustituye el modelo clásico de "ceros y unos" usando mnemónicos lógicos (ADD, MOV, LOAD) interpretados luego a binario.',
      },
      {
        label: "D",
        text: "Abstrae de la API del hipervisor las máquinas huésped y puertos de red.",
      },
    ],
    correctAnswer: "B, C",
    justification:
      "El lenguaje ensamblador sustituye el lenguaje binario por mnemotécnicos, pero permanece atado de forma directa al hardware y a la ISA respectiva de la máquina.",
    type: "multiple",
    difficulty: "medium",
    topic: "Niveles de Abstracción",
  },
  {
    id: 62,
    unit: 1,
    question:
      "¿Qué características fundamentan la eficacia de las técnicas de Pipelining aplicables en un diseño Microprocesador?",
    options: [
      {
        label: "A",
        text: "Divide el ciclo en compartimentos, solapando las fases de procesamiento de las instrucciones en ejecución.",
      },
      {
        label: "B",
        text: "Optimiza los recursos buscando que el número de ciclos por instrucción (CPI) ideal se aproxime a uno constante.",
      },
      {
        label: "C",
        text: "Permite resolver simultáneamente etapas del procesador ejecutando, leyendo o descodificando distintos operandos en paralelo.",
      },
      {
        label: "D",
        text: "Elimina la barrera rotacional magnética de los platos de almacenamiento secundario.",
      },
    ],
    correctAnswer: "A, B, C",
    justification:
      "El pipelining permite solapar las etapas de ejecución (IF, ID, EX, MEM), acercando el rendimiento general (Throughput) a un CPI teórico ideal de uno.",
    type: "multiple",
    difficulty: "medium",
    topic: "Diseño de Cauces (Pipelining)",
  },
  {
    id: 64,
    unit: 1,
    question:
      "Respecto a la estructura clásica de Von Neumann, ¿Qué limitaciones reales impactan el diseño del procesamiento?",
    options: [
      {
        label: "A",
        text: "El riesgo de sobreescritura errática de memoria si un proceso defectuoso corrompe el espacio de código.",
      },
      {
        label: "B",
        text: "No separa el disco magnético de la RAM lógica.",
      },
      {
        label: "C",
        text: "El procesamiento secuencial lineal del flujo único que limita el paralelismo nativo.",
      },
      {
        label: "D",
        text: "Requiere multiplexión DMA virtual obligatoria.",
      },
    ],
    correctAnswer: "A, C",
    justification:
      "Al unificar el almacenamiento de datos e instrucciones en un mismo espacio, un error de software puede corromper el código ejecutable. Además, el canal único actúa como un embudo secuencial.",
    type: "multiple",
    difficulty: "medium",
    topic: "Modelos Arquitectónicos",
  },
  {
    id: 72,
    unit: 1,
    question:
      "¿En qué campos mantiene una fuerte vigencia la arquitectura basada en sistemas CISC empresariales o procesadores de escritorio de alta potencia?",
    options: [
      {
        label: "A",
        text: "Procesamiento crítico transaccional masivo en servidores bancarios e industriales Misión Crítica.",
      },
      {
        label: "B",
        text: "Computadoras de escritorio, entornos gaming y portátiles x86 de alto desempeño.",
      },
      {
        label: "C",
        text: "Estaciones remotas de IoT compuestas por microcontroladores autónomos.",
      },
      {
        label: "D",
        text: "Drones de bajo coste operando con micro-arquitecturas simplificadas.",
      },
    ],
    correctAnswer: "A, B",
    justification:
      "Los procesadores CISC nativos (arquitecturas x86 de Intel/AMD y Mainframes de Misión Crítica) sustentan el cómputo clásico debido a su potencia de cálculo y amplia compatibilidad hacia atrás.",
    type: "multiple",
    difficulty: "medium",
    topic: "Modelos Arquitectónicos",
  },
  {
    id: 74,
    unit: 1,
    question:
      "Con base en el uso de transistores lógicos a nivel de hardware físico, ¿qué principios dictan el funcionamiento de las compuertas lógicas elementales?",
    options: [
      {
        label: "A",
        text: "El flujo o bloqueo de impulsos eléctricos operando como interruptores en estados de conducción o corte.",
      },
      {
        label: "B",
        text: "Traducción abstracta de sentencias lógicas independientes del silicio.",
      },
      {
        label: "C",
        text: "Combinar circuitos físicos interconectados para materializar funciones matemáticas booleanas.",
      },
      {
        label: "D",
        text: "Ejecutar transferencias de datos en los canales internos del chip.",
      },
    ],
    correctAnswer: "A, C",
    justification:
      "Los transistores conducen (1) o bloquean (0) la corriente eléctrica. Al interconectarse en arreglos específicos, forman compuertas lógicas elementales (NAND, NOR, etc.).",
    type: "multiple",
    difficulty: "medium",
    topic: "Niveles de Abstracción",
  },
  {
    id: 75,
    unit: 1,
    question:
      'Al realizar virtualización "Tipo 2" (Hospedada) en hardware convencional, ¿cuál de los siguientes ejemplos corresponde a esta categoría?',
    options: [
      {
        label: "A",
        text: "VirtualBox ejecutándose dentro de un sistema operativo Windows o Linux.",
      },
      {
        label: "B",
        text: "Entornos Bare-metal basados en Proxmox VE instalados de forma directa.",
      },
      {
        label: "C",
        text: "Hipervisores comerciales tipo VMware ESXi interaccionando con el hardware crudo.",
      },
      {
        label: "D",
        text: "El registro interno de procesamiento aritmético.",
      },
    ],
    correctAnswer: "A",
    justification:
      "Los hipervisores Tipo 2 (como VirtualBox) se clasifican de esta manera porque se ejecutan como aplicaciones anidadas encima de un sistema operativo anfitrión primario.",
    type: "single",
    difficulty: "medium",
    topic: "Niveles de Abstracción",
  },
  {
    id: 77,
    unit: 1,
    question:
      'Identifique el factor encargado del desarrollo de la "Litografía" (miniaturización y disposición de transistores en el silicio) del chip de CPU:',
    options: [
      {
        label: "A",
        text: "Programador de sistemas operativos de bajo nivel.",
      },
      {
        label: "B",
        text: "Ingeniero de software especializado en compiladores y optimizaciones de caché.",
      },
      {
        label: "C",
        text: "Diseñadores e Ingenieros de Hardware en conjunto con la física de semiconductores.",
      },
      {
        label: "D",
        text: "Los circuitos decodificadores de la Unidad de Control.",
      },
    ],
    correctAnswer: "C",
    justification:
      "El diseño fisico del encapsulado, el incremento de frecuencias puras y la reducción nanométrica de la litografía del chip recaen exclusivamente bajo la ingeniería de hardware.",
    type: "single",
    difficulty: "medium",
    topic: "Niveles de Abstracción",
  },
  {
    id: 78,
    unit: 1,
    question:
      '¿Qué características confieren ventajas a las "Instrucciones Simples" típicas del paradigma de diseño RISC?',
    options: [
      {
        label: "A",
        text: "Extensas sentencias de longitud variable que agrupan macro-operaciones complejas.",
      },
      {
        label: "B",
        text: "Operaciones elementales ejecutadas en formatos fijos (ej. 32 bits) de fácil decodificación.",
      },
      {
        label: "C",
        text: "Manejo exclusivo de accesos a memoria mediante un modelo estricto Load/Store.",
      },
      {
        label: "D",
        text: "Dependencia nativa de hipervisores tipo 1 integrados a nivel de bus.",
      },
    ],
    correctAnswer: "B, C",
    justification:
      "RISC simplifica el repertorio de instrucciones al utilizar longitudes fijas y comandos elementales. Los accesos a memoria se restringen a operaciones explícitas de carga y almacenamiento (Load/Store).",
    type: "multiple",
    difficulty: "medium",
    topic: "Modelos Arquitectónicos",
  },
  {
    id: 83,
    unit: 1,
    question:
      "¿Qué condición técnica es indispensable para garantizar la eficacia de la segmentación (Pipeline) en la ejecución de instrucciones?",
    options: [
      {
        label: "A",
        text: "Que todas las subetapas (fases del cauce) avancen de forma equilibrada coordinadas por un período de reloj fijo.",
      },
      {
        label: "B",
        text: "Disminución rotacional de platos en almacenamiento mecánico secundario.",
      },
      {
        label: "C",
        text: "Exclusión o desactivación total de la Unidad de Control.",
      },
      {
        label: "D",
        text: "Virtualización exclusiva basada en canales virtuales directos.",
      },
    ],
    correctAnswer: "A",
    justification:
      "La eficacia del pipeline requiere una temporización estricta por ciclos de reloj. Esto asegura que todas las etapas pasen de una instrucción a otra de forma sincronizada (Lockstep).",
    type: "single",
    difficulty: "medium",
    topic: "Diseño de Cauces (Pipelining)",
  },
  {
    id: 84,
    unit: 1,
    question:
      "Determine las causas asociadas al riesgo latente de corromper datos o instrucciones en la arquitectura unificada de Von Neumann:",
    options: [
      {
        label: "A",
        text: "Interrupciones del canal DMA al gestionar dispositivos externos de E/S.",
      },
      {
        label: "B",
        text: "El uso de software anfitrión corriendo dentro de hipervisores complejos.",
      },
      {
        label: "C",
        text: "Defectos de Software (Bugs) donde un error de programación escribe accidentalmente sobre el espacio de instrucciones.",
      },
      {
        label: "D",
        text: "El uso de múltiples flujos de procesamiento paralelo masivo SIMD.",
      },
    ],
    correctAnswer: "C",
    justification:
      "Al compartir fisicamente el mismo bloque de memoria para almacenar código y datos, un puntero mal direccionado por un fallo de software (bug) puede sobrescribir las instrucciones en ejecución.",
    type: "single",
    difficulty: "medium",
    topic: "Modelos Arquitectónicos",
  },
  {
    id: 86,
    unit: 1,
    question:
      "Si se analiza el rendimiento de una CPU combinando la métrica MIPS y las especificaciones de su frecuencia base, ¿qué elemento se asocia directamente a la temporización?",
    options: [
      {
        label: "A",
        text: "La latencia del ciclo impuesta por el Reloj de Oscilación o frecuencia nativa del procesador.",
      },
      {
        label: "B",
        text: "Algoritmos internos de reordenamiento de bloques SSD en RAID.",
      },
      {
        label: "C",
        text: "Métodos de control asíncronos controlados por canales DMA externos.",
      },
      {
        label: "D",
        text: "Tablas de traducción alojadas en la estructura asociativa TLB.",
      },
    ],
    correctAnswer: "A",
    justification:
      "Las especificaciones en Megahertz o Gigahertz hacen referencia directa a la frecuencia de oscilación del reloj interno del procesador (pulsos lógicos ejecutados por segundo).",
    type: "single",
    difficulty: "medium",
    topic: "Métricas de Rendimiento",
  },
  {
    id: 87,
    unit: 1,
    question:
      "De acuerdo al control implementado en decodificadores sofisticados CISC, ¿qué método en hardware procesa internamente la ejecución de órdenes densas?",
    options: [
      {
        label: "A",
        text: "El uso de Microcódigo interno encargado de traducir las macro-instrucciones en micro-operaciones sencillas.",
      },
      {
        label: "B",
        text: "Estructuras de almacenamiento transitorio basadas en la caché L3.",
      },
      {
        label: "C",
        text: "Compiladores de lenguajes interpretados de alto nivel como Python.",
      },
      {
        label: "D",
        text: "Sistemas de arranque primarios de la máquina virtual.",
      },
    ],
    correctAnswer: "A",
    justification:
      "Los diseños CISC tradicionales se apoyan en una capa interna de microcódigo grabada en el procesador. Esta capa desglosa la complejidad de una instrucción variable antes de pasarla a las unidades lógicas.",
    type: "single",
    difficulty: "medium",
    topic: "Modelos Arquitectónicos",
  },
  {
    id: 89,
    unit: 1,
    question:
      "Al revisar la sintaxis fundamental del Lenguaje Ensamblador, ¿qué componente es el núcleo universal al estructurar una instrucción de máquina?",
    options: [
      {
        label: "A",
        text: "Dirección lógica del hipervisor de virtualización.",
      },
      {
        label: "B",
        text: "El Mnemónico o Código de Operación (Opcode) de la instrucción.",
      },
      {
        label: "C",
        text: "El valor de acarreo residual derivado del registro de banderas.",
      },
      {
        label: "D",
        text: "El puntero del registro Contador de Programa.",
      },
    ],
    correctAnswer: "B",
    justification:
      "El núcleo de toda instrucción en ensamblador se define a través de un mnemónico (ej. MOV, ADD, SUB), que representa de forma legible el Opcode que ejecutará la CPU.",
    type: "single",
    difficulty: "medium",
    topic: "Niveles de Abstracción",
  },
  {
    id: 93,
    unit: 1,
    question: "Función del Hipervisor (VMM):",
    options: [
      {
        label: "A",
        text: "Compilar lenguajes de alto nivel como Python de manera nativa.",
      },
      {
        label: "B",
        text: "Administrar y orquestar Máquinas Virtuales (VM) aisladas asignando recursos sobre el hardware real.",
      },
      {
        label: "C",
        text: "Traducir señales analógicas externas de redes de comunicación.",
      },
      {
        label: "D",
        text: "Almacenar los registros correspondientes a la memoria caché L1.",
      },
    ],
    correctAnswer: "B",
    justification:
      "El hipervisor actúa como una capa de control intermedia que gestiona y multiplexa la memoria, CPU y periféricos físicos reales para presentarlos a múltiples máquinas virtuales independientes.",
    type: "single",
    difficulty: "medium",
    topic: "Niveles de Abstracción",
  },
  {
    id: 94,
    unit: 1,
    question:
      "¿Quién es responsable de mejorar la eficiencia reduciendo el número total de instrucciones finales de un software ejecutable?",
    options: [
      {
        label: "A",
        text: "Ingenieros de hardware encargados de las obleas de silicio.",
      },
      {
        label: "B",
        text: "Diseñadores encargados de la microarquitectura de interconexiones básicas.",
      },
      {
        label: "C",
        text: "El Programador de la aplicación mediante código óptimo o las rutinas automáticas de un Compilador eficiente.",
      },
      {
        label: "D",
        text: "Diseñadores encargados de la electrónica analógica de buses del sistema.",
      },
    ],
    correctAnswer: "C",
    justification:
      "El desarrollo lógico inicial y la posterior optimización realizada durante la compilación determinan la cantidad total de instrucciones que serán enviadas a la ISA del procesador.",
    type: "single",
    difficulty: "medium",
    topic: "Niveles de Abstracción",
  },
  {
    id: 95,
    unit: 1,
    question: "Característica esencial de una arquitectura en Clúster:",
    options: [
      {
        label: "A",
        text: "Dependencia de un procesador único multicore de interconexiones internas masivas.",
      },
      {
        label: "B",
        text: "Fusión de placas base a través de puentes físicos PCI locales.",
      },
      {
        label: "C",
        text: "Dispositivos computacionales independientes acoplados mediante redes de comunicación (sistemas MIMD paralelos).",
      },
      {
        label: "D",
        text: "Latencia nula entre las consultas de registros de ejecución.",
      },
    ],
    correctAnswer: "C",
    justification:
      "Un clúster agrupa la potencia de cómputo de múltiples nodos independientes conectados por interfaces de red de alta velocidad, funcionando como un sistema unificado modular.",
    type: "single",
    difficulty: "medium",
    topic: "Procesamiento Paralelo",
  },
  {
    id: 100,
    unit: 1,
    question:
      "¿Cuál es la relación contemporánea real entre los modelos de arquitectura Harvard y Von Neumann en procesadores modernos de consumo?",
    options: [
      {
        label: "A",
        text: "Extinción absoluta del diseño de Harvard en la fabricación de microprocesadores.",
      },
      {
        label: "B",
        text: "Implementación de una solución Híbrida: organización Von Neumann a nivel externo macro (compartiendo RAM principal y buses), pero con divisiones Harvard en los núcleos internos (cachés L1 de datos e instrucciones separadas).",
      },
      {
        label: "C",
        text: "Extinción del uso del modelo de Von Neumann en computadoras con arquitectura x86.",
      },
      {
        label: "D",
        text: "Emulación estricta por software controlada por canales de acceso directo.",
      },
    ],
    correctAnswer: "B",
    justification:
      "Las CPUs modernas combinan lo mejor de ambos mundos: mantienen una memoria RAM unificada para datos y programas (Von Neumann), pero a nivel interno de núcleo implementan cachés Ll independientes para instrucciones (I-Cache) y datos (D-Cache) para evitar colisiones en el pipeline (Harvard).",
    type: "single",
    difficulty: "medium",
    topic: "Modelos Arquitectónicos",
  },
];
