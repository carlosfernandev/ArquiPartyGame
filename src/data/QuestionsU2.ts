import type { Question } from "../interfaces/Question.interface";

export const questionsU2: Question[] = [
  {
    id: 3,
    unit: 2,
    question:
      "Según la jerarquía de memoria, ¿cuál es el componente con el menor tiempo de acceso (latencia)?",
    options: [
      { label: "A", text: "La Memoria Principal (RAM)." },
      { label: "B", text: "Los Registros de la CPU." },
      { label: "C", text: "El disco de Estado Sólido (SSD)." },
      { label: "D", text: "La memoria Caché L3." },
    ],
    correctAnswer: "B",
    justification:
      "Los registros son memorias ultrarrápidas ubicadas internamente en el procesador con tiempos de acceso subnanométricos.",
    type: "single",
    difficulty: "medium",
    topic: "Jerarquía de Memoria",
  },
  {
    id: 4,
    unit: 2,
    question:
      '¿Qué eventos suceden durante la fase "Fetch" (Búsqueda) del ciclo de instrucción?',
    options: [
      { label: "A", text: "La ALU resuelve operaciones lógicas complejas." },
      { label: "B", text: "El Contador de Programa (PC) indica la dirección." },
      { label: "C", text: "La Unidad de Control vuelca los datos al disco." },
      {
        label: "D",
        text: "La instrucción viaja de la RAM al Registro de Instrucción (IR).",
      },
    ],
    correctAnswer: "B, D",
    justification:
      "En Fetch, la CPU envía la dirección desde el PC a la memoria y transfiere la instrucción leída hacia el IR.",
    type: "multiple",
    difficulty: "medium",
    topic: "Ciclo de instrucción",
  },
  {
    id: 5,
    unit: 2,
    question:
      '¿Cuál es el propósito esencial del "Translation Lookaside Buffer" (TLB)?',
    options: [
      { label: "A", text: "Reducir la rotación física del HDD." },
      { label: "B", text: "Guardar comandos paralelos del bus PCI." },
      {
        label: "C",
        text: "Actuar como caché asociativa para traducciones de memoria virtual.",
      },
      {
        label: "D",
        text: "Enfriar la CPU limitando la señal de reloj sincrono.",
      },
    ],
    correctAnswer: "C",
    justification:
      "El TLB es una memoria que almacena traducciones recientes de páginas de memoria virtual a fisica, evitando dobles consultas a la RAM.",
    type: "single",
    difficulty: "medium",
    topic: "Jerarquía de Memoria",
  },
  {
    id: 7,
    unit: 2,
    question:
      "¿Qué función matemática se utiliza para calcular el Tiempo de Acceso Efectivo (EAT) de una caché?",
    options: [
      { label: "A", text: "Sumar directamente la latencia RAM y la de disco." },
      {
        label: "B",
        text: "Interpolar la capacidad en Gigabytes con los GHz del reloj.",
      },
      {
        label: "C",
        text: "Multiplicar el Hit Rate por el tiempo de la caché y agregar los fallos a la RAM.",
      },
      {
        label: "D",
        text: "Dividir los Ciclos Por Instrucción (CPI) para el paralelismo espacial.",
      },
    ],
    correctAnswer: "C",
    justification:
      "EAT considera la eficiencia multiplicando el porcentaje de aciertos (Hit Rate) por la latencia de caché y evaluando las penalizaciones de la RAM.",
    type: "single",
    difficulty: "medium",
    topic: "Jerarquía de Memoria",
  },
  {
    id: 9,
    unit: 2,
    question:
      "Dentro del hardware de almacenamiento, ¿cuál métrica define el tiempo perdido mientras el brazo se desplaza al cilindro correcto en un HDD?",
    options: [
      { label: "A", text: "Retraso rotacional." },
      { label: "B", text: "Throughput secuencial." },
      { label: "C", text: "Tiempo de búsqueda (Seek Time)." },
      { label: "D", text: "Latencia de memoria NAND." },
    ],
    correctAnswer: "C",
    justification:
      'El "Seek Time" o tiempo de búsqueda es la latencia mecánica inherente producida al mover el cabezal hacia las pistas requeridas.',
    type: "single",
    difficulty: "medium",
    topic: "Almacenamiento",
  },
  {
    id: 10,
    unit: 2,
    question:
      "¿Qué arquitecturas RAID proporcionan alta tolerancia a fallos mediante redundancia fisica de la información?",
    options: [
      { label: "A", text: "RAID 0 (Data Striping puro sin paridad)." },
      { label: "B", text: "RAID 1 (Mirroring o Espejo)." },
      { label: "C", text: "RAID 5 (Striping con Paridad Distribuida)." },
      { label: "D", text: "Discos simples magnéticos (JBOD)." },
    ],
    correctAnswer: "B, C",
    justification:
      "Tanto RAID 1 (espejo total) como RAID 5 (striping con bloques de paridad) soportan roturas de discos sin detener el sistema y sin perder información.",
    type: "multiple",
    difficulty: "medium",
    topic: "Almacenamiento",
  },
  {
    id: 11,
    unit: 2,
    question:
      "¿Cuál es el rol exclusivo del Registro MAR (Memory Address Register) en la CPU?",
    options: [
      { label: "A", text: "Acumular los resultados de la Unidad Aritmética." },
      {
        label: "B",
        text: "Guardar temporalmente el dato numérico traído de memoria.",
      },
      {
        label: "C",
        text: "Contener la dirección física de RAM donde se leerá o escribirá.",
      },
      {
        label: "D",
        text: "Identificar el estado de las banderas condicionales (Zero, Carry).",
      },
    ],
    correctAnswer: "C",
    justification:
      'El MAR funciona estrictamente como el puntero de direcciones enviado por el bus respectivo, definiendo "dónde" buscar.',
    type: "single",
    difficulty: "medium",
    topic: "Registros y CPU",
  },
  {
    id: 14,
    unit: 2,
    question:
      'Al organizar las autopistas del sistema (buses), ¿qué componentes utilizan el "Bus PCI" de forma estándar por su jerarquía?',
    options: [
      { label: "A", text: "Los registros internos de la Unidad de Control." },
      { label: "B", text: "Tarjetas Gráficas de alta velocidad." },
      { label: "C", text: "Controladoras de arreglos RAID." },
      { label: "D", text: "Los multiplicadores lógicos del procesador." },
    ],
    correctAnswer: "B, C",
    justification:
      "El bus de alta velocidad (PCI) conecta adaptadores potentes como tarjetas gráficas, red gigabit y controladoras RAID para desacoplar el tráfico periférico.",
    type: "multiple",
    difficulty: "medium",
    topic: "Buses del Sistema",
  },
  {
    id: 15,
    unit: 2,
    question:
      '¿A qué se refiere la "Localidad Espacial" en el contexto de gestión de memorias caché?',
    options: [
      {
        label: "A",
        text: "Un dato reciente será consultado repetidamente en el futuro corto.",
      },
      {
        label: "B",
        text: "Mover la RAM lo más cerca fisicamente del socket de la CPU.",
      },
      {
        label: "C",
        text: "Los datos ubicados en direcciones de memoria contiguas se usarán pronto.",
      },
      {
        label: "D",
        text: "El fraccionamiento del espacio de memoria virtual en segmentos fijos.",
      },
    ],
    correctAnswer: "C",
    justification:
      "La localidad espacial postula que tras acceder a un bloque de información (ej. vectores), los datos circundantes serán leídos inminentemente.",
    type: "single",
    difficulty: "medium",
    topic: "Jerarquía de Memoria",
  },
  {
    id: 17,
    unit: 2,
    question:
      '¿Qué función de hardware habilita directamente el "Aislamiento de procesos" a nivel memoria en los sistemas operativos modernos?',
    options: [
      { label: "A", text: "La interrupción de teclado a través del bus PCI." },
      {
        label: "B",
        text: "El arbitraje del bus de control de alta velocidad.",
      },
      {
        label: "C",
        text: "La predicción de saltos en el flujo del Pipelining.",
      },
      { label: "D", text: "La Unidad de Gestión de Memoria (MMU)." },
    ],
    correctAnswer: "D",
    justification:
      "La MMU interviene entre el procesador y la memoria física controlando permisos de acceso, lo que aísla la memoria de cada proceso.",
    type: "single",
    difficulty: "medium",
    topic: "Jerarquía de Memoria",
  },
  {
    id: 19,
    unit: 2,
    question:
      '¿En qué consisten las operaciones implementadas por algoritmos "Wear Leveling" en el contexto del hardware?',
    options: [
      {
        label: "A",
        text: "Repartir escrituras equitativamente para prolongar la vida limitada de las celdas Flash.",
      },
      {
        label: "B",
        text: "Nivelar la temperatura del encapsulado de la CPU mediante ventilación dinámica.",
      },
      {
        label: "C",
        text: "Acelerar artificialmente la velocidad rotacional del plato de disco duro.",
      },
      {
        label: "D",
        text: "Ajustar el voltaje de la fuente de poder ante peticiones masivas del procesador.",
      },
    ],
    correctAnswer: "A",
    justification:
      "Al poseer un número de borrados finito, los SSD ocupan algoritmos para equilibrar la fatiga a lo largo de todos sus bloques celulares, impidiendo la muerte prematura del chip.",
    type: "single",
    difficulty: "medium",
    topic: "Almacenamiento",
  },
  {
    id: 20,
    unit: 2,
    question:
      'Al procesar una instrucción en lenguaje ensamblador como ADD R1, R2, R3, ¿qué acciones ocurren durante la fase de "Ejecución"?',
    options: [
      {
        label: "A",
        text: "La unidad aritmética suma los contenidos lógicos de R2 y R3.",
      },
      { label: "B", text: "La CPU copia el OP code desde la memoria RAM." },
      {
        label: "C",
        text: "El resultado derivado se guarda temporalmente en el registro R1.",
      },
      {
        label: "D",
        text: "El registro PC es borrado y reasignado a cero obligatoriamente.",
      },
    ],
    correctAnswer: "A, C",
    justification:
      "Durante Execute, la ALU materializa la acción indicada por la Unidad de Control (sumar R2+R3) y transfiere inmediatamente el producto hacia el registro objetivo R1.",
    type: "multiple",
    difficulty: "medium",
    topic: "Ciclo de instrucción",
  },
  {
    id: 21,
    unit: 2,
    question:
      "¿Qué característica hace de la técnica Acceso Directo a Memoria (DMA) una solución arquitectónica esencial?",
    options: [
      {
        label: "A",
        text: "Multiplexa peticiones priorizando las conexiones del mouse.",
      },
      {
        label: "B",
        text: "Copia instrucciones a la memoria caché de Nivel 1.",
      },
      {
        label: "C",
        text: "Descarga a la CPU del peso de mover bloques de datos entre RAM y periféricos.",
      },
      {
        label: "D",
        text: "Extiende transistores físicos utilizando microarquitecturas dinámicas.",
      },
    ],
    correctAnswer: "C",
    justification:
      "El DMA intercede para transvasar datos de disco a memoria sin someter a la CPU a ciclos de espera inútiles por intervenciones constantes.",
    type: "single",
    difficulty: "medium",
    topic: "Entrada/Salida y Periféricos",
  },
  {
    id: 22,
    unit: 2,
    question:
      '¿Cuáles son los principios fundamentales definidos como "Reglas de toma de decisiones" en arquitecturas híbridas (Cold/Hot data)?',
    options: [
      {
        label: "A",
        text: "Asumir la infalibilidad de todo dispositivo SSD o magnético en hardware genérico.",
      },
      {
        label: "B",
        text: "Diseñar software asumiendo que los componentes de disco duro eventualmente fallarán.",
      },
      {
        label: "C",
        text: "Disponer discos de Estado Sólido específicamente para archivos fríos y resguardos (backups).",
      },
      {
        label: "D",
        text: "Colocar SSD en el Tier 1 (Capa de Rendimiento) para Bases de Datos activas.",
      },
    ],
    correctAnswer: "B, D",
    justification:
      "Un diseño maduro usa SSD para alta transaccionalidad, desplaza bases históricas a HDD y acepta estadísticamente que ocurrirán roturas exigiendo redundancia.",
    type: "multiple",
    difficulty: "medium",
    topic: "Almacenamiento",
  },
  {
    id: 23,
    unit: 2,
    question:
      'Dentro del modelo de arquitectura, ¿qué componente regula estrictamente eventos secuenciales mediante temporización "Síncrona"?',
    options: [
      { label: "A", text: "El protocolo de apretón de manos (Handshaking)." },
      {
        label: "B",
        text: "El pulso constante de un Oscilador Global (Reloj).",
      },
      { label: "C", text: "El hipervisor de la máquina virtual anidada." },
      { label: "D", text: "El disco de paridad distribuida en sistemas NAS." },
    ],
    correctAnswer: "B",
    justification:
      "Los modelos síncronos coordinan todas las operaciones dictándolas a un oscilador central único de frecuencia rígida.",
    type: "single",
    difficulty: "medium",
    topic: "Buses del Sistema",
  },
  {
    id: 26,
    unit: 2,
    question:
      '¿Cuáles de las sentencias definen adecuadamente al "Ancho del Bus de Direcciones"?',
    options: [
      {
        label: "A",
        text: "Limita el número de periféricos paralelos en arbitraje sincrono.",
      },
      {
        label: "B",
        text: "Determina la máxima capacidad de memoria fisica direccionable nativamente por la CPU.",
      },
      {
        label: "C",
        text: "Define la cantidad de ciclos por instrucción que consume el pipelining.",
      },
      {
        label: "D",
        text: "Expresa si un procesador soporta arquitecturas x86 clásicas.",
      },
    ],
    correctAnswer: "B",
    justification:
      "La cantidad de hilos eléctricos (bits) del Bus de Direcciones limita el espacio máximo accesible, ej: 32 bits equivalen a 4GB direccionables fisicos.",
    type: "single",
    difficulty: "medium",
    topic: "Buses del Sistema",
  },
  {
    id: 30,
    unit: 2,
    question:
      '¿Cuáles de los componentes pertenecen firmemente a la "Capa de Rendimiento" (Tier 1 de Hot Data) en una infraestructura jerárquica?',
    options: [
      { label: "A", text: "Servidores de videovigilancia histórica." },
      { label: "B", text: "Bases de Datos transaccionales en tiempo real." },
      { label: "C", text: "Dispositivos NVMe y SSD SATA ubicados en el host." },
      { label: "D", text: "Backups masivos en discos duros mecánicos SAS." },
    ],
    correctAnswer: "B, C",
    justification:
      "El Tier 1 o Hot Data requiere latencia mínima y alto IOPS, proporcionado de forma óptima por memorias flash orientadas a sistemas virtualizados y DB.",
    type: "multiple",
    difficulty: "medium",
    topic: "Almacenamiento",
  },
  {
    id: 32,
    unit: 2,
    question:
      "¿Qué ventajas proporcionan las matrices de discos en configuración RAID 0 (Data Striping puro sin protección)?",
    options: [
      {
        label: "A",
        text: "Ofrece el máximo desempeño y ancho de banda al leer fragmentos divididos en paralelo.",
      },
      {
        label: "B",
        text: "Dispone de bits de paridad computados capaces de reconstruir sectores ilegibles.",
      },
      {
        label: "C",
        text: "Es un diseño especializado en ambientes de alta sensibilidad transaccional.",
      },
      {
        label: "D",
        text: "Actúa idealmente en tareas de renderizado y edición de multimedia de extremo peso.",
      },
    ],
    correctAnswer: "A, D",
    justification:
      "RAID 0 acelera las transferencias dividiéndolas sin redundancia. Es veloz (edición 3D, video) pero al fallar un solo soporte se colapsa la lógica del conjunto total.",
    type: "multiple",
    difficulty: "medium",
    topic: "Almacenamiento",
  },
  {
    id: 36,
    unit: 2,
    question:
      '¿Cuáles son responsabilidades de los circuitos internos de "Banderas" (Flags) incorporados al registro de microprocesadores?',
    options: [
      {
        label: "A",
        text: "Interpretar la señal de reloj global oscilante para sincronizar el Bus Local.",
      },
      {
        label: "B",
        text: 'Guardar notificaciones lógicas sobre el "Acarreo" (Carry) después de operaciones.',
      },
      {
        label: "C",
        text: "Marcar con signo (Negativo o Positivo) el excedente de las sumas matemáticas operadas.",
      },
      {
        label: "D",
        text: "Señalar con bits de paridad magnéticos los defectos detectados en almacenamiento.",
      },
    ],
    correctAnswer: "B, C",
    justification:
      "El banco de registros retiene pequeñas banderas de estado como Cero, Signo o Acarreo que denotan las características del cálculo de la Unidad Aritmética Lógica final.",
    type: "multiple",
    difficulty: "medium",
    topic: "Registros y CPU",
  },
  {
    id: 37,
    unit: 2,
    question:
      'Al trabajar con sistemas de Interfaz Entrada/Salida, ¿qué limitante exhibe la topología "Polled" que se resuelve con "Interrupciones" (IRQ)?',
    options: [
      {
        label: "A",
        text: "El sistema se asfixia constantemente preguntando activamente (polling) al dispositivo si posee nuevos datos.",
      },
      {
        label: "B",
        text: "Se destruye la caché L3 por sobreescritura de paridad de bus.",
      },
      {
        label: "C",
        text: "Los hipervisores se apagan impidiendo traducción en el TLB.",
      },
      {
        label: "D",
        text: "Las compuertas NAND se desgastan por bucles cíclicos.",
      },
    ],
    correctAnswer: "A",
    justification:
      'En encuestas (polling) constantes de E/S, la CPU desgasta ciclos verificando periféricos lentos. La línea de control de interrupciones (IRQ) subsana esto "avisando" al procesador.',
    type: "single",
    difficulty: "medium",
    topic: "Entrada/Salida y Periféricos",
  },
  {
    id: 42,
    unit: 2,
    question:
      "¿Cuáles de los sistemas subyacentes se ven beneficiados mediante la estricta implementación de memorias Flash del tipo NOR?",
    options: [
      {
        label: "A",
        text: "Respaldos de grandes servidores multimedia donde el espacio masivo impera ante el precio.",
      },
      {
        label: "B",
        text: "Dispositivos orientados fundamentalmente a Firmware integrados nativamente.",
      },
      {
        label: "C",
        text: "Lecturas ágiles e instantáneas focalizadas para placas madre y sistemas embebidos de arranque.",
      },
      {
        label: "D",
        text: "Sistemas en hipervisor para hospedar discos grandes del anfitrión.",
      },
    ],
    correctAnswer: "B, C",
    justification:
      "Mientras Flash NAND points a enorme capacidad en SSD, la tecnología Flash NOR posee densidades menores con alta velocidad focalizada para alojar Firmware y micro-sistemas de encendido.",
    type: "multiple",
    difficulty: "medium",
    topic: "Almacenamiento",
  },
  {
    id: 43,
    unit: 2,
    question:
      'El proceso decodificador en la Unidad de Control analiza el "Opcode" de un registro de instrucción de 8 bits. Si los bits superiores identifican "1000", ¿qué orden indica este identificador operativo estándar en esquemas simulados?',
    options: [
      { label: "A", text: "Load." },
      { label: "B", text: "Store." },
      { label: "C", text: "Add." },
      { label: "D", text: "Sub." },
    ],
    correctAnswer: "C",
    justification:
      'En la tabla de simulaciones de instrucción base, el Opcode "1000" corresponde al comando de suma ADD a nivel CPU.',
    type: "single",
    difficulty: "medium",
    topic: "Registros y CPU",
  },
  {
    id: 45,
    unit: 2,
    question:
      "Durante el procesamiento, si la CPU necesita interactuar velozmente mediante señales internas predefinidas sin estresar niveles arquitectónicos superiores, usa en particular una vía llamada:",
    options: [
      { label: "A", text: "Bus de expansión adaptado para periféricos." },
      { label: "B", text: "Hipervisor de virtualización Tipo 2 hospedado." },
      { label: "C", text: "Memoria caché de segundo nivel." },
      { label: "D", text: "Líneas multiplexadas pasivas." },
    ],
    correctAnswer: "A",
    justification:
      "El Bus de Expansión actúa en el nivel inferior jerárquico conteniendo dispositivos lentos (ej. USB) de tal forma de absorber tráfico y separarlo de la CPU y memoria crítica.",
    type: "single",
    difficulty: "medium",
    topic: "Buses del Sistema",
  },
  {
    id: 47,
    unit: 2,
    question:
      '¿Qué unidad es referida convencionalmente como "el cerebro" o "gestor invisible", operando como despachador interpretativo interno?',
    options: [
      { label: "A", text: "El Transistor." },
      { label: "B", text: "Unidad Central de Proceso (CPU)." },
      { label: "C", text: "Interfaz PCI-E." },
      { label: "D", text: "Memoria Eeprom flash." },
    ],
    correctAnswer: "B",
    justification:
      "La Unidad Central de Proceso es definida en analogía fundamental como el cerebro maestro encargado de transmutar datos decodificados en acciones a todos los subsistemas.",
    type: "single",
    difficulty: "medium",
    topic: "Registros y CPU",
  },
  {
    id: 50,
    unit: 2,
    question:
      "Para compensar limitaciones y prevenir inanición, el diseño de la jerarquía global obedece a un dilema físico inquebrantable, ¿cómo se estipula?",
    options: [
      {
        label: "A",
        text: "Los dispositivos ultra-veloces sólo existen en la base piramidal absorbiendo toda la información caliente.",
      },
      {
        label: "B",
        text: "Memoria a velocidades altísimas será invariablemente costosa y consecuentemente de menor capacidad absoluta en los chips de un procesador.",
      },
      {
        label: "C",
        text: "La memoria RAM volátil a gran escala proveerá retención persistente a velocidades de caché.",
      },
      {
        label: "D",
        text: "Todos los servidores transaccionales se migrarán a matrices RAID mecánicas logrando máxima velocidad.",
      },
    ],
    correctAnswer: "B",
    justification:
      "La pirámide indica contundentemente el compromiso ineludible o trade-off fundamental fisico: todo dispositivo de latencias mínimas implica un costo elevado por bit, limitando su densidad física operativa.",
    type: "single",
    difficulty: "medium",
    topic: "Jerarquía de Memoria",
  },
  {
    id: 53,
    unit: 2,
    question:
      "Al describir el ensamblaje de la CPU, ¿qué unidad interpreta las instrucciones de la memoria y emite señales de control para su ejecución?",
    options: [
      { label: "A", text: "La Unidad Aritmético Lógica (ALU)." },
      { label: "B", text: "Memoria Caché de Tercer Nivel (L3)." },
      { label: "C", text: "Unidad de Control (CU)." },
      { label: "D", text: "Puerto USB." },
    ],
    correctAnswer: "C",
    justification:
      "La unidad de control procesa las instrucciones, desentrama secuencias en bruto en secuencias lógicas e impone comandos ejecutivos al resto del sistema.",
    type: "single",
    difficulty: "medium",
    topic: "Registros y CPU",
  },
  {
    id: 54,
    unit: 2,
    question:
      'Al clasificar topologías de los dispositivos periféricos (E/S), ¿qué objetos forman parte primordial del grupo mixto "Entrada/Salida"?',
    options: [
      {
        label: "A",
        text: "Pantalla multitáctil e impresoras multifuncionales integradas con escáner.",
      },
      {
        label: "B",
        text: "Audífonos de sonido direccional con cable para audio clásico.",
      },
      { label: "C", text: "Mouse ópticos de puerto USB estándar." },
      {
        label: "D",
        text: "Adaptadores de Wi-Fi orientados a comunicaciones bidireccionales.",
      },
    ],
    correctAnswer: "A, D",
    justification:
      "Dispositivos bidireccionales emiten impulsos pero también captan estados externos (pantallas táctiles o adaptadores de red), comportándose de forma dual.",
    type: "multiple",
    difficulty: "medium",
    topic: "Entrada/Salida y Periféricos",
  },
  {
    id: 55,
    unit: 2,
    question:
      'Si se indica "Tiempos de Acceso > 100,000 ns" en la analítica de rendimiento de la computadora, ¿a qué escalón jerárquico señala este diagnóstico?',
    options: [
      { label: "A", text: "A las compuertas lógicas de la memoria Caché." },
      {
        label: "B",
        text: "Al almacenamiento secundario de tipo magnético o mecánico.",
      },
      { label: "C", text: "Memoria Flash NVMe." },
      { label: "D", text: "El registro MAR incrustado del pipeline frontal." },
    ],
    correctAnswer: "B",
    justification:
      "Acceder a platos mecánicos requiere la búsqueda rotacional del cabezal, arrastrando una latencia medida en cientos de miles de nanosegundos (HDD/Almacenamiento).",
    type: "single",
    difficulty: "medium",
    topic: "Almacenamiento",
  },
  {
    id: 59,
    unit: 2,
    question:
      "¿En qué consisten los discos duros con capacidad base JBOD, con referencia a esquemas estructurados de almacenamiento de datos?",
    options: [
      { label: "A", text: "Son configuraciones nativas ultraveloces RAID-0." },
      {
        label: "B",
        text: "Sistemas lógicos sin arreglos redundantes que agrupan volúmenes independientes.",
      },
      {
        label: "C",
        text: "Subsistemas RAID de múltiples paridades redundantes de lectura activa.",
      },
      {
        label: "D",
        text: "Estructuras hipervisores virtuales puras sin formato tipo NAS.",
      },
    ],
    correctAnswer: "B",
    justification:
      "JBOD (Just a Bunch Of Disks) agrupa discos fisicos de almacenamiento pero prescinde del striping paralelo de RAID o del espejo (Mirroring), sin ofrecer redundancia.",
    type: "single",
    difficulty: "medium",
    topic: "Almacenamiento",
  },
  {
    id: 61,
    unit: 2,
    question:
      "Durante la fase de decodificación (Decode), la Unidad de Control extrae los bits del registro de instrucción. En estructuras teóricas de 8 bits, ¿qué suelen representar los bits bajos del identificador?",
    options: [
      { label: "A", text: "El Registro IR decodificado temporal." },
      { label: "B", text: "La RAM del Host externa." },
      { label: "C", text: "La ubicación de destino o dirección del operando." },
      {
        label: "D",
        text: "El acarreo residual activo binario interno de la ALU.",
      },
    ],
    correctAnswer: "C",
    justification:
      "Normalmente en arquitecturas de 8 bits básicas, la mitad alta (Nibble superior) denota la orden u Operando (OpCode) y la mitad baja dicta la dirección física (Address).",
    type: "single",
    difficulty: "medium",
    topic: "Registros y CPU",
  },
  {
    id: 63,
    unit: 2,
    question:
      'De acuerdo al uso, el "Reloj oscilador" emite una onda constante. ¿Qué denota un "Ciclo de reloj"?',
    options: [
      {
        label: "A",
        text: "El rango temporal o intervalo entre pulsos sucesivos del oscilador.",
      },
      {
        label: "B",
        text: "Cantidad en Gigaflops de procesamiento gráfico de las GPU.",
      },
      { label: "C", text: "Multiplicidad de arreglos SSD RAID." },
      { label: "D", text: "Capacidad en memoria RAM síncrona." },
    ],
    correctAnswer: "A",
    justification:
      "Un ciclo de reloj es el margen o tiempo transcurrido entre latidos (pulsos) sucesivos fijado por el cristal del procesador.",
    type: "single",
    difficulty: "medium",
    topic: "Buses del Sistema",
  },
  {
    id: 65,
    unit: 2,
    question:
      "¿Qué componente procesa matemáticamente lógicas NOT, XOR, sumas o desplazamientos de bits a nivel de silicio interno?",
    options: [
      { label: "A", text: "Memoria Caché de segundo nivel L2." },
      { label: "B", text: "Unidad Aritmético Lógica (ALU)." },
      { label: "C", text: "Micro-ops provenientes del TLB." },
      { label: "D", text: "Memoria Eeprom flash nativa." },
    ],
    correctAnswer: "B",
    justification:
      "Toda operación aritmética, operaciones lógicas booleanas o desplazamientos de bits recaen siempre dentro de la Unidad Aritmético Lógica (ALU).",
    type: "single",
    difficulty: "medium",
    topic: "Registros y CPU",
  },
  {
    id: 66,
    unit: 2,
    question:
      "A diferencia del estándar PCI tradicional paralelo, ¿qué innovación introduce la arquitectura PCIe moderna?",
    options: [
      {
        label: "A",
        text: "Utiliza hilos de memoria puros con un reloj global síncrono externo.",
      },
      {
        label: "B",
        text: "Implementa enlaces seriales punto a punto lógicos dedicados.",
      },
      {
        label: "C",
        text: "Evita colisiones y cuellos de botella empleando una topología conmutada (Switched Fabric).",
      },
      {
        label: "D",
        text: "Unifica la RAM y los SSD en un único bus híbrido DMA.",
      },
    ],
    correctAnswer: "B, C",
    justification:
      "PCI Express se moderniza utilizando líneas seriales dedicadas y conmutadas, evitando la contención de datos y las lentitudes asociadas a los buses compartidos tradicionales.",
    type: "multiple",
    difficulty: "medium",
    topic: "Buses del Sistema",
  },
  {
    id: 67,
    unit: 2,
    question:
      "Respecto al tiempo efectivo de lectura, ¿Qué penalidad recae en el sistema al carecer (Miss) de un dato en la memoria caché?",
    options: [
      {
        label: "A",
        text: "Retorno forzado y detención del Pipelining a nivel de arreglos externos.",
      },
      {
        label: "B",
        text: "Consulta obligada y lectura demorada a la jerarquía de memoria principal (RAM).",
      },
      {
        label: "C",
        text: "Incremento súbito de Giga Hertz en el bus de la memoria RAM virtual.",
      },
      { label: "D", text: "Ejecutar el hipervisor de forma asincrona." },
    ],
    correctAnswer: "B",
    justification:
      "Un fallo de caché (Cache Miss) obliga al procesador a pagar una penalización de tiempo al tener que buscar los datos en memorias más profundas y lentas como la RAM principal.",
    type: "single",
    difficulty: "medium",
    topic: "Jerarquía de Memoria",
  },
  {
    id: 68,
    unit: 2,
    question:
      "¿Qué métricas o características definen y potencian a una matriz de almacenamiento en configuración RAID Nivel 0?",
    options: [
      {
        label: "A",
        text: "Velocidad multiplicada al leer fragmentos distribuidos (Striping) de forma simultánea.",
      },
      {
        label: "B",
        text: "Aumento contundente en el ancho de banda global de transferencia del arreglo de discos.",
      },
      {
        label: "C",
        text: "Tolerancia invulnerable ante colapsos físicos o roturas de discos independientes.",
      },
      {
        label: "D",
        text: "Sumatoria teórica pasiva del caché nativo del sistema de archivos.",
      },
    ],
    correctAnswer: "A, B",
    justification:
      "RAID 0 distribuye los datos entre los discos logrando el máximo Throughput de lectura/escritura, pero prescinde por completo de la redundancia o bits de paridad ante fallos.",
    type: "multiple",
    difficulty: "medium",
    topic: "Almacenamiento",
  },
  {
    id: 69,
    unit: 2,
    question:
      "¿En el ciclo de procesamiento de una instrucción, qué evento puntual marca la finalización de la fase de Ejecución (Execute)?",
    options: [
      {
        label: "A",
        text: "Cargar y actualizar la nueva dirección en el Contador de Programa (PC).",
      },
      {
        label: "B",
        text: "El envío del valor calculado en la ALU para ser guardado en el registro de destino.",
      },
      {
        label: "C",
        text: "Conmutar las interrupciones lógicas controladas por el DMA.",
      },
      {
        label: "D",
        text: "El retraso rotacional del plato mecánico secundario.",
      },
    ],
    correctAnswer: "B",
    justification:
      "La fase Execute se cierra guardando el producto derivado del cálculo en un registro acumulador u objetivo, actualizando a su vez las banderas de estado (Flags) correspondientes.",
    type: "single",
    difficulty: "medium",
    topic: "Ciclo de instrucción",
  },
  {
    id: 70,
    unit: 2,
    question:
      "Identifique las responsabilidades asociadas directamente al Controlador de Acceso Directo a Memoria (DMA).",
    options: [
      {
        label: "A",
        text: "Desplazar bloques de datos de almacenamiento secundario hacia la memoria RAM libre de intervención directa de la CPU.",
      },
      {
        label: "B",
        text: "Evitar que la CPU desperdicie ciclos de reloj en un bucle esperando periféricos lentos de E/S.",
      },
      {
        label: "C",
        text: "Ejecutar código anidado en lenguaje ensamblador para máquinas virtuales.",
      },
      {
        label: "D",
        text: "Reducir el consumo eléctrico de las líneas dedicadas PCIe.",
      },
    ],
    correctAnswer: "A, B",
    justification:
      "El DMA alivia la carga de procesamiento del procesador asumiendo las transferencias masivas entre periféricos y memoria de forma autónoma.",
    type: "multiple",
    difficulty: "medium",
    topic: "Entrada/Salida y Periféricos",
  },
  {
    id: 71,
    unit: 2,
    question:
      "De acuerdo a los registros internos de la CPU, ¿cuál actúa específicamente almacenando el Opcode de la instrucción que se procesa actualmente?",
    options: [
      { label: "A", text: "Registro de propósito general B (Reg-B)." },
      { label: "B", text: "Registro de Instrucción (IR)." },
      { label: "C", text: "Contador de Programa (PC)." },
      { label: "D", text: "Registro de Dirección de Memoria (MAR)." },
    ],
    correctAnswer: "B",
    justification:
      "El IR (Instruction Register) mantiene de forma temporal el código binario de la instrucción leída para que sea analizado y decodificado por la Unidad de Control.",
    type: "single",
    difficulty: "medium",
    topic: "Registros y CPU",
  },
  {
    id: 73,
    unit: 2,
    question:
      'Identifique el concepto de la técnica "Handshaking" (Apretón de manos) dentro del protocolo de comunicación de buses del sistema.',
    options: [
      {
        label: "A",
        text: "Petición directa a la CPU a través de un canal exclusivo de memoria.",
      },
      {
        label: "B",
        text: "Multiplexación por división de tiempo en las líneas de datos.",
      },
      {
        label: "C",
        text: "Comunicación basada en señales de petición y reconocimiento, confirmando la sincronización entre componentes.",
      },
      {
        label: "D",
        text: "Borrado de las líneas de paridad integradas a los buffers.",
      },
    ],
    correctAnswer: "C",
    justification:
      "El handshaking sincroniza la transferencia entre dispositivos que operan a distintas velocidades mediante el uso de señales de control como Ready y Acknowledge.",
    type: "single",
    difficulty: "medium",
    topic: "Buses del Sistema",
  },
  {
    id: 76,
    unit: 2,
    question:
      "De acuerdo a la gestión de memoria en el procesador, ¿cómo actúa el incremento secuencial natural del Contador de Programa (PC) durante la fase de Fetch?",
    options: [
      {
        label: "A",
        text: "Reinicia automáticamente su contenido a cero limpiando las líneas lógicas.",
      },
      {
        label: "B",
        text: "Aumenta sumando la cantidad de bytes fijos de la instrucción actual, apuntando a la venidera directiva.",
      },
      {
        label: "C",
        text: "Salta directamente a una rutina de servicio de bus periférico.",
      },
      {
        label: "D",
        text: "Envía banderas de estado hacia las tablas del buffer de páginas TLB.",
      },
    ],
    correctAnswer: "B",
    justification:
      "En la etapa de Fetch, una vez leida la instrucción actual, el PC adelanta su valor según el tamaño de la instrucción, quedando listo para el siguiente ciclo.",
    type: "single",
    difficulty: "medium",
    topic: "Ciclo de instrucción",
  },
  {
    id: 79,
    unit: 2,
    question:
      "Identifique una limitación física que restringe el diseño de buses de datos paralelos de gran extensión en las placas base clásicas:",
    options: [
      {
        label: "A",
        text: "Degradación y atenuación de las señales eléctricas de alta frecuencia a lo largo de conductores extensos.",
      },
      {
        label: "B",
        text: "Bloqueo rotacional de las jerarquías internas del procesador.",
      },
      {
        label: "C",
        text: "Desajustes de paridad en las celdas de almacenamiento flash.",
      },
      {
        label: "D",
        text: "Fluctuaciones térmicas exclusivas del Translation Lookaside Buffer.",
      },
    ],
    correctAnswer: "A",
    justification:
      "Las líneas eléctricas largas paralelas sufren de ruido e interferencia electromagnética a altas velocidades, obligando a usar enlaces seriales de distancias más cortas y puentes de control.",
    type: "single",
    difficulty: "medium",
    topic: "Buses del Sistema",
  },
  {
    id: 80,
    unit: 2,
    question:
      'De acuerdo a la interacción del procesador con la memoria, ¿qué registro recibe específicamente "El Contenido" binario útil recuperado desde la RAM?',
    options: [
      { label: "A", text: "Memoria caché de datos." },
      { label: "B", text: "Contador de Programa (PC)." },
      {
        label: "C",
        text: "Registro de Datos de Memoria, MDR (Memory Data Register).",
      },
      { label: "D", text: "Controlador de acceso directo DMA." },
    ],
    correctAnswer: "C",
    justification:
      'Mientras el registro MAR guarda la dirección física donde se desea buscar ("el dónde"), el MDR actúa como el contenedor temporal de la información leída o a escribir ("el qué").',
    type: "single",
    difficulty: "medium",
    topic: "Registros y CPU",
  },
  {
    id: 81,
    unit: 2,
    question:
      'Si un bloque de datos "x" es invocado a la caché, ¿qué principio postula estadísticamente que dicha dirección o su contenido cercano volverá a ser accedido en el corto plazo por proximidad de tiempo?',
    options: [
      { label: "A", text: "Localidad Temporal." },
      { label: "B", text: "Localidad Espacial." },
      { label: "C", text: "Historial Magnético." },
      { label: "D", text: "Asignación Virtual." },
    ],
    correctAnswer: "A",
    justification:
      "La localidad temporal describe la alta probabilidad de reutilizar datos referenciados recientemente en un lapso corto de tiempo, algo común en estructuras repetitivas como bucles.",
    type: "single",
    difficulty: "medium",
    topic: "Jerarquía de Memoria",
  },
  {
    id: 82,
    unit: 2,
    question:
      "Mencione el método de diseño donde se desasocian las vías del sistema para evitar que dispositivos lentos perjudiquen el rendimiento de la CPU:",
    options: [
      { label: "A", text: "Segmentación del cauce de procesamiento." },
      {
        label: "B",
        text: "Disociación o aislamiento de canales periféricos mediante el uso de Puentes (Bridges).",
      },
      {
        label: "C",
        text: "Aumento de velocidad de rotación física de discos magnéticos.",
      },
      { label: "D", text: "Arreglos de paridad distribuidos de tercer nivel." },
    ],
    correctAnswer: "B",
    justification:
      "Una regla arquitectónica fundamental es separar los buses de alta velocidad (CPU/Memoria) de los buses de expansión lentos utilizando circuitos puente (Bridges) para mitigar embudos.",
    type: "single",
    difficulty: "medium",
    topic: "Buses del Sistema",
  },
  {
    id: 85,
    unit: 2,
    question:
      "Indique componentes físicos que forman parte primordial de las vías de intercomunicación impresas en una Placa Base (Motherboard):",
    options: [
      {
        label: "A",
        text: "Transistores lógicos que integran los bloques internos de la Caché L3.",
      },
      {
        label: "B",
        text: "Discos de almacenamiento de estado sólido NVMe independientes.",
      },
      {
        label: "C",
        text: "Circuitos integrados de control (Puentes/Chipset) y trazas de cobre que componen los buses.",
      },
      {
        label: "D",
        text: "Monitores de virtualización de sistemas operativos anfitriones.",
      },
    ],
    correctAnswer: "C",
    justification:
      "Físicamente, los buses del sistema se materializan como líneas conductoras de cobre grabadas en la placa madre, interconectadas mediante circuitos integrados de control (Chipset).",
    type: "single",
    difficulty: "medium",
    topic: "Buses del Sistema",
  },
  {
    id: 88,
    unit: 2,
    question:
      "¿Qué características otorgan solidez y alta resistencia mecánica ante impactos físicos a las unidades de Estado Sólido (SSD)?",
    options: [
      {
        label: "A",
        text: "La ausencia total de motores, cabezales flotantes, platos giratorios o componentes mecánicos móviles.",
      },
      {
        label: "B",
        text: "Disipadores térmicos acoplados a las líneas del bus del sistema.",
      },
      {
        label: "C",
        text: "Multiplexación de canales de datos en buffers dinámicos de red.",
      },
      {
        label: "D",
        text: "Algoritmos lógicos de desgaste equilibrado (Wear Leveling).",
      },
    ],
    correctAnswer: "A",
    justification:
      "Al estar basados enteramente en semiconductores lógicos fijos (memorias flash), los SSD carecen de piezas móviles propensas a dañarse por vibraciones o caídas.",
    type: "single",
    difficulty: "medium",
    topic: "Almacenamiento",
  },
  {
    id: 90,
    unit: 2,
    question:
      "Identifique las causas y fundamentos de emplear Discos Magnéticos (HDD) a la par de las tecnologías modernas de estado sólido (SSD):",
    options: [
      {
        label: "A",
        text: "Requerimiento fundamental de capacidades de almacenamiento masivas a muy bajo costo por Gigabyte (para Cold Data o respaldos).",
      },
      {
        label: "B",
        text: "Necesidad de altas velocidades transaccionales para bases de datos activas de producción.",
      },
      {
        label: "C",
        text: "Capacidad nativa de virtualizar entornos de sistemas operativos tipo bare-metal.",
      },
      {
        label: "D",
        text: "Compatibilidad de voltaje a nivel de las trazas de comunicación lógica.",
      },
    ],
    correctAnswer: "A",
    justification:
      "El disco duro mecánico se mantiene vigente en la industria debido a su bajo costo por unidad de almacenamiento, lo que lo vuelve ideal para conservar datos de bajo acceso (Cold Data) y copias de seguridad.",
    type: "single",
    difficulty: "medium",
    topic: "Almacenamiento",
  },
  {
    id: 91,
    unit: 2,
    question: "Propósito principal del bus de datos:",
    options: [
      { label: "A", text: "Llevar comandos de control de lectoescritura." },
      {
        label: "B",
        text: "Transportar la información real y operandos útiles entre componentes.",
      },
      {
        label: "C",
        text: "Retener bits virtuales dentro de las tablas de páginas.",
      },
      {
        label: "D",
        text: "Apagar de forma controlada la CPU ante fallos eléctricos.",
      },
    ],
    correctAnswer: "B",
    justification:
      "Las líneas del bus de datos tienen como función exclusiva la movilización de la carga útil de bits entre los registros, la memoria y periféricos.",
    type: "single",
    difficulty: "medium",
    topic: "Buses del Sistema",
  },
  {
    id: 92,
    unit: 2,
    question: "Categorías de Multiplexado temporal en buses del sistema:",
    options: [
      {
        label: "A",
        text: "Compartir hilos físicos de comunicación transmitiendo direcciones (Address) y datos por turnos.",
      },
      {
        label: "B",
        text: "Aislar la CPU lógicamente del resto de componentes de la tarjeta de red.",
      },
      {
        label: "C",
        text: "Enfriar la tarjeta gráfica reduciendo los flujos de reloj.",
      },
      {
        label: "D",
        text: "Doblar la capacidad física de la memoria RAM estática.",
      },
    ],
    correctAnswer: "A",
    justification:
      "El multiplexado temporal permite reutilizar los mismos pines fisicos de un chip para enviar datos y direcciones de forma alternada, abaratando costos de fabricación.",
    type: "single",
    difficulty: "medium",
    topic: "Buses del Sistema",
  },
  {
    id: 96,
    unit: 2,
    question:
      "Principal Desventaja o compromiso del uso de algoritmos Wear Leveling en dispositivos SSD:",
    options: [
      {
        label: "A",
        text: "Degrada mecánicamente los componentes internos de la placa madre.",
      },
      {
        label: "B",
        text: "Introduce ciclos de escritura adicionales obligatorios por diseño, lo que a largo plazo consume el límite finito de vida útil de las celdas flash si hay un exceso de operaciones temporales.",
      },
      {
        label: "C",
        text: "Provoca el apagado de emergencia del bus síncrono por colisiones PCI masivas.",
      },
      {
        label: "D",
        text: "Disminuye las capacidades de virtualización del sistema operativo invitado.",
      },
    ],
    correctAnswer: "B",
    justification:
      "El traslado interno de bloques que realiza el algoritmo de nivelación de desgaste (Wear Leveling) consume ciclos de escritura de las celdas flash, disminuyendo su expectativa de vida ante cargas intensivas de intercambio de memoria (Swap).",
    type: "single",
    difficulty: "medium",
    topic: "Almacenamiento",
  },
  {
    id: 97,
    unit: 2,
    question:
      "Clasificación tradicional de los Dispositivos periféricos de Entrada/Salida (E/S):",
    options: [
      {
        label: "A",
        text: "Memorias RAM y Unidades Centrales de Procesamiento (CPU).",
      },
      {
        label: "B",
        text: "Bancos de Registros, Unidades Aritmético Lógicas (ALU) y buses de datos.",
      },
      {
        label: "C",
        text: "Periféricos de Entrada, periféricos de Salida y periféricos Mixtos (bidireccionales).",
      },
      {
        label: "D",
        text: "Bloques lógicos nativos y elementos virtualizados de bajo nivel.",
      },
    ],
    correctAnswer: "C",
    justification:
      "Los periféricos se categorizan según el flujo de información en: Entrada (introducción de datos), Salida (proyección/extracción) y Mixtos (comunicación bidireccional como redes o pantallas táctiles).",
    type: "single",
    difficulty: "medium",
    topic: "Entrada/Salida y Periféricos",
  },
  {
    id: 98,
    unit: 2,
    question:
      "Si una arquitectura expande el ancho del Bus de Direcciones nativo de 32 bits a 64 bits, ¿qué impacto directo se produce?",
    options: [
      {
        label: "A",
        text: "El procesador decodifica las instrucciones de la RAM al doble de velocidad en Megahertz.",
      },
      {
        label: "B",
        text: "La capacidad máxima de memoria RAM direccionable nativamente aumenta de forma exponencial, superando la barrera clásica de los 4GB.",
      },
      {
        label: "C",
        text: "El pipeline añade burbujas fijas en espera de transferencias DMA externas.",
      },
      {
        label: "D",
        text: "Los entornos de virtualización hospedados dejan de ser compatibles.",
      },
    ],
    correctAnswer: "B",
    justification:
      "Pasar de un bus de direcciones de 32 bits a uno de 64 bits rompe la limitación matemática previa de 2^32 combinaciones (4 Gigabytes), expandiendo masivamente el mapa de memoria direccionable.",
    type: "single",
    difficulty: "medium",
    topic: "Buses del Sistema",
  },
  {
    id: 99,
    unit: 2,
    question:
      "Beneficios de la Memoria RAM Volátil rápida frente a las tecnologías de almacenamiento persistente tradicionales:",
    options: [
      {
        label: "A",
        text: "Retiene la información almacenada de manera permanente ante la ausencia de fluido eléctrico.",
      },
      {
        label: "B",
        text: "Provee un espacio de trabajo idóneo para la CPU debido a sus bajísimas latencias (medidas en nanosegundos) y elevado ancho de banda, actuando como puente a la caché.",
      },
      {
        label: "C",
        text: "Reduce el calor disipado mitigando los problemas del Muro de Potencia.",
      },
      {
        label: "D",
        text: "Previene el desgaste prematuro de las celdas de almacenamiento flash NAND secundarias.",
      },
    ],
    correctAnswer: "B",
    justification:
      "A pesar de perder los datos al apagarse el sistema (volatilidad), la memoria RAM ofrece velocidades de acceso que evitan la inanición del procesador, comunicándolo ágilmente con los niveles de caché superiores.",
    type: "single",
    difficulty: "medium",
    topic: "Jerarquía de Memoria",
  },
];
