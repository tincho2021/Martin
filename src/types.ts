export type FuelType = 'super' | 'premium' | 'diesel' | 'euro_diesel' | 'kerosene';

export interface TankData {
  id: string;
  name: string;
  fuelType: FuelType;
  capacityLiters: number;
  currentLiters: number;
  waterLevelMm: number;
  temperatureC: number;
  densityKgM3: number;
  status: 'normal' | 'warning' | 'critical' | 'delivering';
  lastDeliveryLiters?: number;
  lastDeliveryTime?: string;
  leakTestStatus: 'passed' | 'testing' | 'alarm' | 'not_tested';
  history: { time: string; liters: number; waterMm: number }[];
}

export type DispenserStatus = 'idle' | 'authorizing' | 'dispensing' | 'completed' | 'locked' | 'error';

export interface DispenserHose {
  id: string;
  dispenserNumber: number;
  hoseNumber: number;
  fuelType: FuelType;
  pricePerLiter: number;
  status: DispenserStatus;
  presetLiters: number;
  presetAmount: number;
  currentLiters: number;
  currentAmount: number;
  flowRateLmin: number; // e.g. 42.5 L/min
  assignedVehicleRfid?: string;
  assignedDriver?: string;
  assignedPlate?: string;
  odometerKm?: number;
  totemAuthorized: boolean;
}

export interface HardwareProduct {
  id: string;
  category: 'atg_telemedicion' | 'control_surtidores' | 'rfid_flotas' | 'telemetria_movil' | 'software_cloud';
  name: string;
  tagline: string;
  description: string;
  imageUrl: string;
  features: string[];
  specs: { label: string; value: string }[];
  compatibilities: string[];
  desitecFeatureHighlight: string;
  pumpControlFeatureHighlight: string;
  isFlagship?: boolean;
}

export interface RoiInputs {
  monthlyLitersDispatched: number;
  literPriceArs: number;
  numberOfTanks: number;
  fleetSize: number;
  estimatedDipstickErrorPercent: number; // e.g. 0.8%
  unauthorizedDispenseRiskPercent: number; // e.g. 0.5%
}

export interface StationConfig {
  stationType: 'estacion_servicio' | 'agro_campo' | 'patio_carga_flotas' | 'mineria_cisterna';
  tanksCount: number;
  dispensersCount: number;
  hosesCount: number;
  rfidVehiclesCount: number;
  dispenserBrand: string;
  needsCloudSync: boolean;
  needsSecretariaEnergiaRes1102: boolean;
}

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  severity: 'info' | 'warning' | 'alert' | 'success';
  title: string;
  description: string;
  source: string;
}
