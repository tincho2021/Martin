import React from 'react';
import { COMPARISON_POINTS } from '../data/hardwareCatalog';
import { CheckCircle2, ShieldCheck, Zap, Layers, Radio } from 'lucide-react';

export const ComparisonTable: React.FC = () => {
  return (
    <div id="comparison" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full aero-glass border border-emerald-600/40 text-emerald-950 text-xs font-bold shadow-sm">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
          Análisis Comparativo del Mercado
        </div>
        <h2 className="text-3xl sm:text-4xl font-black text-slate-950 tracking-tight">
          ¿Por qué PUMP.TEC Lidera el Mercado?
        </h2>
        <p className="text-slate-800 text-sm sm:text-base leading-relaxed font-semibold">
          Unificamos en una sola arquitectura lo mejor de las dos soluciones pioneras de Argentina y Latinoamérica, superando las limitaciones de la fragmentación tradicional.
        </p>
      </div>

      {/* Comparison Grid Table */}
      <div className="aero-glass rounded-2xl border border-white/60 overflow-hidden shadow-xl backdrop-blur-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-900/10 border-b border-slate-900/20 text-slate-950 font-black uppercase tracking-wider backdrop-blur-md">
                <th className="p-4 sm:p-5 w-1/4 text-slate-950 font-black">Funcionalidad / Módulo</th>
                <th className="p-4 sm:p-5 w-1/4 text-slate-900 font-extrabold">Enfoque Desitec</th>
                <th className="p-4 sm:p-5 w-1/4 text-slate-900 font-extrabold">Enfoque Pump Control</th>
                <th className="p-4 sm:p-5 w-1/4 bg-emerald-300/40 text-emerald-950 border-l border-emerald-400/60">
                  <span className="flex items-center gap-1.5 font-black text-sm text-slate-950 font-mono">
                    <Zap className="w-4 h-4 text-emerald-800" />
                    PUMP.TEC ENTERPRISE
                  </span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-900/15 text-slate-900 font-medium">
              {COMPARISON_POINTS.map((row, idx) => (
                <tr key={idx} className="hover:bg-white/60 transition-colors">
                  <td className="p-4 sm:p-5 font-black text-slate-950 font-sans text-xs sm:text-sm">
                    {row.feature}
                  </td>
                  <td className="p-4 sm:p-5 text-slate-800 font-semibold">
                    {row.desitec}
                  </td>
                  <td className="p-4 sm:p-5 text-slate-800 font-semibold">
                    {row.pumpControl}
                  </td>
                  <td className="p-4 sm:p-5 bg-emerald-100/50 text-emerald-950 border-l border-emerald-300 font-bold">
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                      <span>{row.petroControl}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Feature Highlight Badges */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
        <div className="aero-glass p-5 rounded-2xl border border-white/60 space-y-2 shadow-lg">
          <div className="p-2.5 rounded-xl bg-emerald-200 border border-emerald-400 text-emerald-950 w-fit font-bold">
            <Layers className="w-5 h-5 text-emerald-800" />
          </div>
          <h4 className="text-base font-black text-slate-950">Telemedición ATG de Tanques</h4>
          <p className="text-xs text-slate-800 leading-relaxed font-semibold">
            Sondas magnetostrictivas de acero 316L con precisión submétrica ±0.1mm, separación agua/combustible y cálculo continuo a 15°C.
          </p>
        </div>

        <div className="aero-glass p-5 rounded-2xl border border-white/60 space-y-2 shadow-lg">
          <div className="p-2.5 rounded-xl bg-cyan-200 border border-cyan-400 text-cyan-950 w-fit font-bold">
            <Radio className="w-5 h-5 text-cyan-800" />
          </div>
          <h4 className="text-base font-black text-slate-950">Controlador de Surtidores Universal</h4>
          <p className="text-xs text-slate-800 leading-relaxed font-semibold">
            Manejo nativo multimarca (Gilbarco, Wayne, Tokheim, Bennett, Tatsuno) con autorización por volumen, importe o llenado.
          </p>
        </div>

        <div className="aero-glass p-5 rounded-2xl border border-white/60 space-y-2 shadow-lg">
          <div className="p-2.5 rounded-xl bg-purple-200 border border-purple-400 text-purple-950 w-fit font-bold">
            <ShieldCheck className="w-5 h-5 text-purple-800" />
          </div>
          <h4 className="text-base font-black text-slate-950">Identifleet RFID & Auditoría SIR</h4>
          <p className="text-xs text-slate-800 leading-relaxed font-semibold">
            Picos de surtidor con lectura RFID inalterable, captura de kilometraje y reportes para la Secretaría de Energía.
          </p>
        </div>
      </div>

    </div>
  );
};
