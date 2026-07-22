import React, { useState } from 'react';
import { RoiInputs } from '../types';
import { Calculator, DollarSign, TrendingUp, ShieldAlert, ArrowRight, Zap, CheckCircle2 } from 'lucide-react';
import { Floating3DOctahedron, Floating3DCube } from './Geometric3DAccents';

export const RoiCalculator: React.FC = () => {
  const [inputs, setInputs] = useState<RoiInputs>({
    monthlyLitersDispatched: 250000, // 250k L/month default
    literPriceArs: 1250, // $1250 ARS/L default
    numberOfTanks: 4,
    fleetSize: 25,
    estimatedDipstickErrorPercent: 0.6, // 0.6% error with manual dipstick
    unauthorizedDispenseRiskPercent: 0.4, // 0.4% unaccounted fuel
  });

  // Financial calculations
  const totalMonthlySalesArs = inputs.monthlyLitersDispatched * inputs.literPriceArs;
  const dipstickLossLitersMonthly = inputs.monthlyLitersDispatched * (inputs.estimatedDipstickErrorPercent / 100);
  const unauthorizedLossLitersMonthly = inputs.monthlyLitersDispatched * (inputs.unauthorizedDispenseRiskPercent / 100);
  const totalSavedLitersMonthly = dipstickLossLitersMonthly + unauthorizedLossLitersMonthly;
  const totalSavedArsMonthly = totalSavedLitersMonthly * inputs.literPriceArs;
  const totalSavedUsdMonthly = totalSavedArsMonthly / 1200; // estimated ARS/USD rate for display

  // Estimated PetroControl hardware investment range
  const estimatedHardwareCostUsd = inputs.numberOfTanks * 1200 + inputs.fleetSize * 150 + 2500;
  const paybackMonths = Math.max(0.8, (estimatedHardwareCostUsd / (totalSavedUsdMonthly || 1))).toFixed(1);

  return (
    <div id="calculator" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/80 border border-emerald-500/40 text-emerald-300 text-xs font-bold shadow-sm backdrop-blur-md">
          <Calculator className="w-3.5 h-3.5 text-emerald-400" />
          Retorno de Inversión Financiero
        </div>
        <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
          Calculadora de Ahorro y Recupero de Inversión
        </h2>
        <p className="text-slate-200 text-sm sm:text-base leading-relaxed font-semibold">
          Inicie sesión sin mermas. Descubra cuánto dinero está perdiendo mensualmente por variaciones térmicas, varillado manual imperfecto o despachos no auditados.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

        {/* Inputs Form Column */}
        <div className="lg:col-span-6 aero-glass rounded-2xl border border-white/20 p-6 space-y-5 shadow-xl backdrop-blur-xl">
          <h3 className="text-sm font-black text-white uppercase tracking-wider flex items-center gap-2 border-b border-white/15 pb-3">
            <Zap className="w-4 h-4 text-emerald-400" />
            Parámetros Operativos de su Estación / Flota
          </h3>

          <div className="space-y-4">

            {/* Monthly Dispatched Volume Slider & Input */}
            <div>
              <div className="flex justify-between items-center text-xs text-slate-200 mb-1.5 font-bold">
                <span>Volumen Despachado Mensual (Litros)</span>
                <span className="text-emerald-300 font-mono font-black">
                  {inputs.monthlyLitersDispatched.toLocaleString('es-AR')} Litros/mes
                </span>
              </div>
              <input
                type="range"
                min="20000"
                max="2000000"
                step="10000"
                value={inputs.monthlyLitersDispatched}
                onChange={(e) => setInputs({ ...inputs, monthlyLitersDispatched: Number(e.target.value) })}
                className="w-full accent-emerald-500 bg-slate-800 h-2 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-mono font-bold mt-1">
                <span>20.000 L</span>
                <span>1.000.000 L</span>
                <span>2.000.000 L</span>
              </div>
            </div>

            {/* Liter Price ARS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-200 mb-1">
                  Precio Promedio Litro ($ ARS)
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-2.5 text-xs text-slate-400 font-bold">$</span>
                  <input
                    type="number"
                    value={inputs.literPriceArs}
                    onChange={(e) => setInputs({ ...inputs, literPriceArs: Number(e.target.value) })}
                    className="w-full bg-slate-950/90 border border-white/20 rounded-xl pl-7 pr-3 py-2 text-xs font-mono font-bold text-cyan-300 focus:border-emerald-400 focus:outline-none shadow-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-200 mb-1">
                  Cantidad de Tanques
                </label>
                <input
                  type="number"
                  min="1"
                  max="20"
                  value={inputs.numberOfTanks}
                  onChange={(e) => setInputs({ ...inputs, numberOfTanks: Number(e.target.value) })}
                  className="w-full bg-slate-950/90 border border-white/20 rounded-xl px-3 py-2 text-xs font-mono font-bold text-cyan-300 focus:border-emerald-400 focus:outline-none shadow-sm"
                />
              </div>
            </div>

            {/* Error & Leakage Estimate Sliders */}
            <div className="pt-2 border-t border-white/15 space-y-4">
              <div>
                <div className="flex justify-between items-center text-xs text-slate-200 mb-1 font-bold">
                  <span>Error Estimado por Varilla / Mermas (%)</span>
                  <span className="text-amber-300 font-mono font-black">{inputs.estimatedDipstickErrorPercent}%</span>
                </div>
                <input
                  type="range"
                  min="0.1"
                  max="2.5"
                  step="0.1"
                  value={inputs.estimatedDipstickErrorPercent}
                  onChange={(e) => setInputs({ ...inputs, estimatedDipstickErrorPercent: Number(e.target.value) })}
                  className="w-full accent-amber-500 bg-slate-800 h-2 rounded-lg cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between items-center text-xs text-slate-200 mb-1 font-bold">
                  <span>Riesgo de Despacho No Contabilizado (%)</span>
                  <span className="text-cyan-300 font-mono font-black">{inputs.unauthorizedDispenseRiskPercent}%</span>
                </div>
                <input
                  type="range"
                  min="0.0"
                  max="2.0"
                  step="0.1"
                  value={inputs.unauthorizedDispenseRiskPercent}
                  onChange={(e) => setInputs({ ...inputs, unauthorizedDispenseRiskPercent: Number(e.target.value) })}
                  className="w-full accent-cyan-500 bg-slate-800 h-2 rounded-lg cursor-pointer"
                />
              </div>
            </div>

          </div>
        </div>

        {/* Financial Results Display Column with 3D Geometric Chamfered Accents */}
        <div className="lg:col-span-6 aero-glass-emerald rounded-2xl border border-emerald-500/40 p-6 space-y-6 shadow-xl relative overflow-hidden flex flex-col justify-between backdrop-blur-xl aero-3d-bevel">

          {/* 3D Geometric Corner Bracket Accents */}
          <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-emerald-400 z-20 pointer-events-none"></div>
          <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-cyan-400 z-20 pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-purple-400 z-20 pointer-events-none"></div>
          <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-emerald-400 z-20 pointer-events-none"></div>

          {/* Floating 3D Octahedron Decorative Accent */}
          <div className="absolute top-4 right-4 pointer-events-none opacity-80">
            <Floating3DOctahedron size={40} color="#34d399" />
          </div>

          {/* Background Gradient */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none"></div>

          <div className="space-y-6">
            <div className="flex justify-between items-center pb-3 border-b border-white/15">
              <h3 className="text-xs font-black text-emerald-300 uppercase tracking-widest flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-emerald-400" />
                Resumen de Ahorro Proyectado PUMP.TEC
              </h3>
              <span className="bg-emerald-950/90 text-emerald-300 text-[10px] font-mono px-2 py-0.5 rounded border border-emerald-400/50 font-black">
                Ahorro Mensual Garantizado
              </span>
            </div>

            {/* Big Numbers Savings */}
            <div className="bg-slate-950/85 p-6 rounded-2xl border border-emerald-500/40 text-center space-y-2 backdrop-blur-md shadow-md">
              <p className="text-xs text-slate-300 font-black uppercase tracking-wider">
                Recupero de Dinero por Mes
              </p>
              <p className="text-4xl sm:text-5xl font-black text-emerald-300 font-mono tracking-tight drop-shadow-[0_2px_12px_rgba(52,211,153,0.4)]">
                $ {Math.round(totalSavedArsMonthly).toLocaleString('es-AR')} ARS
              </p>
              <p className="text-xs text-slate-300 font-mono font-bold">
                ≈ USD ${Math.round(totalSavedUsdMonthly).toLocaleString('en-US')} / mes recuperados
              </p>
            </div>

            {/* Liters Saved Breakdown */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="bg-slate-950/80 p-4 rounded-xl border border-white/15 shadow-sm">
                <p className="text-slate-300 font-bold">Combustible Recuperado / mes</p>
                <p className="text-xl font-black text-cyan-300 font-mono mt-1">
                  {Math.round(totalSavedLitersMonthly).toLocaleString('es-AR')} Litros
                </p>
                <p className="text-[10px] text-slate-400 mt-1 font-medium">
                  Eliminación de variaciones por temperatura y varilla
                </p>
              </div>

              <div className="bg-slate-950/80 p-4 rounded-xl border border-white/15 shadow-sm">
                <p className="text-slate-300 font-bold">Tiempo de Amortización Estimado</p>
                <p className="text-xl font-black text-amber-300 font-mono mt-1">
                  {paybackMonths} Meses
                </p>
                <p className="text-[10px] text-slate-400 mt-1 font-medium">
                  Retorno 100% garantizado de inversión en hardware
                </p>
              </div>
            </div>

            <ul className="space-y-2 text-xs text-slate-200 font-bold pt-2">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Auditoría continua de mermas y balance de masa automático</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Bloqueo automático de surtidores sin identificación RFID válida</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Evite multas de la Secretaría de Energía mediante reportes SIR</span>
              </li>
            </ul>
          </div>

          <div className="pt-4 border-t border-slate-900/15">
            <a
              href="#configurator"
              className="w-full aero-gloss-btn text-slate-950 font-black py-3.5 rounded-xl text-xs uppercase tracking-wider text-center transition-all shadow-lg flex items-center justify-center gap-2"
            >
              <span>Solicitar Plan de Amortización Personalizado</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

        </div>

      </div>

    </div>
  );
};
