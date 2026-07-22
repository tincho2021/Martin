import React, { useState } from 'react';
import { ShieldCheck, FileText, CheckCircle2, AlertCircle, Download, FileSpreadsheet, Lock } from 'lucide-react';

export const ComplianceSirSection: React.FC = () => {
  const [selectedReportType, setSelectedReportType] = useState<'sir' | 'res1102' | 'leak_test'>('sir');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedPdfReady, setGeneratedPdfReady] = useState(false);

  const handleGenerateReport = () => {
    setIsGenerating(true);
    setGeneratedPdfReady(false);
    setTimeout(() => {
      setIsGenerating(false);
      setGeneratedPdfReady(true);
    }, 1200);
  };

  return (
    <div id="compliance" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/80 border border-emerald-500/40 text-emerald-300 text-xs font-bold shadow-sm backdrop-blur-md">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          Normativa Ambiental & Secretaría de Energía
        </div>
        <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
          Cumplimiento Legal & Reconciliación SIR
        </h2>
        <p className="text-slate-200 text-sm sm:text-base leading-relaxed font-semibold">
          Garantice la tranquilidad operativa con certificaciones automáticas de hermeticidad de tanques (Res. 1102 / 404) e informes periódicos de reconciliación de mermas.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

        {/* Regulations Info Column */}
        <div className="lg:col-span-6 space-y-4">
          <div className="aero-glass rounded-2xl border border-white/20 p-6 space-y-4 shadow-xl backdrop-blur-xl">
            <h3 className="text-base font-black text-white flex items-center gap-2 border-b border-white/15 pb-3">
              <FileText className="w-5 h-5 text-emerald-400" />
              Marco Regulatorio Cumplido por PUMP.TEC
            </h3>

            <div className="space-y-3 text-xs text-slate-200">
              <div className="bg-slate-950/80 p-4 rounded-xl border border-white/15 space-y-1 shadow-sm">
                <div className="flex justify-between items-center">
                  <span className="font-black text-white">Secretaría de Energía - Res. 1102 / 04</span>
                  <span className="bg-emerald-950/90 text-emerald-300 px-2 py-0.5 rounded font-mono text-[10px] border border-emerald-400/50 font-extrabold">CUMPLIDO</span>
                </div>
                <p className="text-slate-300 leading-relaxed font-semibold">
                  Acreditación de hermeticidad de tanques y cañerías de hidrocarburos con pruebas in situ no destructivas (0.38 L/h tasa de fugas).
                </p>
              </div>

              <div className="bg-slate-950/80 p-4 rounded-xl border border-white/15 space-y-1 shadow-sm">
                <div className="flex justify-between items-center">
                  <span className="font-black text-white">SIR (Reconciliación Estadística de Inventario)</span>
                  <span className="bg-cyan-950/90 text-cyan-300 px-2 py-0.5 rounded font-mono text-[10px] border border-cyan-400/50 font-extrabold">AUTOMÁTICO</span>
                </div>
                <p className="text-slate-300 leading-relaxed font-semibold">
                  Análisis diario de diferencias entre stock teórico (Entradas por cisterna - Salidas por surtidor) vs stock real medido por la sonda magnetostrictiva.
                </p>
              </div>

              <div className="bg-slate-950/80 p-4 rounded-xl border border-white/15 space-y-1 shadow-sm">
                <div className="flex justify-between items-center">
                  <span className="font-black text-white">Detección de Agua de Fondo</span>
                  <span className="bg-amber-950/90 text-amber-300 px-2 py-0.5 rounded font-mono text-[10px] border border-amber-400/50 font-extrabold">ALERTAS 24/7</span>
                </div>
                <p className="text-slate-300 leading-relaxed font-semibold">
                  Monitoreo permanente de capa de agua desde 2 mm de espesor para prevenir corrosión de tanques y averías en vehículos de clientes.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Report Generator Simulator Column */}
        <div className="lg:col-span-6 aero-glass rounded-2xl border border-white/20 p-6 space-y-6 shadow-xl flex flex-col justify-between backdrop-blur-xl">
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-3 border-b border-white/15">
              <h3 className="text-sm font-black text-white uppercase tracking-wider flex items-center gap-2">
                <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
                Generador de Reportes Oficiales
              </h3>
              <span className="text-xs text-slate-300 font-mono font-bold">Formato XML / PDF Certificado</span>
            </div>

            <div className="space-y-3 text-xs">
              <label className="block text-slate-200 font-bold">Seleccione el Tipo de Reporte:</label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {[
                  { id: 'sir', label: 'Reconciliación SIR' },
                  { id: 'res1102', label: 'Res. 1102 Sec. Energía' },
                  { id: 'leak_test', label: 'Certificado Hermeticidad' },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setSelectedReportType(item.id as any)}
                    className={`p-3 rounded-xl border text-center font-bold transition-all cursor-pointer shadow-sm ${
                      selectedReportType === item.id
                        ? 'bg-emerald-500 text-slate-950 border-emerald-400 font-black shadow-md'
                        : 'bg-slate-900/80 border-white/20 text-slate-200 hover:bg-slate-800'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-slate-950/80 p-4 rounded-xl border border-white/15 space-y-2 text-xs shadow-sm">
              <div className="flex justify-between font-mono font-bold text-slate-200">
                <span>Estación: YPF Yaguarón Central</span>
                <span>ID: AR-BA-00921</span>
              </div>
              <div className="flex justify-between font-mono font-bold text-slate-200">
                <span>Período Auditado: ÚLTIMOS 30 DÍAS</span>
                <span className="text-emerald-400 font-black">ESTADO: SIN DISCREPANCIAS</span>
              </div>
              <p className="text-[11px] text-slate-400 pt-1 font-medium">
                Firma Digital Hash SHA-256 inalterable generada automáticamente por la Consola ATG-5000.
              </p>
            </div>
          </div>

          <div className="space-y-3 pt-2">
            <button
              onClick={handleGenerateReport}
              disabled={isGenerating}
              className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 disabled:opacity-50 text-slate-950 font-black py-3.5 rounded-xl text-xs uppercase tracking-wider transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer"
            >
              {isGenerating ? (
                <>
                  <span className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin"></span>
                  <span>Generando Reporte Certificado...</span>
                </>
              ) : (
                <>
                  <FileText className="w-4 h-4" />
                  <span>Simular Generación de Reporte PDF/XML</span>
                </>
              )}
            </button>

            {generatedPdfReady && (
              <div className="bg-emerald-950/80 border border-emerald-500/50 p-3 rounded-xl flex items-center justify-between text-xs text-emerald-300 font-bold animate-fade-in shadow-sm">
                <span className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  Reporte Oficial Generado Correctamente
                </span>
                <button
                  onClick={() => alert('Descargando reporte simulado PUMP.TEC_SIR_Cert.pdf')}
                  className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black px-3 py-1 rounded text-xs flex items-center gap-1 cursor-pointer shadow-sm"
                >
                  <Download className="w-3.5 h-3.5" /> Descargar
                </button>
              </div>
            )}
          </div>

        </div>

      </div>

    </div>
  );
};
