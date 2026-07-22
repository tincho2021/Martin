import React from 'react';
import { ShieldCheck, Activity, Cpu, ArrowRight, Zap, CheckCircle2, Lock, Radio, Video, Play, Eye } from 'lucide-react';
import { Floating3DCube, Floating3DOctahedron, Floating3DHexPrism, Geometric3DCard } from './Geometric3DAccents';

interface HeroSectionProps {
  onStartDemo: () => void;
  onOpenConfigurator: () => void;
  onOpenAiCopilot: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onStartDemo,
  onOpenConfigurator,
  onOpenAiCopilot
}) => {
  return (
    <div className="relative overflow-hidden bg-transparent text-white border-b border-white/20">
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 lg:pt-16 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* Left Column: Value Proposition & Messaging */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">

            {/* Brand Title Badge with 3D Geometric Accents */}
            <div className="relative inline-block">
              <div className="absolute -top-3 -right-6 pointer-events-none hidden sm:block">
                <Floating3DCube size={36} color="#38bdf8" />
              </div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/80 backdrop-blur-md text-white text-xs font-bold shadow-lg border border-cyan-400/40">
                <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <span className="font-mono font-black text-cyan-300 tracking-wider">PUMP.TEC</span>
                <span className="text-slate-400">•</span>
                <span className="text-slate-200 font-semibold">Unificando</span>
                <span className="text-emerald-400 font-black">DESITEC</span>
                <span className="text-slate-400">+</span>
                <span className="text-cyan-400 font-black">PUMP CONTROL</span>
              </div>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]">
              Tecnología <span className="text-cyan-300 font-mono">PUMP.TEC</span>: <br />
              <span className="bg-gradient-to-r from-cyan-300 via-teal-200 to-emerald-300 bg-clip-text text-transparent">
                Telemedición ATG + Surtidores en Tiempo Real
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-slate-200 text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium drop-shadow-[0_1px_6px_rgba(0,0,0,0.8)]">
              La plataforma integral de hardware IoT y software Cloud con interfaz de alta precisión que elimina mermas, automatiza el control de flotas con RFID, detecta agua en tanques y certifica normativas ambientales sin error humano.
            </p>

            {/* Feature Pills */}
            <div className="pt-2 flex flex-wrap justify-center lg:justify-start gap-3 text-xs font-bold text-slate-100">
              <div className="flex items-center gap-1.5 bg-slate-900/80 backdrop-blur-md px-3.5 py-2 rounded-xl border border-cyan-500/30 shadow-md">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Precisión ATG ±0.1mm en Tanques</span>
              </div>
              <div className="flex items-center gap-1.5 bg-slate-900/80 backdrop-blur-md px-3.5 py-2 rounded-xl border border-cyan-500/30 shadow-md">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Controlador Multimarca (Gilbarco, Wayne, Tokheim)</span>
              </div>
              <div className="flex items-center gap-1.5 bg-slate-900/80 backdrop-blur-md px-3.5 py-2 rounded-xl border border-cyan-500/30 shadow-md">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Identifleet RFID de Pico Anti-Fraude</span>
              </div>
              <div className="flex items-center gap-1.5 bg-slate-900/80 backdrop-blur-md px-3.5 py-2 rounded-xl border border-cyan-500/30 shadow-md">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Res. 1102 / 404 Sec. de Energía</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button
                onClick={onStartDemo}
                className="w-full sm:w-auto flex items-center justify-center gap-2.5 bg-gradient-to-r from-cyan-500 to-emerald-500 hover:from-cyan-400 hover:to-emerald-400 text-slate-950 font-black px-6 py-3.5 rounded-xl text-sm transition-all shadow-xl hover:shadow-cyan-500/30 cursor-pointer"
              >
                <Radio className="w-4 h-4 text-slate-950 animate-pulse" />
                <span>Probar Estación Simulada en Vivo</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={onOpenConfigurator}
                className="w-full sm:w-auto flex items-center justify-center gap-2 bg-slate-900/80 hover:bg-slate-800 text-slate-100 font-bold px-6 py-3.5 rounded-xl text-sm border border-cyan-400/30 transition-all cursor-pointer shadow-md backdrop-blur-md"
              >
                <Cpu className="w-4 h-4 text-cyan-300" />
                <span>Diseñar mi Estación / Cotizar</span>
              </button>

              <button
                onClick={onOpenAiCopilot}
                className="w-full sm:w-auto flex items-center justify-center gap-2 bg-purple-950/70 hover:bg-purple-900/80 backdrop-blur-md text-purple-200 font-bold px-4 py-3.5 rounded-xl text-sm border border-purple-400/50 transition-all cursor-pointer shadow-md"
              >
                <Zap className="w-4 h-4 text-purple-300" />
                <span>Auditoría IA</span>
              </button>
            </div>

            {/* Live Metrics Strip with 3D Bevel Card Contour */}
            <div className="relative pt-2">
              <div className="absolute -top-6 -right-4 pointer-events-none hidden sm:block">
                <Floating3DOctahedron size={44} color="#34d399" />
              </div>
              <div className="absolute -bottom-4 -left-6 pointer-events-none hidden sm:block">
                <Floating3DHexPrism size={48} />
              </div>

              <Geometric3DCard glowColor="cyan" className="text-left">
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <p className="text-xs text-slate-300 font-bold uppercase tracking-wider">Estaciones Activas</p>
                    <p className="text-2xl font-black text-white font-mono drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">1,482+</p>
                    <p className="text-[10px] text-emerald-400 font-bold">PUMP.TEC LATAM</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-300 font-bold uppercase tracking-wider">Litros Monitoreados</p>
                    <p className="text-2xl font-black text-emerald-300 font-mono drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">420M L/mes</p>
                    <p className="text-[10px] text-slate-300 font-medium">Sin mermas ni fugas</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-300 font-bold uppercase tracking-wider">Recupero Inversión</p>
                    <p className="text-2xl font-black text-cyan-300 font-mono drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">&lt; 3 Meses</p>
                    <p className="text-[10px] text-slate-300 font-medium">Retorno comprobado</p>
                  </div>
                </div>
              </Geometric3DCard>
            </div>

          </div>

          {/* Right Column: Video CCTV & Live Telemetry Monitor */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl aero-window p-5 shadow-2xl space-y-4">

              {/* Card Header with Video Tag */}
              <div className="flex items-center justify-between pb-3 border-b border-white/15">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping"></span>
                  <span className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5 font-mono">
                    <Video className="w-3.5 h-3.5 text-red-400" />
                    CAM-01 [PUMP.TEC LIVE VIDEO]
                  </span>
                </div>
                <span className="text-[10px] bg-red-950/80 text-red-200 font-mono px-2 py-0.5 rounded border border-red-500/40 font-bold uppercase tracking-wider flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse"></span>
                  REC 1080p
                </span>
              </div>

              {/* High Tech Motion Video Feed Container */}
              <div className="relative rounded-xl overflow-hidden border border-white/20 bg-slate-950 aspect-video shadow-inner group">
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                >
                  <source src="https://assets.mixkit.co/videos/preview/mixkit-refueling-a-car-at-a-gas-station-40612-large.mp4" type="video/mp4" />
                </video>

                {/* HUD Telemetry Overlay on Top of Video */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent p-3 flex flex-col justify-between pointer-events-none">
                  <div className="flex justify-between items-start text-[10px] font-mono text-emerald-300 bg-slate-950/80 p-1.5 rounded backdrop-blur-md border border-emerald-400/40">
                    <span>SURTIDOR #01: DESPACHO EN CURSO</span>
                    <span className="text-cyan-300 font-bold">RFID: OK</span>
                  </div>

                  <div className="flex justify-between items-end text-xs bg-slate-950/85 p-2.5 rounded-lg backdrop-blur-md border border-white/15">
                    <div>
                      <p className="text-[10px] text-slate-300 font-medium">Volumen Flujo Actual</p>
                      <p className="text-base font-black text-emerald-400 font-mono">48.2 L/min</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] text-slate-300">Total Despachado</p>
                      <p className="text-lg font-black text-cyan-300 font-mono">34.80 L</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Visual Demo Tanks Preview Component */}
              <div className="space-y-3">
                {/* Tank 1 Live Meter */}
                <div className="bg-slate-950/70 p-3 rounded-xl border border-white/15 backdrop-blur-md">
                  <div className="flex justify-between items-center text-xs mb-1.5">
                    <span className="font-semibold text-slate-100 flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
                      Tanque 01: Nafta Súper (30.000 L)
                    </span>
                    <span className="font-mono text-emerald-300 font-bold">22.450 L (74.8%)</span>
                  </div>
                  {/* Fluid Bar */}
                  <div className="w-full h-2.5 bg-slate-900 rounded-full overflow-hidden p-0.5 border border-white/10 relative">
                    <div className="h-full bg-gradient-to-r from-amber-500 via-amber-400 to-emerald-400 rounded-full w-[74.8%] relative transition-all duration-1000 shadow-[0_0_10px_rgba(52,211,153,0.5)]"></div>
                  </div>
                  <div className="flex justify-between items-center text-[10px] text-slate-300 mt-2 font-mono">
                    <span>Temp: 18.5 °C</span>
                    <span className="text-emerald-300 font-bold">Agua: 4.2 mm (OK)</span>
                    <span className="text-cyan-300 font-bold">PUMP.TEC ATG: ONLINE</span>
                  </div>
                </div>

                {/* System Alerts */}
                <div className="bg-emerald-950/40 border border-emerald-400/40 p-2.5 rounded-xl flex items-center justify-between text-xs backdrop-blur-md">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-300 shrink-0" />
                    <span className="text-slate-100 text-[11px] font-semibold">
                      Auditoría SIR: 100% Sin Desviaciones de Stock
                    </span>
                  </div>
                  <span className="text-[10px] font-mono text-emerald-300 font-bold bg-emerald-500/20 px-1.5 py-0.5 rounded border border-emerald-400/30">Res. 1102 / 404</span>
                </div>

              </div>

              {/* Quick Specs Footer */}
              <div className="pt-2 text-[11px] text-slate-300 flex justify-between items-center border-t border-white/15">
                <span className="flex items-center gap-1 text-slate-200 font-mono">
                  <Lock className="w-3 h-3 text-emerald-300" />
                  Protocolo Encriptado PUMP.TEC
                </span>
                <span className="text-cyan-300 font-mono font-bold">
                  API REST & Modbus Active
                </span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
