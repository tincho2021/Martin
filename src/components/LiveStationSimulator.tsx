import React, { useState, useEffect } from 'react';
import { TankData, DispenserHose, AuditLogEntry, FuelType } from '../types';
import {
  INITIAL_TANKS,
  INITIAL_HOSES,
  INITIAL_AUDIT_LOGS
} from '../data/initialStationData';
import {
  Droplets,
  Gauge,
  Radio,
  Truck,
  AlertTriangle,
  Play,
  Pause,
  RefreshCw,
  PlusCircle,
  ShieldCheck,
  Zap,
  Activity,
  Lock,
  Unlock,
  QrCode,
  Terminal,
  Layers,
  Thermometer
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { Floating3DCube, Floating3DOctahedron } from './Geometric3DAccents';

export const LiveStationSimulator: React.FC = () => {
  const [activeSubTab, setActiveSubTab] = useState<'tanks' | 'hoses' | 'mobile' | 'logs'>('tanks');
  const [tanks, setTanks] = useState<TankData[]>(INITIAL_TANKS);
  const [hoses, setHoses] = useState<DispenserHose[]>(INITIAL_HOSES);
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>(INITIAL_AUDIT_LOGS);

  // Dispenser simulation state
  const [selectedHoseId, setSelectedHoseId] = useState<string>('hose-1');
  const [presetLitersInput, setPresetLitersInput] = useState<number>(50);
  const [rfidVehicleInput, setRfidVehicleInput] = useState<string>('AGRO-FLOTA-9942');
  const [driverNameInput, setDriverNameInput] = useState<string>('Esteban Martínez');
  const [isDispensingActive, setIsDispensingActive] = useState<boolean>(false);

  // Tank simulation states
  const [selectedTankId, setSelectedTankId] = useState<string>('tank-1');

  // Simulation timer effect for live flow rate
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isDispensingActive) {
      interval = setInterval(() => {
        setHoses(prevHoses =>
          prevHoses.map(h => {
            if (h.id === selectedHoseId) {
              const addLiters = 0.8;
              const newLiters = Math.min(h.currentLiters + addLiters, h.presetLiters || 999);
              const newAmount = Math.round(newLiters * h.pricePerLiter);

              if (newLiters >= h.presetLiters && h.presetLiters > 0) {
                setIsDispensingActive(false);
                addAuditLog('info', 'Despacho Finalizado', `Surtidor ${h.dispenserNumber} Manguera ${h.hoseNumber} completó ${newLiters.toFixed(2)} L. Total: $${newAmount.toLocaleString('es-AR')}`);
                return { ...h, currentLiters: newLiters, currentAmount: newAmount, status: 'completed', flowRateLmin: 0 };
              }

              return {
                ...h,
                currentLiters: newLiters,
                currentAmount: newAmount,
                flowRateLmin: 42.5 + (Math.random() * 4 - 2)
              };
            }
            return h;
          })
        );

        // Also deduct liters from corresponding tank
        const currentHose = hoses.find(h => h.id === selectedHoseId);
        if (currentHose) {
          setTanks(prevTanks =>
            prevTanks.map(t => {
              if (t.fuelType === currentHose.fuelType) {
                return {
                  ...t,
                  currentLiters: Math.max(0, t.currentLiters - 0.8)
                };
              }
              return t;
            })
          );
        }
      }, 500);
    }
    return () => clearInterval(interval);
  }, [isDispensingActive, selectedHoseId, hoses]);

  const addAuditLog = (severity: 'info' | 'warning' | 'alert' | 'success', title: string, description: string) => {
    const newEntry: AuditLogEntry = {
      id: `log-${Date.now()}`,
      timestamp: new Date().toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      severity,
      title,
      description,
      source: 'PUMP.TEC Live Engine'
    };
    setAuditLogs(prev => [newEntry, ...prev.slice(0, 19)]);
  };

  const handleSimulateDelivery = (tankId: string) => {
    setTanks(prev =>
      prev.map(t => {
        if (t.id === tankId) {
          const added = 10000;
          const newCurrent = Math.min(t.capacityLiters, t.currentLiters + added);
          addAuditLog('success', 'Descarga de Cisterna Registrada', `Sonda PUMP.TEC Probe registró ingreso de +${added} L en ${t.name}. Stock final: ${newCurrent.toLocaleString('es-AR')} L.`);
          return {
            ...t,
            currentLiters: newCurrent,
            status: 'normal',
            lastDeliveryLiters: added,
            lastDeliveryTime: 'Hace un instante'
          };
        }
        return t;
      })
    );
  };

  const handleSimulateWaterIngress = (tankId: string) => {
    setTanks(prev =>
      prev.map(t => {
        if (t.id === tankId) {
          const newWater = t.waterLevelMm + 18;
          addAuditLog('alert', '⚠️ ALERTA: Infiltración de Agua Detectada', `Sonda Magnetostrictiva detectó agua acumulada (${newWater} mm) en ${t.name}. Válvula de surtidor bloqueada preventivamente.`);
          return {
            ...t,
            waterLevelMm: newWater,
            status: 'critical'
          };
        }
        return t;
      })
    );
  };

  const handleRunLeakTest = (tankId: string) => {
    addAuditLog('info', 'Iniciando Prueba de Hermeticidad (EPA)', `Consola ATG-5000 ejecutando test de hermeticidad de precisión en ${tankId}...`);
    setTimeout(() => {
      addAuditLog('success', 'Prueba de Hermeticidad Completada', `Tanque ${tankId}: 0.00 L/h tasa de fugas. Certificado de hermeticidad generado.`);
    }, 1500);
  };

  const handleStartDispense = () => {
    setHoses(prev =>
      prev.map(h => {
        if (h.id === selectedHoseId) {
          return {
            ...h,
            status: 'dispensing',
            presetLiters: presetLitersInput,
            presetAmount: presetLitersInput * h.pricePerLiter,
            currentLiters: 0,
            currentAmount: 0,
            assignedVehicleRfid: rfidVehicleInput,
            assignedDriver: driverNameInput,
            totemAuthorized: true
          };
        }
        return h;
      })
    );
    setIsDispensingActive(true);
    addAuditLog('info', 'Despacho Autorizado por RFID', `Pico Identifleet leyó tag ${rfidVehicleInput} (${driverNameInput}). Preset: ${presetLitersInput} L.`);
  };

  const handleToggleEmergencyLock = (hoseId: string) => {
    setHoses(prev =>
      prev.map(h => {
        if (h.id === hoseId) {
          const isLocked = h.status === 'locked';
          const newStatus = isLocked ? 'idle' : 'locked';
          addAuditLog(isLocked ? 'info' : 'alert', isLocked ? 'Manguera Desbloqueada' : 'Manguera Bloqueada por Seguridad', `Manguera ${h.dispenserNumber}-${h.hoseNumber} cambió a estado ${newStatus.toUpperCase()}`);
          if (!isLocked && h.id === selectedHoseId) {
            setIsDispensingActive(false);
          }
          return { ...h, status: newStatus };
        }
        return h;
      })
    );
  };

  const getFuelBadgeColor = (type: FuelType) => {
    switch (type) {
      case 'super': return 'bg-amber-500/20 text-amber-300 border-amber-500/40';
      case 'premium': return 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40';
      case 'diesel': return 'bg-yellow-500/20 text-yellow-300 border-yellow-500/40';
      case 'euro_diesel': return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40';
      default: return 'bg-slate-500/20 text-slate-300 border-slate-500/40';
    }
  };

  const selectedTank = tanks.find(t => t.id === selectedTankId) || tanks[0];
  const selectedHose = hoses.find(h => h.id === selectedHoseId) || hoses[0];

  return (
    <div id="simulator" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">

      {/* Simulator Header & Tabs */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/15 pb-5">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-emerald-400 animate-ping"></span>
            <h2 className="text-2xl font-black text-white tracking-tight">
              Estación de Servicio Simulada en Tiempo Real
            </h2>
          </div>
          <p className="text-slate-200 font-semibold text-sm mt-1">
            Pruebe el funcionamiento combinado de Telemedición de Tanques (ATG) y Control de Surtidores (Pump Control)
          </p>
        </div>

        {/* Subtab Navigation */}
        <div className="flex aero-glass p-1.5 rounded-xl border border-white/20 text-xs font-bold text-slate-200 shadow-sm backdrop-blur-md">
          <button
            onClick={() => setActiveSubTab('tanks')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg transition-all cursor-pointer ${
              activeSubTab === 'tanks'
                ? 'bg-emerald-500 text-slate-950 font-black shadow-md'
                : 'hover:text-white hover:bg-slate-800/80'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>Tanques (ATG)</span>
          </button>

          <button
            onClick={() => setActiveSubTab('hoses')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg transition-all cursor-pointer ${
              activeSubTab === 'hoses'
                ? 'bg-cyan-500 text-slate-950 font-black shadow-md'
                : 'hover:text-white hover:bg-slate-800/80'
            }`}
          >
            <Gauge className="w-4 h-4" />
            <span>Surtidores & Flotas</span>
          </button>

          <button
            onClick={() => setActiveSubTab('mobile')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg transition-all cursor-pointer ${
              activeSubTab === 'mobile'
                ? 'bg-amber-400 text-slate-950 font-black shadow-md'
                : 'hover:text-white hover:bg-slate-800/80'
            }`}
          >
            <Truck className="w-4 h-4" />
            <span>Cisternas Móviles</span>
          </button>

          <button
            onClick={() => setActiveSubTab('logs')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg transition-all cursor-pointer ${
              activeSubTab === 'logs'
                ? 'bg-purple-600 text-white font-black shadow-md'
                : 'hover:text-white hover:bg-slate-800/80'
            }`}
          >
            <Terminal className="w-4 h-4" />
            <span>Auditoría ({auditLogs.length})</span>
          </button>
        </div>
      </div>

      {/* SUBTAB 1: TANKS (ATG - DESITEC FOCUS) */}
      {activeSubTab === 'tanks' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

          {/* Left Column: Tank Selector Grid */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="text-xs font-black text-white uppercase tracking-widest flex items-center justify-between">
              <span>Monitoreo de Tanques Subterráneos</span>
              <span className="text-emerald-300 font-mono">Consola ATG-5000</span>
            </h3>

            <div className="space-y-3">
              {tanks.map((tank) => {
                const fillPercent = Math.round((tank.currentLiters / tank.capacityLiters) * 100);
                const isSelected = tank.id === selectedTankId;

                return (
                  <div
                    key={tank.id}
                    onClick={() => setSelectedTankId(tank.id)}
                    className={`p-4 rounded-2xl transition-all cursor-pointer backdrop-blur-md ${
                      isSelected
                        ? 'aero-glass-emerald ring-2 ring-emerald-400/50 shadow-lg'
                        : 'aero-glass border-white/15 hover:border-white/30 hover:bg-slate-900/40'
                    }`}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded border uppercase tracking-wider ${getFuelBadgeColor(tank.fuelType)}`}>
                            {tank.fuelType.replace('_', ' ')}
                          </span>
                          {tank.status === 'critical' && (
                            <span className="bg-red-500/20 text-red-400 text-[10px] font-bold px-1.5 py-0.5 rounded border border-red-500/40 flex items-center gap-1">
                              <AlertTriangle className="w-3 h-3" /> AGUA ALTA
                            </span>
                          )}
                          {tank.status === 'warning' && (
                            <span className="bg-amber-500/20 text-amber-300 text-[10px] font-bold px-1.5 py-0.5 rounded border border-amber-500/40">
                              STOCK BAJO
                            </span>
                          )}
                        </div>
                        <h4 className="text-sm font-bold text-white mt-1">{tank.name}</h4>
                      </div>
                      <span className="text-base font-black text-white font-mono">{fillPercent}%</span>
                    </div>

                    {/* Tank Level Graphic Bar */}
                    <div className="w-full h-3 bg-slate-950 rounded-full overflow-hidden p-0.5 border border-slate-800 relative">
                      <div
                        className={`h-full rounded-full transition-all duration-700 ${
                          fillPercent < 25 ? 'bg-amber-500' : 'bg-gradient-to-r from-teal-500 to-emerald-400'
                        }`}
                        style={{ width: `${fillPercent}%` }}
                      ></div>
                    </div>

                    <div className="flex justify-between items-center text-xs text-slate-400 mt-2.5 font-mono">
                      <span>{tank.currentLiters.toLocaleString('es-AR')} L / {tank.capacityLiters.toLocaleString('es-AR')} L</span>
                      <span className={tank.waterLevelMm > 10 ? 'text-red-400 font-bold' : 'text-slate-400'}>
                        Agua: {tank.waterLevelMm} mm
                      </span>
                      <span>{tank.temperatureC} °C</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Detailed ATG Probe Inspector & Telemetry Controls with 3D Bevel & Chamfered Corners */}
          <div className="lg:col-span-7 relative aero-glass-card rounded-2xl border border-white/20 p-6 space-y-6 shadow-2xl backdrop-blur-xl aero-3d-bevel">

            {/* 3D Chamfer Corner Brackets */}
            <div className="absolute top-0 left-0 w-3.5 h-3.5 border-t-2 border-l-2 border-cyan-400 z-20 pointer-events-none"></div>
            <div className="absolute top-0 right-0 w-3.5 h-3.5 border-t-2 border-r-2 border-emerald-400 z-20 pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-3.5 h-3.5 border-b-2 border-l-2 border-purple-400 z-20 pointer-events-none"></div>
            <div className="absolute bottom-0 right-0 w-3.5 h-3.5 border-b-2 border-r-2 border-cyan-400 z-20 pointer-events-none"></div>

            {/* Floating 3D Cube Graphic Accent */}
            <div className="absolute top-3 right-3 pointer-events-none opacity-60 hidden sm:block">
              <Floating3DCube size={36} color="#38bdf8" />
            </div>

            {/* Header of Selected Tank */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/15">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-xl font-bold text-white">{selectedTank.name}</h3>
                  <span className={`text-xs px-2.5 py-0.5 rounded-full border uppercase font-mono font-semibold ${getFuelBadgeColor(selectedTank.fuelType)}`}>
                    {selectedTank.fuelType}
                  </span>
                </div>
                <p className="text-xs text-slate-300 mt-1">
                  Sonda Magnetostrictiva PetroProbe RS-485 • ID: {selectedTank.id.toUpperCase()}
                </p>
              </div>

              {/* Action Buttons for Tank Simulation */}
              <div className="flex items-center gap-2 flex-wrap">
                <button
                  onClick={() => handleSimulateDelivery(selectedTank.id)}
                  className="flex items-center gap-1.5 aero-gloss-btn text-slate-950 font-black px-3.5 py-1.5 rounded-xl text-xs transition-all shadow-md cursor-pointer"
                >
                  <PlusCircle className="w-3.5 h-3.5 text-slate-950" />
                  Descarga +10.000 L
                </button>

                <button
                  onClick={() => handleSimulateWaterIngress(selectedTank.id)}
                  className="flex items-center gap-1.5 bg-red-500/20 hover:bg-red-500/30 text-red-200 border border-red-400/40 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer backdrop-blur-md"
                >
                  <Droplets className="w-3.5 h-3.5 text-red-300" />
                  Simular Agua (+18mm)
                </button>

                <button
                  onClick={() => handleRunLeakTest(selectedTank.id)}
                  className="flex items-center gap-1.5 aero-gloss-btn-cyan text-slate-950 font-black px-3.5 py-1.5 rounded-xl text-xs transition-all shadow-md cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5 text-slate-950" />
                  Test Fugas EPA
                </button>
              </div>
            </div>

            {/* Visual Tank Gauge Container */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-slate-950/80 p-4 rounded-xl border border-white/15 text-center backdrop-blur-md shadow-inner">
                <p className="text-xs text-slate-300 font-medium">Volumen Corregido (15°C)</p>
                <p className="text-2xl font-black text-emerald-400 font-mono mt-1 drop-shadow-[0_2px_8px_rgba(52,211,153,0.4)]">
                  {selectedTank.currentLiters.toLocaleString('es-AR')} L
                </p>
                <p className="text-[10px] text-slate-300 mt-1">
                  Vacío / Ullage: {(selectedTank.capacityLiters - selectedTank.currentLiters).toLocaleString('es-AR')} L
                </p>
              </div>

              <div className="bg-slate-950/80 p-4 rounded-xl border border-white/15 text-center backdrop-blur-md shadow-inner">
                <p className="text-xs text-slate-300 font-medium flex items-center justify-center gap-1">
                  <Droplets className="w-3.5 h-3.5 text-blue-300" />
                  Agua de Fondo
                </p>
                <p className={`text-2xl font-black font-mono mt-1 ${selectedTank.waterLevelMm > 10 ? 'text-red-400' : 'text-slate-100'}`}>
                  {selectedTank.waterLevelMm} mm
                </p>
                <p className="text-[10px] text-slate-300 mt-1">
                  Límite Alerta: 12.0 mm
                </p>
              </div>

              <div className="bg-slate-950/80 p-4 rounded-xl border border-white/15 text-center backdrop-blur-md shadow-inner">
                <p className="text-xs text-slate-300 font-medium flex items-center justify-center gap-1">
                  <Thermometer className="w-3.5 h-3.5 text-amber-300" />
                  Temperatura Promedio
                </p>
                <p className="text-2xl font-black text-amber-300 font-mono mt-1">
                  {selectedTank.temperatureC} °C
                </p>
                <p className="text-[10px] text-slate-300 mt-1">
                  Densidad: {selectedTank.densityKgM3} kg/m³
                </p>
              </div>
            </div>

            {/* Recharts Tank Level Historical Trend */}
            <div className="bg-slate-950/80 p-4 rounded-xl border border-white/15 space-y-2 backdrop-blur-md shadow-inner">
              <div className="flex justify-between items-center text-xs">
                <span className="font-semibold text-slate-200">
                  Evolución de Stock & Venta (Últimas 24 Horas)
                </span>
                <span className="text-emerald-300 font-mono text-[10px] bg-emerald-500/20 px-2 py-0.5 rounded border border-emerald-400/30 font-bold">Frecuencia: Cada 1 min</span>
              </div>
              <div className="h-44 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={selectedTank.history}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                    <XAxis dataKey="time" stroke="#94a3b8" fontSize={11} />
                    <YAxis stroke="#94a3b8" fontSize={11} />
                    <Tooltip
                      contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.9)', borderColor: 'rgba(255, 255, 255, 0.3)', color: '#fff', borderRadius: '0.75rem', backdropFilter: 'blur(10px)' }}
                    />
                    <Line type="monotone" dataKey="liters" stroke="#34d399" strokeWidth={3} dot={{ r: 4 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Secretaría de Energía Compliance Badge */}
            <div className="bg-slate-950/80 p-3.5 rounded-xl border border-slate-800 flex items-center justify-between text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-400" />
                <div>
                  <p className="font-bold text-white">Cumplimiento Resolución 1102 / 404</p>
                  <p className="text-[10px] text-slate-400">Reconciliación Estadística de Inventario (SIR) al día</p>
                </div>
              </div>
              <span className="bg-emerald-500/20 text-emerald-400 text-[10px] font-mono font-bold px-2.5 py-1 rounded border border-emerald-500/30">
                APROBADO
              </span>
            </div>

          </div>

        </div>
      )}

      {/* SUBTAB 2: DISPENSERS & FLEET CONTROL (PUMP CONTROL FOCUS) */}
      {activeSubTab === 'hoses' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

          {/* Left Column: Hose Controller Panel */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center justify-between">
              <span>Controlador PUMP.TEC Box-X (Surtidores)</span>
              <span className="text-cyan-400 font-mono">32 Posiciones</span>
            </h3>

            <div className="space-y-3">
              {hoses.map((hose) => {
                const isSelected = hose.id === selectedHoseId;
                return (
                  <div
                    key={hose.id}
                    onClick={() => setSelectedHoseId(hose.id)}
                    className={`p-4 rounded-xl border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-slate-900 border-cyan-500/60 ring-2 ring-cyan-500/20 shadow-lg'
                        : 'bg-slate-950/80 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="bg-cyan-950 text-cyan-300 text-[10px] font-mono font-bold px-2 py-0.5 rounded border border-cyan-800">
                            SURTIDOR 0{hose.dispenserNumber} - MANGUERA {hose.hoseNumber}
                          </span>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded border uppercase tracking-wider ${getFuelBadgeColor(hose.fuelType)}`}>
                            {hose.fuelType}
                          </span>
                        </div>
                        <p className="text-sm font-bold text-white mt-1">
                          Precio: ${hose.pricePerLiter.toLocaleString('es-AR')} / L
                        </p>
                      </div>

                      {/* Status Tag */}
                      <div>
                        {hose.status === 'dispensing' && (
                          <span className="bg-emerald-500/20 text-emerald-400 text-xs font-bold px-2.5 py-1 rounded-full border border-emerald-500/40 flex items-center gap-1 animate-pulse">
                            <Activity className="w-3.5 h-3.5" /> DESPACHANDO
                          </span>
                        )}
                        {hose.status === 'idle' && (
                          <span className="bg-slate-800 text-slate-400 text-xs font-medium px-2.5 py-1 rounded-full border border-slate-700">
                            DISPONIBLE
                          </span>
                        )}
                        {hose.status === 'locked' && (
                          <span className="bg-red-500/20 text-red-400 text-xs font-bold px-2.5 py-1 rounded-full border border-red-500/40 flex items-center gap-1">
                            <Lock className="w-3.5 h-3.5" /> BLOQUEADO
                          </span>
                        )}
                        {hose.status === 'completed' && (
                          <span className="bg-cyan-500/20 text-cyan-300 text-xs font-bold px-2.5 py-1 rounded-full border border-cyan-500/40">
                            LISTO
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800 flex justify-between items-center text-xs font-mono">
                      <span className="text-slate-400">Volumen Actual:</span>
                      <span className="text-cyan-400 font-bold text-sm">
                        {hose.currentLiters.toFixed(2)} L
                      </span>
                      <span className="text-emerald-400 font-bold text-sm">
                        ${hose.currentAmount.toLocaleString('es-AR')}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Interactive Dispense & RFID Identifleet Terminal */}
          <div className="lg:col-span-7 aero-glass-card rounded-2xl border border-white/20 p-6 space-y-6 shadow-2xl backdrop-blur-xl">

            {/* Terminal Top Bar */}
            <div className="flex items-center justify-between pb-4 border-b border-white/15">
              <div>
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <Terminal className="w-5 h-5 text-cyan-300" />
                  Terminal de Despacho PUMP.TEC Box & Identifleet RFID
                </h3>
                <p className="text-xs text-slate-300 mt-1">
                  Surtidor 0{selectedHose.dispenserNumber} - Manguera {selectedHose.hoseNumber} ({selectedHose.fuelType.toUpperCase()})
                </p>
              </div>

              <button
                onClick={() => handleToggleEmergencyLock(selectedHose.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer backdrop-blur-md ${
                  selectedHose.status === 'locked'
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/40 hover:bg-emerald-500/30'
                    : 'bg-red-500/20 text-red-200 border border-red-400/40 hover:bg-red-500/30'
                }`}
              >
                {selectedHose.status === 'locked' ? (
                  <>
                    <Unlock className="w-4 h-4" /> Desbloquear Manguera
                  </>
                ) : (
                  <>
                    <Lock className="w-4 h-4" /> Bloqueo de Emergencia
                  </>
                )}
              </button>
            </div>

            {/* Digital Dispenser Meter Display */}
            <div className="bg-slate-950/80 rounded-2xl p-6 border-2 border-white/20 shadow-2xl relative overflow-hidden backdrop-blur-md">
              <div className="absolute top-3 right-4 flex items-center gap-2 text-[10px] font-mono text-cyan-300">
                <span className="w-2 h-2 rounded-full bg-cyan-300 animate-ping"></span>
                TOTEM PROTOCOL OK
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-center">
                {/* Liters Display */}
                <div className="bg-slate-900/80 p-4 rounded-xl border border-white/15 backdrop-blur-md">
                  <p className="text-xs text-slate-300 font-semibold uppercase tracking-wider">Litros Cargados</p>
                  <p className="text-4xl font-black text-cyan-300 font-mono tracking-wider mt-1 drop-shadow-[0_2px_10px_rgba(56,189,248,0.4)]">
                    {selectedHose.currentLiters.toFixed(2)}
                  </p>
                  <p className="text-[10px] text-slate-400 mt-1">Preset: {selectedHose.presetLiters} L</p>
                </div>

                {/* Amount Display */}
                <div className="bg-slate-900/80 p-4 rounded-xl border border-white/15 backdrop-blur-md">
                  <p className="text-xs text-slate-300 font-semibold uppercase tracking-wider">Importe Total ($ ARS)</p>
                  <p className="text-4xl font-black text-emerald-300 font-mono tracking-wider mt-1 drop-shadow-[0_2px_10px_rgba(52,211,153,0.4)]">
                    $ {selectedHose.currentAmount.toLocaleString('es-AR')}
                  </p>
                  <p className="text-[10px] text-slate-400 mt-1">
                    Flow: {selectedHose.flowRateLmin.toFixed(1)} L/min
                  </p>
                </div>
              </div>

              {/* RFID Tag Reader Info Bar */}
              <div className="mt-4 pt-4 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between text-xs text-slate-200 gap-2">
                <div className="flex items-center gap-2">
                  <QrCode className="w-4 h-4 text-emerald-300" />
                  <span>
                    RFID Anillo Pico: <strong className="text-white font-mono">{selectedHose.assignedVehicleRfid || 'Esperando Tag...'}</strong>
                  </span>
                </div>
                <div>
                  Chofer: <strong className="text-white">{selectedHose.assignedDriver || 'N/A'}</strong>
                </div>
              </div>
            </div>

            {/* Interactive Dispense Launcher Inputs */}
            <div className="bg-slate-950/70 p-4 rounded-xl border border-slate-800 space-y-4">
              <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
                <Zap className="w-4 h-4 text-cyan-400" />
                Simular Autorización & Despacho RFID
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div>
                  <label className="block text-slate-400 mb-1 font-medium">Litros Preset</label>
                  <input
                    type="number"
                    value={presetLitersInput}
                    onChange={(e) => setPresetLitersInput(Number(e.target.value))}
                    disabled={isDispensingActive}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white font-mono focus:border-cyan-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 mb-1 font-medium">Tag RFID Vehículo</label>
                  <input
                    type="text"
                    value={rfidVehicleInput}
                    onChange={(e) => setRfidVehicleInput(e.target.value)}
                    disabled={isDispensingActive}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white font-mono focus:border-cyan-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 mb-1 font-medium">Nombre Chofer</label>
                  <input
                    type="text"
                    value={driverNameInput}
                    onChange={(e) => setDriverNameInput(e.target.value)}
                    disabled={isDispensingActive}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white focus:border-cyan-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="pt-2 flex items-center gap-3">
                {!isDispensingActive ? (
                  <button
                    onClick={handleStartDispense}
                    disabled={selectedHose.status === 'locked'}
                    className="w-full bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 disabled:opacity-50 text-slate-950 font-black py-3 rounded-xl text-sm transition-all shadow-lg cursor-pointer flex items-center justify-center gap-2"
                  >
                    <Play className="w-4 h-4 fill-slate-950" />
                    INICIAR DESPACHO AUTOMÁTICO
                  </button>
                ) : (
                  <button
                    onClick={() => setIsDispensingActive(false)}
                    className="w-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-black py-3 rounded-xl text-sm transition-all shadow-lg cursor-pointer flex items-center justify-center gap-2"
                  >
                    <Pause className="w-4 h-4 fill-slate-950" />
                    PAUSAR DESPACHO
                  </button>
                )}
              </div>
            </div>

          </div>

        </div>
      )}

      {/* SUBTAB 3: MOBILE BOWSERS & AGRO (PUMP CONTROL & FIELD TELEMETRY) */}
      {activeSubTab === 'mobile' && (
        <div className="bg-slate-900/90 rounded-2xl border border-slate-800 p-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
            <div>
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Truck className="w-5 h-5 text-yellow-400" />
                Telemetría de Cisternas Móviles & Camiones Bowser (Agro y Minería)
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Monitoreo GPS 4G/Satelital, corte de bomba por geocerca y caudales de descarga en campo
              </p>
            </div>
            <span className="bg-yellow-500/20 text-yellow-300 text-xs font-mono font-bold px-3 py-1 rounded-full border border-yellow-500/40">
              2 UNIDADES EN RUTA ACTIVE
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* Mobile Bowser 1 */}
            <div className="bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[10px] bg-yellow-500/20 text-yellow-300 font-bold px-2 py-0.5 rounded border border-yellow-500/30">
                    CISTERNA 01 - YPF AGRO
                  </span>
                  <h4 className="text-base font-bold text-white mt-1">Camión Mercedez Benz Atego (15.000 L)</h4>
                </div>
                <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded border border-emerald-500/20">
                  DENTRO DE GEOCERCA
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="bg-slate-900 p-3 rounded-lg border border-slate-800">
                  <p className="text-slate-400">Stock Remanente</p>
                  <p className="text-xl font-bold text-white font-mono mt-0.5">11.850 L</p>
                </div>
                <div className="bg-slate-900 p-3 rounded-lg border border-slate-800">
                  <p className="text-slate-400">Ubicación GPS</p>
                  <p className="text-xs font-bold text-slate-200 mt-1">Estancia Las Marías, Pergamino</p>
                </div>
              </div>

              <div className="bg-slate-900/60 p-3 rounded-lg border border-slate-800 text-xs text-slate-300 flex justify-between items-center font-mono">
                <span>Válvula de Descarga: <strong className="text-emerald-400">Habilitada</strong></span>
                <span>Bomba 12V: Standby</span>
              </div>
            </div>

            {/* Mobile Bowser 2 */}
            <div className="bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[10px] bg-cyan-500/20 text-cyan-300 font-bold px-2 py-0.5 rounded border border-cyan-500/30">
                    CISTERNA 02 - MINERÍA SAN JUAN
                  </span>
                  <h4 className="text-base font-bold text-white mt-1">Móvil Volvo FMX 8x4 (25.000 L)</h4>
                </div>
                <span className="text-xs font-mono font-bold text-cyan-400 bg-cyan-500/10 px-2.5 py-1 rounded border border-cyan-500/20">
                  DESPACHANDO
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="bg-slate-900 p-3 rounded-lg border border-slate-800">
                  <p className="text-slate-400">Stock Remanente</p>
                  <p className="text-xl font-bold text-cyan-400 font-mono mt-0.5">6.400 L</p>
                </div>
                <div className="bg-slate-900 p-3 rounded-lg border border-slate-800">
                  <p className="text-slate-400">Caudalímetro de Masa</p>
                  <p className="text-xs font-bold text-slate-200 mt-1">88.5 L/min (Caterpillar 797F)</p>
                </div>
              </div>

              <div className="bg-slate-900/60 p-3 rounded-lg border border-slate-800 text-xs text-slate-300 flex justify-between items-center font-mono">
                <span>Escotilla Superior: <strong className="text-emerald-400 font-bold">Sellada</strong></span>
                <span>Satélite Iridium: <strong className="text-emerald-400">Conectado</strong></span>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* SUBTAB 4: AUDIT LOGS */}
      {activeSubTab === 'logs' && (
        <div className="bg-slate-900/90 rounded-2xl border border-slate-800 p-6 space-y-4">
          <div className="flex justify-between items-center pb-3 border-b border-slate-800">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <Terminal className="w-4 h-4 text-purple-400" />
              Registro de Auditoría de Telemetría (Audit Log)
            </h3>
            <span className="text-xs text-slate-400 font-mono">Mostrando {auditLogs.length} eventos en memoria</span>
          </div>

          <div className="space-y-2 max-h-96 overflow-y-auto pr-1">
            {auditLogs.map((log) => (
              <div
                key={log.id}
                className="bg-slate-950 p-3 rounded-xl border border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono text-slate-400">{log.timestamp}</span>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded border uppercase ${
                        log.severity === 'success' ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30' :
                        log.severity === 'alert' ? 'bg-red-500/20 text-red-300 border-red-500/30 animate-pulse' :
                        log.severity === 'warning' ? 'bg-amber-500/20 text-amber-300 border-amber-500/30' :
                        'bg-slate-800 text-slate-300 border-slate-700'
                      }`}
                    >
                      {log.severity}
                    </span>
                    <strong className="text-white font-semibold">{log.title}</strong>
                  </div>
                  <p className="text-slate-300 text-xs">{log.description}</p>
                </div>

                <span className="text-[10px] font-mono text-slate-400 bg-slate-900 px-2 py-1 rounded border border-slate-800 whitespace-nowrap self-start sm:self-center">
                  {log.source}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
