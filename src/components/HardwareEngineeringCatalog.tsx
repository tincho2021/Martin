import React, { useState } from 'react';
import { HARDWARE_PRODUCTS } from '../data/hardwareCatalog';
import { HardwareProduct } from '../types';
import { Cpu, CheckCircle2, ShieldCheck, Zap, ArrowRight, X, ExternalLink, Layers, Radio, Truck } from 'lucide-react';
import { Floating3DCube, Floating3DOctahedron, Floating3DHexPrism } from './Geometric3DAccents';

interface CatalogProps {
  onSelectProductForQuote: (product: HardwareProduct) => void;
}

export const HardwareEngineeringCatalog: React.FC<CatalogProps> = ({ onSelectProductForQuote }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeModalProduct, setActiveModalProduct] = useState<HardwareProduct | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const handleImageError = (productId: string) => {
    setFailedImages(prev => ({ ...prev, [productId]: true }));
  };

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
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/80 border border-cyan-500/40 text-cyan-300 text-xs font-bold shadow-sm backdrop-blur-md">
          <Cpu className="w-3.5 h-3.5 text-cyan-400" />
          Hardware de Alta Precisión & Automatización IoT
        </div>
        <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
          Catálogo Técnico Integrado
        </h2>
        <p className="text-slate-200 text-sm sm:text-base leading-relaxed font-medium">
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
                  : 'bg-slate-900/80 text-slate-200 hover:text-white hover:bg-slate-800 border border-white/20 shadow-sm'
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
            className="group relative aero-glass rounded-2xl border border-white/20 hover:border-cyan-400/80 transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-xl hover:shadow-[0_12px_45px_rgba(6,182,212,0.35)] aero-3d-bevel"
          >
            {/* 3D Geometric Corner Bracket Accents */}
            <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-cyan-400 z-20 pointer-events-none"></div>
            <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-emerald-400 z-20 pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-purple-400 z-20 pointer-events-none"></div>
            <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-cyan-400 z-20 pointer-events-none"></div>

            <div>
              {/* Product Image Header with Glossy Lens Reflection & Fuel Equipment Telemetry Overlay */}
              <div className="relative h-56 w-full bg-slate-950 overflow-hidden border-b border-white/20">
                {!failedImages[product.id] ? (
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    onError={() => handleImageError(product.id)}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-85 group-hover:opacity-100"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex flex-col items-center justify-center p-4 relative overflow-hidden">
                    {/* Tech Schematic Visual Fallback */}
                    <div className="absolute inset-0 bg-[radial-gradient(#06b6d4_1px,transparent_1px)] [background-size:16px_16px] opacity-20"></div>
                    <div className="w-20 h-20 rounded-2xl bg-slate-900/90 border border-cyan-500/50 flex items-center justify-center shadow-[0_0_20px_rgba(6,182,212,0.3)] z-10">
                      <Layers className="w-10 h-10 text-cyan-400 animate-pulse" />
                    </div>
                    <span className="text-[10px] font-mono font-bold text-cyan-300 mt-2 z-10 bg-slate-950/80 px-2 py-0.5 rounded border border-cyan-500/30">
                      HARDWARE PUMP.TEC PRO
                    </span>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent pointer-events-none"></div>
                <div className="absolute inset-0 aero-gloss opacity-20 pointer-events-none"></div>

                {/* Technical Product Badge Overlay */}
                <div className="absolute top-3 left-3 flex flex-col gap-1.5 items-start">
                  {product.isFlagship && (
                    <span className="bg-gradient-to-r from-emerald-400 to-teal-400 text-slate-950 text-[10px] font-black px-2.5 py-0.5 rounded-md shadow-lg uppercase tracking-wider border border-white/60">
                      EQUIPO INSIGNIA
                    </span>
                  )}
                  <span className="bg-slate-950/80 text-cyan-300 font-mono text-[10px] font-bold px-2 py-0.5 rounded border border-cyan-400/40 backdrop-blur-md shadow-md flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                    {product.category === 'atg_telemedicion' && 'PUMP.TEC ATG PROBE ±0.1mm'}
                    {product.category === 'control_surtidores' && 'PROTOCOL LOOP 20mA / RS-485'}
                    {product.category === 'rfid_flotas' && 'IDENTIFLEET RFID 13.56MHz'}
                    {product.category === 'telemetria_movil' && 'CISTERNA 4G + GPS SATELLITE'}
                    {product.category === 'software_cloud' && 'PUMP.CLOUD REST API 24/7'}
                  </span>
                </div>

                {/* Bottom Spec Pill Bar on Image */}
                <div className="absolute bottom-2 left-3 right-3 flex justify-between items-center text-[10px] font-mono font-bold text-slate-200 bg-slate-900/80 backdrop-blur-md px-2.5 py-1 rounded-lg border border-white/10">
                  <span className="text-cyan-300 truncate">{product.specs[0]?.label}: {product.specs[0]?.value}</span>
                  <span className="text-emerald-400 shrink-0 font-black">100% OK</span>
                </div>
              </div>

              {/* Product Title & Tagline */}
              <div className="p-6 space-y-3">
                <div>
                  <span className="text-[10px] font-mono font-black text-cyan-300 uppercase tracking-widest bg-cyan-950/80 px-2 py-0.5 rounded border border-cyan-500/40 shadow-sm">
                    {product.category.replace('_', ' ')}
                  </span>
                  <h3 className="text-xl font-black text-white group-hover:text-cyan-300 transition-colors mt-2">
                    {product.name}
                  </h3>
                  <p className="text-xs text-emerald-400 font-bold mt-1">
                    {product.tagline}
                  </p>
                </div>

                <p className="text-xs text-slate-200 leading-relaxed line-clamp-3 font-medium">
                  {product.description}
                </p>

                {/* Key Features Bullets */}
                <ul className="space-y-1.5 pt-3 border-t border-white/15">
                  {product.features.slice(0, 3).map((feat, i) => (
                    <li key={i} className="text-[11px] text-slate-200 font-semibold flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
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
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xl flex items-center justify-center p-4 overflow-y-auto">
          <div className="aero-window max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 space-y-6 shadow-2xl relative backdrop-blur-2xl">

            {/* Modal Header */}
            <div className="flex justify-between items-start pb-4 border-b border-white/15">
              <div>
                <span className="text-[10px] font-mono text-cyan-300 uppercase font-black tracking-widest bg-cyan-950/80 px-2 py-0.5 rounded border border-cyan-500/40 shadow-sm">
                  FICHA TÉCNICA Y ESPECIFICACIONES
                </span>
                <h3 className="text-2xl font-black text-white mt-2">{activeModalProduct.name}</h3>
                <p className="text-xs text-emerald-400 font-bold">{activeModalProduct.tagline}</p>
              </div>

              <button
                onClick={() => setActiveModalProduct(null)}
                className="p-2 bg-slate-800/80 hover:bg-slate-700/80 text-slate-200 rounded-xl border border-white/20 cursor-pointer backdrop-blur-md"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Description */}
            <p className="text-sm text-slate-200 font-medium leading-relaxed">
              {activeModalProduct.description}
            </p>

            {/* Technical Specs Table */}
            <div className="space-y-2">
              <h4 className="text-xs font-black text-white uppercase tracking-wider">
                Especificaciones Técnicas
              </h4>
              <div className="bg-slate-950/80 rounded-xl border border-white/15 overflow-hidden divide-y divide-white/10 text-xs shadow-sm">
                {activeModalProduct.specs.map((s, idx) => (
                  <div key={idx} className="p-3 flex justify-between">
                    <span className="text-slate-300 font-bold">{s.label}:</span>
                    <span className="text-cyan-300 font-mono font-black">{s.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Market Feature Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="bg-emerald-950/60 border border-emerald-500/40 p-3.5 rounded-xl space-y-1 shadow-sm">
                <p className="font-black text-emerald-300 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" /> Ventaja Telemedición Desitec
                </p>
                <p className="text-slate-200 font-medium">{activeModalProduct.desitecFeatureHighlight}</p>
              </div>

              <div className="bg-cyan-950/60 border border-cyan-500/40 p-3.5 rounded-xl space-y-1 shadow-sm">
                <p className="font-black text-cyan-300 flex items-center gap-1.5">
                  <Radio className="w-4 h-4 text-cyan-400" /> Ventaja Control Pump Control
                </p>
                <p className="text-slate-200 font-medium">{activeModalProduct.pumpControlFeatureHighlight}</p>
              </div>
            </div>

            {/* Compatibilities */}
            <div className="space-y-1.5">
              <p className="text-xs text-white font-black">Marcas & Protocolos Compatibles:</p>
              <div className="flex flex-wrap gap-2">
                {activeModalProduct.compatibilities.map((c, i) => (
                  <span key={i} className="bg-slate-900 text-slate-100 border border-white/20 px-2.5 py-1 rounded-md text-xs font-mono font-bold shadow-sm">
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
