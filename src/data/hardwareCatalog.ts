import { HardwareProduct } from '../types';

export const HARDWARE_PRODUCTS: HardwareProduct[] = [
  {
    id: 'atg-5000-console',
    category: 'atg_telemedicion',
    name: 'Consola PUMP.TEC ATG-5000 Touch',
    tagline: 'Telemedición de Tanques de Ultra Precisión & Detección de Agua',
    description: 'Consola central con pantalla táctil capacitiva HD de 10" con capacidad para monitorear hasta 16 tanques en tiempo real. Integra módem 4G/5G, comunicación RS-485, Ethernet e interfaz web segura para transmisión continua a la nube.',
    imageUrl: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=1000&auto=format&fit=crop',
    features: [
      'Lectura magnetostrictiva continua de nivel, agua y temperatura en 5 puntos',
      'Detección automática de descargas de camión cisterna con reporte de volumen recibido',
      'Prueba de hermeticidad de precisión conforme norma US EPA (0.38 L/h)',
      'Alertas sonoras y por correo/WhatsApp de alto/bajo nivel e infiltración de agua',
      'Reporte automático para la Secretaría de Energía (Res. 1102 / 404)'
    ],
    specs: [
      { label: 'Capacidad de Tanques', value: 'Hasta 16 tanques simultáneos' },
      { label: 'Pantalla', value: '10.1" Color Touch IP65' },
      { label: 'Comunicaciones', value: '4G LTE, Ethernet, RS-485, Wi-Fi, Modbus TCP' },
      { label: 'Precisión de Nivel', value: '± 0.1 mm' },
      { label: 'Resolución de Temperatura', value: '± 0.01 °C' },
      { label: 'Alimentación', value: '100-240 VAC + Batería de Respaldo 24hs' }
    ],
    compatibilities: ['Sondas Magnetostrictivas PUMP.TEC Probe', 'Veeder-Root Probes', 'Sistemas PUMP.Cloud'],
    desitecFeatureHighlight: 'Líder en tecnología magnetostrictiva con compensación térmica de 5 puntos y reconciliación estadística SIR.',
    pumpControlFeatureHighlight: 'Integración nativa directa con controladores de surtidor para bloqueo por falta de stock.',
    isFlagship: true
  },
  {
    id: 'petroprobe-pro',
    category: 'atg_telemedicion',
    name: 'Sonda Magnetostrictiva PUMP.TEC Probe Pro',
    tagline: 'Sensor Intrínsecamente Seguro de Nivel, Agua y Densidad',
    description: 'Sonda de acero inoxidable 316L con certificación Atex / Ex a prueba de explosión. Diseñada para operar ininterrumpidamente sumergida en hidrocarburos (Combustibles líquidos, Biodiesel, Etanol y Urea/ARLA32).',
    imageUrl: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1000&auto=format&fit=crop',
    features: [
      'Flotador doble para separación exacta entre fase de combustible y agua de fondo',
      'Sensores RTD distribuidos para cálculo exacto de volumen corregido a 15°C',
      'Opción con sensor de densidad en tiempo real',
      'Instalación directa en boca de tanque de 2" o 4"'
    ],
    specs: [
      { label: 'Material', value: 'Acero Inoxidable 316L Electropulido' },
      { label: 'Longitudes Disponibles', value: '1.5m a 6.0m en pasos de 10cm' },
      { label: 'Protección', value: 'Ex d IIC T6 / IP68 Intrínsecamente Seguro' },
      { label: 'Interface', value: 'RS-485 Bus / Loop de Corriente' }
    ],
    compatibilities: ['Consolas ATG-5000', 'Gateways Modbus', 'Consolas Multimarca'],
    desitecFeatureHighlight: 'Detección de agua desde 2 mm de fondo para protección de motores inyección Common Rail.',
    pumpControlFeatureHighlight: 'Diseño robusto antidesgaste de larga vida útil.',
    isFlagship: false
  },
  {
    id: 'petrobox-x-controller',
    category: 'control_surtidores',
    name: 'Controlador Universal de Surtidores PUMP.TEC Box-X',
    tagline: 'Módulo de Automatización Multimarca de Alto Rendimiento',
    description: 'La unidad de control de surtidores más versátil del mercado. Capaz de manejar hasta 32 posiciones de carga (64 mangueras) en forma simultánea comunicando nativamente con las principales marcas de surtidores del mundo.',
    imageUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1000&auto=format&fit=crop',
    features: [
      'Soporte directo para Gilbarco, Wayne Dresser, Tokheim, Bennett, Tatsuno, Cetil, Salzkotten y Laupon',
      'Autorización electrónica instantánea por volumen, importe o llenado de tanque',
      'Integración directa con facturación POS y tótems de precios',
      'Operación Autónoma (Offline) con memoria para 50.000 despachos sin internet'
    ],
    specs: [
      { label: 'Posiciones de Carga', value: 'Hasta 32 posiciones simultáneas' },
      { label: 'Protocolos de Surtidor', value: 'Current Loop 20mA, RS-485, RS-232, IFSF' },
      { label: 'Puertos de Expansión', value: '4x RS-485, 2x CAN Bus, 2x LAN Ethernet' },
      { label: 'Gabinete', value: 'RACK 19" o Montaje en Pared Metálico IP65' }
    ],
    compatibilities: ['Gilbarco', 'Wayne', 'Tokheim', 'Bennett', 'Tatsuno', 'Sistemas ERP / POS'],
    desitecFeatureHighlight: 'Cierre automático de manguera si la consola ATG detecta agua en el tanque correspondiente.',
    pumpControlFeatureHighlight: 'Controlador multimarca líder con protocolo universal de comunicación de surtidores.',
    isFlagship: true
  },
  {
    id: 'identifleet-rfid-ring',
    category: 'rfid_flotas',
    name: 'Identifleet RFID PUMP.TEC - Anillo Automático de Pico',
    tagline: 'Identificación Vehicular Automatizada Anti-Fraude',
    description: 'Sistema de lectura por radiofrecuencia montado en el pico de la manguera y en la boca de tanque del vehículo. Garantiza que el combustible solo fluya cuando la manguera está insertada dentro del vehículo autorizado.',
    imageUrl: 'https://images.unsplash.com/photo-1527018601619-a508a2be00cd?q=80&w=1000&auto=format&fit=crop',
    features: [
      'Corte de flujo instantáneo si se retira el pico de la boca del vehículo',
      'Captura automática de ID del vehículo, Chofer, Horómetro y Cuentakilómetros (VBU/OBD)',
      'Prevención total de carga en bidones o tanques secundarios no autorizados',
      'Chip RFID inalterable con encriptación militar'
    ],
    specs: [
      { label: 'Frecuencia', value: '13.56 MHz / UHF Long Range' },
      { label: 'Resistencia Térmica', value: '-30°C a +85°C' },
      { label: 'Batería de Transmisor Pico', value: 'Hasta 3 años (reemplazable)' },
      { label: 'Alcance de Lectura', value: 'Proximidad en pico / Hasta 1.5m en antena' }
    ],
    compatibilities: ['Controlador PUMP.TEC Box-X', 'Terminales de Flota', 'Surtidores de Alto Caudal'],
    desitecFeatureHighlight: 'Validación en tiempo real contra inventario disponible en tanques antes de iniciar despacho.',
    pumpControlFeatureHighlight: 'Inspirado en la tecnología insigne de identificación automática de flotas de uso pesado.',
    isFlagship: true
  },
  {
    id: 'smarthead-electronic-computer',
    category: 'control_surtidores',
    name: 'Cabezal Electrónico SmartHead PUMP.TEC Pro',
    tagline: 'Modernización para Surtidores Mecánicos o Industriales',
    description: 'Transforma cualquier surtidor mecánico antiguo o contador de volumen industrial en una unidad inteligente conectada con pantalla LED de alta visibilidad, emisor de pulsos de precisión y conexión a PUMP.Cloud.',
    imageUrl: 'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?q=80&w=1000&auto=format&fit=crop',
    features: [
      'Pantalla LED de alto brillo legible bajo luz solar directa',
      'Totalizadores mecánicos y digitales inalterables',
      'Generador de pulsos cuadrantes electromagnéticos de alta frecuencia',
      'Teclado metálico para ingreso de PRESET o clave de chofer'
    ],
    specs: [
      { label: 'Pantalla', value: 'LCD Retroiluminado + LED de Importe/Litros' },
      { label: 'Entradas de Pulsos', value: 'Doble canal en cuadratura de 1000 P/L' },
      { label: 'Control de Válvulas', value: 'Salida de Relé doble etapa (Alto/Bajo Caudal)' }
    ],
    compatibilities: ['Surtidores Mecánicos', 'Caudalímetros de Paletas/Masa', 'Patios de Carga'],
    desitecFeatureHighlight: 'Registros de calibración protegidos por contraseña e historial inalterable.',
    pumpControlFeatureHighlight: 'El estándar de la industria para reacondicionar y digitalizar surtidores existentes.',
    isFlagship: false
  },
  {
    id: 'mobile-bowser-telemetry',
    category: 'telemetria_movil',
    name: 'Kit Cisterna Móvil PUMP.TEC & Camión Bowser 4G',
    tagline: 'Telemetría de Combustible en Movimiento para Agro y Minería',
    description: 'Solución integral para camiones cisterna y vagones móviles de despacho. Registra cada litro despachado en campo junto con posición GPS exactas, geocercas de descarga y validación por huella/RFID.',
    imageUrl: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?q=80&w=1000&auto=format&fit=crop',
    features: [
      'Corte de bomba automático al salir de geocerca permitida',
      'Caudalímetro impulsado con registro de temperatura y compensación',
      'Transmisión satelital u 4G con búfer de memoria para zonas sin señal',
      'Sensor de inclinación y apertura de escotillas superior anti-robo'
    ],
    specs: [
      { label: 'GPS / GNSS', value: 'Precisión Sub-métrica + Antena Satelital' },
      { label: 'Protección', value: 'Gabinete Anti-vibración NEMA 4X / IP67' },
      { label: 'Alimentación', value: '12V / 24V Vehicular con Batería de Respaldo' }
    ],
    compatibilities: ['Maquinaria Agrícola', 'Cisternas YPF/Shell Agro', 'Camiones de Minería'],
    desitecFeatureHighlight: 'Medición precisa del remanente dentro del tanque de la cisterna mediante sonda flexible.',
    pumpControlFeatureHighlight: 'Automatización completa de picos móviles y despacho de combustible en ruta.',
    isFlagship: false
  },
  {
    id: 'petrocloud-platform',
    category: 'software_cloud',
    name: 'Plataforma Cloud PUMP.TEC Enterprise',
    tagline: 'Centro de Control y Auditoría de Combustible 24/7',
    description: 'Plataforma Web y Mobile en la nube que consolida en tiempo real los datos de todas sus estaciones, depósitos de combustibles y flotas en una sola pantalla.',
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop',
    features: [
      'Dashboard multipunto interactivo con mapa de ubicaciones en vivo',
      'Módulo de mermas y balance de masa automático (Entradas - Salidas = Stock Teórico vs Stock Real)',
      'Alertas críticas instantáneas a Telegram/WhatsApp de fugas, sobrellenado o manguera abierta',
      'API REST Abierta para integración directa con SAP, Oracle, Tango, Bejerman y Facturación POS'
    ],
    specs: [
      { label: 'Arquitectura', value: 'SaaS Cloud AWS / Google Cloud redundante' },
      { label: 'Seguridad', value: 'Encriptación SSL/TLS, Autenticación MFA, Roles' },
      { label: 'Reportes', value: 'Exportación a Excel, PDF, CSV, XML Secretaría de Energía' }
    ],
    compatibilities: ['Consolas ATG-5000', 'PUMP.TEC Box-X', 'Móviles 4G', 'ERPs de mercado'],
    desitecFeatureHighlight: 'Reconciliación Estadística de Inventario (SIR) con gráficos de diferencia diaria/acumulada.',
    pumpControlFeatureHighlight: 'Gestión centralizada de precios, límites de flotas y listas negras de vehículos.',
    isFlagship: true
  }
];

export const COMPARISON_POINTS = [
  {
    feature: 'Telemedición de Tanques (ATG)',
    desitec: 'Sondas Magnetostrictivas de alta precisión',
    pumpControl: 'Módulos de nivel de tanque',
    petroControl: 'Sondas Magnetostrictivas de 5 puntos + Compensación térmica en tiempo real',
    winner: true
  },
  {
    feature: 'Controlador de Surtidores',
    desitec: 'Módulos de enlace a consola',
    pumpControl: 'Líder en controladores de cabezal universal',
    petroControl: 'PUMP.TEC Box-X Universal (32 posiciones, 64 mangueras, multimarca nativo)',
    winner: true
  },
  {
    feature: 'Identificación de Flotas RFID',
    desitec: 'Lector de tarjetas opcional',
    pumpControl: 'Sistema Identifleet en pico de surtidor',
    petroControl: 'Identifleet RFID PUMP.TEC de pico + Anillo de boca + Transmisión de Cuentakilómetros/Horómetro',
    winner: true
  },
  {
    feature: 'Telemetría Móvil & Cisternas Agro/Minería',
    desitec: 'Sistemas fijos de estación',
    pumpControl: 'Equipos para móviles',
    petroControl: 'Kit Cisterna Móvil PUMP.TEC 4G + GPS Geocercado + Medición de Masa/Caudal',
    winner: true
  },
  {
    feature: 'Auditoría de Mermas e Inteligencia de Datos',
    desitec: 'Reportes de reconciliación SIR',
    pumpControl: 'Módulo de despacho de flotas',
    petroControl: 'PumpBot IA Copiloto Inteligente + SIR Automatizado Res. 1102 / 404',
    winner: true
  },
  {
    feature: 'Plataforma Cloud & API',
    desitec: 'Plataforma web de tanques',
    pumpControl: 'Software de despacho',
    petroControl: 'Plataforma Única PUMP.Cloud con API REST Abierta (SAP, Tango, Bejerman, POS)',
    winner: true
  }
];
