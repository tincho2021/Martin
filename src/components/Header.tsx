import React, { useState } from 'react';
import { Fuel, Radio, Cpu, ShieldCheck, Calculator, Sparkles, Phone, Menu, X, Activity } from 'lucide-react';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenAiCopilot: () => void;
  onOpenConfigurator: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  onOpenAiCopilot,
  onOpenConfigurator
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'simulator', label: 'Estación en Vivo', icon: Radio },
    { id: 'catalog', label: 'Equipos & Hardware', icon: Cpu },
    { id: 'comparison', label: 'Vs. Competencia', icon: ShieldCheck },
    { id: 'calculator', label: 'Calculadora ROI', icon: Calculator },
    { id: 'compliance', label: 'Normativa SIR / Res. 1102', icon: Activity },
  ];

  return (
    <header className="sticky top-0 z-50 bg-gradient-to-b from-white/30 via-slate-900/50 to-slate-950/70 backdrop-blur-2xl border-b border-white/35 text-slate-100 shadow-[0_10px_35px_rgba(0,180,216,0.3),inset_0_1.5px_0_rgba(255,255,255,0.85)]">
      {/* Top Status Ticker Bar */}
      <div className="bg-gradient-to-r from-sky-950/70 via-slate-900/70 to-teal-950/70 backdrop-blur-md text-xs py-1.5 px-4 border-b border-white/20 flex justify-between items-center overflow-x-auto whitespace-nowrap">
        <div className="flex items-center gap-6 text-slate-300 font-mono">
          <span className="flex items-center gap-1.5 font-medium text-emerald-400">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            PUMP.TEC IOT RED ONLINE
          </span>
          <span className="hidden md:inline text-slate-400">
            • 1.482 Estaciones Monitoreadas en AR & LATAM
          </span>
          <span className="hidden lg:inline text-slate-400">
            • Precisión ATG ±0.1mm
          </span>
        </div>
        <div className="flex items-center gap-4">
          <a
            href="tel:+541152789000"
            className="flex items-center gap-1 hover:text-cyan-300 transition-colors text-slate-300 font-mono"
          >
            <Phone className="w-3 h-3 text-cyan-400" />
            +54 11 5278-9000
          </a>
          <span className="bg-emerald-500/15 text-emerald-300 px-2 py-0.5 rounded text-[10px] font-semibold uppercase tracking-wider border border-emerald-400/30 backdrop-blur-sm">
            Soporte 24/7
          </span>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <div className="flex items-center gap-3 cursor-pointer group" onClick={() => setActiveTab('simulator')}>
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 via-teal-400 to-emerald-500 p-0.5 flex items-center justify-center shadow-lg shadow-cyan-500/30 group-hover:scale-105 transition-transform">
            <div className="w-full h-full bg-slate-950/90 rounded-[10px] flex items-center justify-center backdrop-blur-sm">
              <Fuel className="w-5 h-5 text-cyan-300" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-2xl tracking-tight text-white font-mono drop-shadow-[0_2px_10px_rgba(34,211,238,0.4)]">
                PUMP<span className="text-emerald-400">.TEC</span>
              </span>
              <span className="bg-cyan-950/80 text-cyan-300 text-[10px] font-bold px-1.5 py-0.5 rounded border border-cyan-500/40 uppercase tracking-widest font-sans shadow-inner backdrop-blur-md">
                TELEMETRY
              </span>
            </div>
            <p className="text-[10px] text-slate-300 font-medium">
              Telemedición ATG & Control de Surtidores
            </p>
          </div>
        </div>

        {/* Desktop Nav Items */}
        <nav className="hidden lg:flex items-center gap-1.5 bg-slate-900/40 p-1 rounded-xl border border-white/10 backdrop-blur-md">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all relative ${
                  isActive
                    ? 'bg-gradient-to-b from-cyan-500/35 to-emerald-500/25 text-white border border-cyan-400/50 shadow-[0_0_20px_rgba(6,182,212,0.35)]'
                    : 'text-slate-200 hover:text-white hover:bg-white/10'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-cyan-300' : 'text-slate-400'}`} />
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Action Buttons */}
        <div className="hidden sm:flex items-center gap-3">
          <button
            onClick={onOpenAiCopilot}
            className="flex items-center gap-2 bg-gradient-to-b from-purple-500/30 to-indigo-600/30 hover:from-purple-500/40 hover:to-indigo-600/40 text-purple-200 border border-purple-400/40 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all shadow-[0_4px_15px_rgba(168,85,247,0.25)] cursor-pointer backdrop-blur-md"
          >
            <Sparkles className="w-3.5 h-3.5 text-purple-300 animate-pulse" />
            <span>Copiloto IA</span>
          </button>

          <button
            onClick={onOpenConfigurator}
            className="flex items-center gap-2 aero-gloss-btn text-slate-950 font-black px-4 py-2 rounded-lg text-xs tracking-wide uppercase transition-all shadow-lg hover:brightness-110 cursor-pointer"
          >
            <span>Cotizar Equipos</span>
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="lg:hidden flex items-center gap-2">
          <button
            onClick={onOpenAiCopilot}
            className="p-2 bg-purple-500/20 text-purple-300 rounded-lg border border-purple-500/30"
            title="Copiloto IA"
          >
            <Sparkles className="w-4 h-4" />
          </button>
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 text-slate-300 hover:text-white rounded-lg bg-slate-800/80"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-slate-900 border-b border-slate-800 px-4 pt-2 pb-4 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setIsMobileMenuOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium ${
                  isActive
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                    : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                <Icon className="w-4 h-4 text-emerald-400" />
                {item.label}
              </button>
            );
          })}
          <div className="pt-2 flex flex-col gap-2">
            <button
              onClick={() => {
                onOpenConfigurator();
                setIsMobileMenuOpen(false);
              }}
              className="w-full bg-emerald-500 text-slate-950 font-bold py-2.5 rounded-lg text-sm text-center uppercase tracking-wider"
            >
              Cotizar Mi Estación
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
