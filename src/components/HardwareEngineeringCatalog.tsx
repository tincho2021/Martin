import React, { useState } from 'react';
import { HARDWARE_PRODUCTS } from '../data/hardwareCatalog';
import { HardwareProduct } from '../types';
import { Cpu, CheckCircle2, ShieldCheck, Zap, ArrowRight, X, ExternalLink, Layers, Radio, Truck } from 'lucide-react';

interface CatalogProps {
  onSelectProductForQuote: (product: HardwareProduct) => void;
}

export const HardwareEngineeringCatalog: React.FC<CatalogProps> = ({ onSelectProductForQuote }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeModalProduct, setActiveModalProduct] = useState<HardwareProduct | null>(null);

  const filteredProducts = HARDWARE_PRODUCTS.filter(p => {
    if (selectedCategory === 'all') return true;
    return p.category === selectedCategory;
  });

  const categoryTabs = [
    { id: 'all', label: 'Todo el Catálogo', icon: Cpu },
    { id: 'atg_telemedicion', label: 'Telemedición (ATG & Sondas)', icon: Layers },
    { id: 'control_surtidores', label: 'Controladores de Surtidor', icon: Radio },
    { id: 'rfid_flotas', label: 'Identificación RFID Flotas', icon: ShieldCheck },
    { id: 'telemetria_movil', label: 'Cisternas Móviles & Agro', icon: Truck },
    { id: 'software_cloud', label: 'Plataforma PetroCloud', icon: Zap },
  ];

  return (
    <div id="catalog" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">

      {/* Catalog Section Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/10 border border-cyan-600/40 text-cyan-900 text-xs font-bold shadow-sm backdrop-blur-md">
          <Cpu className="w-3.5 h-3.5 text-cyan-700" />
          Hardware de Alta Precisión & Automatización IoT
        </div>
        <h2 className="text-3xl sm:text-4xl font-black text-slate-950 tracking-tight">
          Catálogo Técnico Integrado
        </h2>
        <p className="text-slate-800 text-sm sm:text-base leading-relaxed font-medium">
          Diseñado para resistir ambientes industriales severos. Compatibilidad garantizada con el 100% de las marcas de surtidores, tanques subterráneos y software ERP del mercado.
        </p>
      </div>

      {/* Category Tabs Bar */}
      <div className="flex items-center justify-center gap-2 overflow-x-auto pb-2">
        {categoryTabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = selectedCategory === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setSelectedCategory(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-extrabold whitespace-nowrap transition-all cursor-pointer backdrop-blur-md ${
                isActive
                  ? 'aero-gloss-btn text-slate-950 shadow-md'
                  : 'aero-glass text-slate-900 hover:text-black hover:bg-white/90 border border-white/60 shadow-sm'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Product Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pt-4">
        {filteredProducts.map((product) => (
          <div
            key={product.id}
            className="group aero-glass rounded-2xl border border-white/60 hover:border-cyan-500/80 transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-xl hover:shadow-[0_12px_40px_rgba(6,182,212,0.3)]"
          >
            <div>
              {/* Product Image Header with Glossy Lens Reflection */}
              <div className="relative h-52 w-full bg-slate-950/80 overflow-hidden border-b border-white/20">
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent"></div>
                <div className="absolute inset-0 aero-gloss opacity-25 pointer-events-none"></div>

                {product.isFlagship && (
                  <span className="absolute top-3 left-3 bg-gradient-to-r from-emerald-400 to-teal-400 text-slate-950 text-[10px] font-black px-3 py-1 rounded-lg shadow-lg uppercase tracking-wider border border-white/60">
                    EQUIPO INSIGNIA
                  </span>
                )}
              </div>

              {/* Product Title & Tagline */}
              <div className="p-6 space-y-3">
                <div>
                  <span className="text-[10px] font-mono font-black text-cyan-950 uppercase tracking-widest bg-cyan-200/80 px-2 py-0.5 rounded border border-cyan-400/50 shadow-sm">
                    {product.category.replace('_', ' ')}
                  </span>
                  <h3 className="text-xl font-black text-slate-950 group-hover:text-cyan-800 transition-colors mt-2">
                    {product.name}
                  </h3>
                  <p className="text-xs text-emerald-800 font-bold mt-1">
                    {product.tagline}
                  </p>
                </div>

                <p className="text-xs text-slate-800 leading-relaxed line-clamp-3 font-medium">
                  {product.description}
                </p>

                {/* Key Features Bullets */}
                <ul className="space-y-1.5 pt-3 border-t border-slate-900/15">
                  {product.features.slice(0, 3).map((feat, i) => (
                    <li key={i} className="text-[11px] text-slate-900 font-semibold flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Action Footer */}
            <div className="p-6 pt-0 space-y-3">
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => setActiveModalProduct(product)}
                  className="w-full bg-slate-800/80 hover:bg-slate-700/80 text-slate-200 font-semibold py-2.5 rounded-xl text-xs border border-white/20 transition-all cursor-pointer flex items-center justify-center gap-1.5 backdrop-blur-md"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-slate-300" />
                  <span>Ver Ficha</span>
                </button>

                <button
                  onClick={() => onSelectProductForQuote(product)}
                  className="w-full aero-gloss-btn text-slate-950 font-black py-2.5 rounded-xl text-xs transition-all shadow-md cursor-pointer flex items-center justify-center gap-1"
                >
                  <span>Cotizar</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

          </div>
        ))}
      </div>

      {/* Tech Specification Modal */}
      {activeModalProduct && (
        <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xl flex items-center justify-center p-4 overflow-y-auto">
          <div className="aero-window max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 space-y-6 shadow-2xl relative backdrop-blur-2xl">

            {/* Modal Header */}
            <div className="flex justify-between items-start pb-4 border-b border-slate-900/15">
              <div>
                <span className="text-[10px] font-mono text-cyan-950 uppercase font-black tracking-widest bg-cyan-200 px-2 py-0.5 rounded border border-cyan-400/50 shadow-sm">
                  FICHA TÉCNICA Y ESPECIFICACIONES
                </span>
                <h3 className="text-2xl font-black text-slate-950 mt-2">{activeModalProduct.name}</h3>
                <p className="text-xs text-emerald-800 font-bold">{activeModalProduct.tagline}</p>
              </div>

              <button
                onClick={() => setActiveModalProduct(null)}
                className="p-2 bg-slate-200/80 hover:bg-slate-300/80 text-slate-800 hover:text-black rounded-xl border border-white/60 cursor-pointer backdrop-blur-md"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Description */}
            <p className="text-sm text-slate-900 font-medium leading-relaxed">
              {activeModalProduct.description}
            </p>

            {/* Technical Specs Table */}
            <div className="space-y-2">
              <h4 className="text-xs font-black text-slate-950 uppercase tracking-wider">
                Especificaciones Técnicas
              </h4>
              <div className="bg-white/80 rounded-xl border border-slate-300 overflow-hidden divide-y divide-slate-200 text-xs shadow-sm">
                {activeModalProduct.specs.map((s, idx) => (
                  <div key={idx} className="p-3 flex justify-between">
                    <span className="text-slate-800 font-bold">{s.label}:</span>
                    <span className="text-slate-950 font-mono font-black">{s.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Market Feature Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="bg-emerald-100/80 border border-emerald-300 p-3.5 rounded-xl space-y-1 shadow-sm">
                <p className="font-black text-emerald-950 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-700" /> Ventaja Telemedición Desitec
                </p>
                <p className="text-slate-900 font-medium">{activeModalProduct.desitecFeatureHighlight}</p>
              </div>

              <div className="bg-cyan-100/80 border border-cyan-300 p-3.5 rounded-xl space-y-1 shadow-sm">
                <p className="font-black text-cyan-950 flex items-center gap-1.5">
                  <Radio className="w-4 h-4 text-cyan-700" /> Ventaja Control Pump Control
                </p>
                <p className="text-slate-900 font-medium">{activeModalProduct.pumpControlFeatureHighlight}</p>
              </div>
            </div>

            {/* Compatibilities */}
            <div className="space-y-1.5">
              <p className="text-xs text-slate-950 font-black">Marcas & Protocolos Compatibles:</p>
              <div className="flex flex-wrap gap-2">
                {activeModalProduct.compatibilities.map((c, i) => (
                  <span key={i} className="bg-white text-slate-950 border border-slate-300 px-2.5 py-1 rounded-md text-xs font-mono font-bold shadow-sm">
                    {c}
                  </span>
                ))}
              </div>
            </div>

            {/* Modal Actions */}
            <div className="pt-4 border-t border-slate-800 flex justify-end gap-3">
              <button
                onClick={() => setActiveModalProduct(null)}
                className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-medium"
              >
                Cerrar
              </button>

              <button
                onClick={() => {
                  const prod = activeModalProduct;
                  setActiveModalProduct(null);
                  onSelectProductForQuote(prod);
                }}
                className="px-6 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl text-xs shadow-lg flex items-center gap-2"
              >
                <span>Solicitar Cotización de este Equipo</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
