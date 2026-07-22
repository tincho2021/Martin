import React from 'react';
import { Fuel, Phone, Mail, MapPin, ShieldCheck, Cpu, ArrowUpRight } from 'lucide-react';

interface FooterProps {
  setActiveTab: (tab: string) => void;
  onOpenConfigurator: () => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveTab, onOpenConfigurator }) => {
  return (
    <footer className="aero-glass border-t border-white/20 text-slate-200 text-xs backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">

          {/* Column 1: Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-400 to-cyan-500 p-0.5 flex items-center justify-center shadow-[0_0_15px_rgba(52,211,153,0.4)]">
                <div className="w-full h-full bg-slate-950/80 rounded-[10px] flex items-center justify-center backdrop-blur-md">
                  <Fuel className="w-4 h-4 text-emerald-300" />
                </div>
              </div>
              <span className="font-extrabold text-2xl tracking-tight text-white font-mono drop-shadow-[0_2px_8px_rgba(0,180,216,0.3)]">
                PUMP<span className="text-emerald-400">.TEC</span>
              </span>
            </div>

            <p className="text-slate-300 leading-relaxed max-w-sm font-normal">
              Inspirado en la excelencia de Desitec y Pump Control. La solución unificada líder en telemedición de tanques (ATG), control inteligente de surtidores, RFID vehicular y telemetría IoT para la industria del combustible.
            </p>

            <div className="flex items-center gap-3 text-slate-300">
              <span className="flex items-center gap-1 font-medium">
                <MapPin className="w-3.5 h-3.5 text-emerald-400" /> Buenos Aires, Argentina
              </span>
              <span>•</span>
              <span className="font-medium">Cobertura LATAM</span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Líneas de Solución</h4>
            <ul className="space-y-2 text-slate-400">
              <li>
                <button onClick={() => setActiveTab('simulator')} className="hover:text-emerald-400 transition-colors">
                  Consolas ATG & Sondas
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('simulator')} className="hover:text-emerald-400 transition-colors">
                  Controladores de Surtidor PUMP.TEC Box-X
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('catalog')} className="hover:text-emerald-400 transition-colors">
                  Identificación RFID Identifleet
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('simulator')} className="hover:text-emerald-400 transition-colors">
                  Cisternas Móviles & Campo Agro
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('compliance')} className="hover:text-emerald-400 transition-colors">
                  Cumplimiento Res. 1102 / 404
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact & Direct Sales */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Atención Comercial & Soporte</h4>
            <p className="text-slate-400">
              Nuestros ingenieros están listos para asesorarle en la ingeniería de su proyecto de combustible.
            </p>

            <div className="space-y-2 font-mono">
              <a
                href="tel:+541152789000"
                className="flex items-center gap-2 text-emerald-400 hover:underline font-bold text-sm"
              >
                <Phone className="w-4 h-4" /> +54 11 5278-9000
              </a>
              <a
                href="mailto:ventas@pump.tec.com.ar"
                className="flex items-center gap-2 text-slate-300 hover:text-white"
              >
                <Mail className="w-4 h-4 text-slate-400" /> ventas@pump.tec.com.ar
              </a>
            </div>

            <button
              onClick={onOpenConfigurator}
              className="mt-2 w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold py-2.5 rounded-xl text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all shadow-md cursor-pointer"
            >
              <span>Solicitar Cotización Inmediata</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-500 text-[11px]">
          <p>© {new Date().getFullYear()} PUMP.TEC Telemetry. Todos los derechos reservados.</p>
          <p>
            Inspirado en los estándares de calidad de Desitec S.A. y Pump Control S.R.L.
          </p>
        </div>

      </div>
    </footer>
  );
};
