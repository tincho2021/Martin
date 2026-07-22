import { TankData, DispenserHose, AuditLogEntry } from '../types';

export const INITIAL_TANKS: TankData[] = [
  {
    id: 'tank-1',
    name: 'Tanque 01 - Nafta Super',
    fuelType: 'super',
    capacityLiters: 30000,
    currentLiters: 22450,
    waterLevelMm: 4.2,
    temperatureC: 18.5,
    densityKgM3: 738.2,
    status: 'normal',
    lastDeliveryLiters: 15000,
    lastDeliveryTime: 'Ayer, 14:30 hs',
    leakTestStatus: 'passed',
    history: [
      { time: '04:00', liters: 24200, waterMm: 4.0 },
      { time: '08:00', liters: 23800, waterMm: 4.1 },
      { time: '12:00', liters: 23100, waterMm: 4.2 },
      { time: '16:00', liters: 22800, waterMm: 4.2 },
      { time: '20:00', liters: 22450, waterMm: 4.2 },
    ]
  },
  {
    id: 'tank-2',
    name: 'Tanque 02 - Nafta Premium (Infinia)',
    fuelType: 'premium',
    capacityLiters: 25000,
    currentLiters: 18900,
    waterLevelMm: 2.1,
    temperatureC: 19.1,
    densityKgM3: 752.0,
    status: 'normal',
    lastDeliveryLiters: 12000,
    lastDeliveryTime: 'Hace 3 días',
    leakTestStatus: 'passed',
    history: [
      { time: '04:00', liters: 20100, waterMm: 2.0 },
      { time: '08:00', liters: 19800, waterMm: 2.1 },
      { time: '12:00', liters: 19400, waterMm: 2.1 },
      { time: '16:00', liters: 19100, waterMm: 2.1 },
      { time: '20:00', liters: 18900, waterMm: 2.1 },
    ]
  },
  {
    id: 'tank-3',
    name: 'Tanque 03 - Diesel Ultra 500',
    fuelType: 'diesel',
    capacityLiters: 40000,
    currentLiters: 8200,
    waterLevelMm: 12.8,
    temperatureC: 17.8,
    densityKgM3: 835.4,
    status: 'warning',
    lastDeliveryLiters: 20000,
    lastDeliveryTime: 'Hace 5 días',
    leakTestStatus: 'passed',
    history: [
      { time: '04:00', liters: 14200, waterMm: 11.5 },
      { time: '08:00', liters: 12100, waterMm: 12.0 },
      { time: '12:00', liters: 10400, waterMm: 12.4 },
      { time: '16:00', liters: 9100, waterMm: 12.6 },
      { time: '20:00', liters: 8200, waterMm: 12.8 },
    ]
  },
  {
    id: 'tank-4',
    name: 'Tanque 04 - EuroDiesel / Infinia Diesel',
    fuelType: 'euro_diesel',
    capacityLiters: 35000,
    currentLiters: 31200,
    waterLevelMm: 1.5,
    temperatureC: 18.2,
    densityKgM3: 828.1,
    status: 'normal',
    lastDeliveryLiters: 25000,
    lastDeliveryTime: 'Hoy, 09:15 hs',
    leakTestStatus: 'passed',
    history: [
      { time: '04:00', liters: 8200, waterMm: 1.5 },
      { time: '08:00', liters: 6500, waterMm: 1.5 },
      { time: '12:00', liters: 31500, waterMm: 1.5 },
      { time: '16:00', liters: 31350, waterMm: 1.5 },
      { time: '20:00', liters: 31200, waterMm: 1.5 },
    ]
  }
];

export const INITIAL_HOSES: DispenserHose[] = [
  {
    id: 'hose-1',
    dispenserNumber: 1,
    hoseNumber: 1,
    fuelType: 'super',
    pricePerLiter: 1120,
    status: 'dispensing',
    presetLiters: 45,
    presetAmount: 50400,
    currentLiters: 28.4,
    currentAmount: 31808,
    flowRateLmin: 44.2,
    assignedVehicleRfid: 'FLOTA-AGRO-8821',
    assignedDriver: 'Carlos Gómez',
    assignedPlate: 'AF-492-JK',
    odometerKm: 142500,
    totemAuthorized: true
  },
  {
    id: 'hose-2',
    dispenserNumber: 1,
    hoseNumber: 2,
    fuelType: 'premium',
    pricePerLiter: 1380,
    status: 'idle',
    presetLiters: 0,
    presetAmount: 0,
    currentLiters: 0,
    currentAmount: 0,
    flowRateLmin: 0,
    totemAuthorized: true
  },
  {
    id: 'hose-3',
    dispenserNumber: 2,
    hoseNumber: 1,
    fuelType: 'diesel',
    pricePerLiter: 1190,
    status: 'authorizing',
    presetLiters: 200,
    presetAmount: 238000,
    currentLiters: 0,
    currentAmount: 0,
    flowRateLmin: 0,
    assignedVehicleRfid: 'CAMION-LOG-304',
    assignedDriver: 'Mariano Rivas',
    assignedPlate: 'AC-881-LL',
    odometerKm: 310420,
    totemAuthorized: true
  },
  {
    id: 'hose-4',
    dispenserNumber: 2,
    hoseNumber: 2,
    fuelType: 'euro_diesel',
    pricePerLiter: 1420,
    status: 'idle',
    presetLiters: 0,
    presetAmount: 0,
    currentLiters: 0,
    currentAmount: 0,
    flowRateLmin: 0,
    totemAuthorized: true
  }
];

export const INITIAL_AUDIT_LOGS: AuditLogEntry[] = [
  {
    id: 'log-1',
    timestamp: '2026-07-22 09:15:22',
    severity: 'success',
    title: 'Descarga Cisterna Recibida',
    description: 'Tanque 04 (EuroDiesel) registró ingreso automático de 25.000 Litros. Variación de temperatura +0.3°C.',
    source: 'Consola ATG-5000'
  },
  {
    id: 'log-2',
    timestamp: '2026-07-22 09:12:05',
    severity: 'warning',
    title: 'Alerta Nivel Bajo de Combustible',
    description: 'Tanque 03 (Diesel Ultra) cayó por debajo del 22% de su capacidad (8.200 L). Pedido sugerido automático enviado a central.',
    source: 'PetroCloud AI'
  },
  {
    id: 'log-3',
    timestamp: '2026-07-22 08:45:10',
    severity: 'info',
    title: 'Despacho RFID Autorizado',
    description: 'Surtidor 01 Manguera 1 autorizó 45.00 Litros para vehículo FLOTA-AGRO-8821. Validación Identifleet en boca exitosa.',
    source: 'Controlador PetroBox-X'
  },
  {
    id: 'log-4',
    timestamp: '2026-07-22 06:00:00',
    severity: 'info',
    title: 'Prueba de Fugas Infradiaria EPA',
    description: 'Tanques 01, 02, 03 y 04 completaron prueba estática de hermeticidad con resultado Hermético (0.00 L/h tasa de fugas).',
    source: 'Sondas PetroProbe'
  }
];
