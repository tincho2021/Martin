import React, { useState } from 'react';
import { StationConfig, HardwareProduct } from '../types';
import { Cpu, CheckCircle2, ArrowRight, ShieldCheck, Phone, Send, Wrench, Layers, Radio, Truck } from 'lucide-react';

interface ConfiguratorProps {
  preselectedProduct?: HardwareProduct | null;
  onClose?: () => void;
}

export const StationConfigurator: React.FC<ConfiguratorProps> = ({ preselectedProduct, onClose }) => {
  const [step, setStep] = useState<number>(1);
  const [config, setConfig] = useState<StationConfig>({
    stationType: 'estacion_servicio',
    tanksCount: 4,
    dispensersCount: 2,
    hosesCount: 4,
    rfidVehiclesCount: 30,
    dispenserBrand: 'Gilbarco Veeder-Root',
    needsCloudSync: true,
    needsSecretariaEnergiaRes1102: true,
  });

  const [contactInfo, setContactInfo] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    location: 'Buenos Aires, Argentina'
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const dispenserBrandsList = [
    'Gilbarco Veeder-Root',
    'Wayne Dresser',
    'Tokheim',
    'Bennett',
    'Tatsuno',
    'Surtidores Mecánicos / Industriales',
    'Otras Marcas / Mixto'
  ];

  // Calculate estimated hardware package items based on config
  const estimatedPackage = {
    consolesCount: 1,
    probesCount: config.tanksCount,
    controllersCount: Math.ceil(config.dispensersCount / 8),
    rfidTagsCount: config.rfidVehiclesCount,
  };

  const handleSendWhatsapp = () => {
    const text = `Hola PUMP.TEC! Me gustaría cotizar un equipamiento para mi estación:
- Tipo: ${config.stationType.toUpperCase()}
- Tanques: ${config.tanksCount}
- Surtidores: ${config.dispensersCount} (${config.hosesCount} mangueras)
- Marca Surtidores: ${config.dispenserBrand}
- Tags RFID Flotas: ${config.rfidVehiclesCount} unidades
- Nombre: ${contactInfo.name || 'Cliente'} (${contactInfo.company || 'Empresa'})
- Teléfono: ${contactInfo.phone}`;

    const url = `https://wa.me/5491152789000?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  return (
    <div id="configurator" className="aero-glass rounded-2xl border border-white/60 p-6 sm:p-8 space-y-6 shadow-xl relative backdrop-blur-xl">

      {/* Header */}
      <div className="flex justify-between items-start pb-4 border-b border-white/15">
        <div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-slate-900/80 border border-cyan-500/40 text-cyan-300 text-xs font-bold shadow-sm backdrop-blur-md">
            <Wrench className="w-3.5 h-3.5 text-cyan-400" />
            Configurador de Equipamiento PUMP.TEC
          </div>
          <h3 className="text-2xl font-black text-white mt-2">
            Diseñe la Solución a Medida para su Estación
          </h3>
          <p className="text-slate-200 text-xs sm:text-sm mt-1 font-semibold">
            Responda 4 sencillas preguntas y obtenga un presupuesto preliminar instantáneo
          </p>
        </div>

        {onClose && (
          <button onClick={onClose} className="p-2 bg-slate-800/80 hover:bg-slate-700 text-white font-bold rounded-xl border border-white/20 shadow-sm cursor-pointer">
            ✕
          </button>
        )}
      </div>

      {/* Step Indicator */}
      <div className="flex justify-between items-center text-xs font-bold text-slate-300 border-b border-white/15 pb-3">
        <span className={step >= 1 ? 'text-emerald-400 font-black' : ''}>1. Tipo de Operación</span>
        <span className={step >= 2 ? 'text-emerald-400 font-black' : ''}>2. Tanques & Telemedición</span>
        <span className={step >= 3 ? 'text-emerald-400 font-black' : ''}>3. Surtidores & RFID</span>
        <span className={step >= 4 ? 'text-emerald-400 font-black' : ''}>4. Presupuesto & Contacto</span>
      </div>

      {!isSubmitted ? (
        <div className="space-y-6">

          {/* STEP 1: Station Type */}
          {step === 1 && (
            <div className="space-y-4">
              <h4 className="text-sm font-black text-white uppercase tracking-wider">
                Seleccione el Tipo de Aplicación / Instalación:
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  {
                    id: 'estacion_servicio',
                    title: 'Estación de Servicio Comercial',
                    desc: 'E/S Blancas o Embanderadas (YPF, Shell, Axion, Puma). Telemedición ATG + Controladores.',
                    icon: Radio
                  },
                  {
                    id: 'patio_carga_flotas',
                    title: 'Patio de Carga & Autoconsumo',
                    desc: 'Empresas de Logística, Colectivos o Transporte. Control estricto de choferes y RFID.',
                    icon: ShieldCheck
                  },
                  {
                    id: 'agro_campo',
                    title: 'Base Agrícola / Campo',
                    desc: 'Tanques aéreos/subterráneos para tractores, cosechadoras y mosquitos.',
                    icon: Layers
                  },
                  {
                    id: 'mineria_cisterna',
                    title: 'Minería & Cisternas Móviles',
                    desc: 'Camiones bowser de despacho en ruta, geocercas GPS y operación extrema.',
                    icon: Truck
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  const isSelected = config.stationType === item.id;
                  return (
                    <div
                      key={item.id}
                      onClick={() => setConfig({ ...config, stationType: item.id as any })}
                      className={`p-4 rounded-xl border transition-all cursor-pointer shadow-sm ${
                        isSelected
                          ? 'bg-emerald-500 text-slate-950 border-emerald-400 shadow-md ring-2 ring-emerald-400/40 font-black'
                          : 'bg-slate-900/80 border-white/20 text-slate-200 hover:bg-slate-800'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`p-2.5 rounded-lg ${isSelected ? 'bg-slate-950 text-emerald-400' : 'bg-slate-800 text-slate-300'}`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <div>
                          <h5 className={`text-sm font-black ${isSelected ? 'text-slate-950' : 'text-white'}`}>{item.title}</h5>
                          <p className={`text-xs mt-0.5 leading-relaxed font-semibold ${isSelected ? 'text-slate-900' : 'text-slate-300'}`}>{item.desc}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 2: Tanks Configuration */}
          {step === 2 && (
            <div className="space-y-4">
              <h4 className="text-sm font-black text-white uppercase tracking-wider">
                Configuración de Tanques & Telemedición ATG:
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-slate-200 mb-1.5">
                    Cantidad de Tanques Subterráneos / Aéreos:
                  </label>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setConfig({ ...config, tanksCount: Math.max(1, config.tanksCount - 1) })}
                      className="w-10 h-10 bg-slate-800 hover:bg-slate-700 text-white font-black rounded-xl shadow-sm border border-white/20"
                    >
                      -
                    </button>
                    <span className="text-2xl font-black text-emerald-300 font-mono w-12 text-center">
                      {config.tanksCount}
                    </span>
                    <button
                      onClick={() => setConfig({ ...config, tanksCount: Math.min(16, config.tanksCount + 1) })}
                      className="w-10 h-10 bg-slate-800 hover:bg-slate-700 text-white font-black rounded-xl shadow-sm border border-white/20"
                    >
                      +
                    </button>
                  </div>
                  <p className="text-[11px] text-slate-300 mt-2 font-medium">
                    Cada tanque incluirá 1 Sonda Magnetostrictiva PUMP.TEC Probe de precisión ±0.1mm.
                  </p>
                </div>

                <div className="space-y-3">
                  <label className="flex items-center gap-2 text-xs font-bold text-slate-200 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={config.needsSecretariaEnergiaRes1102}
                      onChange={(e) => setConfig({ ...config, needsSecretariaEnergiaRes1102: e.target.checked })}
                      className="rounded accent-emerald-500 w-4 h-4"
                    />
                    <span>Requiere Reporte Automático Res. 1102 / 404 para Secretaría de Energía</span>
                  </label>

                  <label className="flex items-center gap-2 text-xs font-bold text-slate-200 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={config.needsCloudSync}
                      onChange={(e) => setConfig({ ...config, needsCloudSync: e.target.checked })}
                      className="rounded accent-emerald-500 w-4 h-4"
                    />
                    <span>Requiere Conexión Nube 24/7 PUMP.Cloud (Alertas WhatsApp / Email)</span>
                  </label>
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: Dispensers & Fleet RFID */}
          {step === 3 && (
            <div className="space-y-4">
              <h4 className="text-sm font-black text-white uppercase tracking-wider">
                Configuración de Surtidores & Lector RFID de Flotas:
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-slate-200 mb-1">
                    Marca de Surtidores Existente o Proyectada:
                  </label>
                  <select
                    value={config.dispenserBrand}
                    onChange={(e) => setConfig({ ...config, dispenserBrand: e.target.value })}
                    className="w-full bg-slate-950/90 border border-white/20 rounded-xl px-3 py-2.5 text-xs font-bold text-cyan-300 focus:border-emerald-400 focus:outline-none shadow-sm"
                  >
                    {dispenserBrandsList.map((brand, i) => (
                      <option key={i} value={brand} className="bg-slate-900 text-white">{brand}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-200 mb-1">
                    Cantidad de Vehículos / Tags RFID Flota (Identifleet):
                  </label>
                  <input
                    type="number"
                    value={config.rfidVehiclesCount}
                    onChange={(e) => setConfig({ ...config, rfidVehiclesCount: Number(e.target.value) })}
                    className="w-full bg-slate-950/90 border border-white/20 rounded-xl px-3 py-2.5 text-xs font-mono font-bold text-cyan-300 focus:border-emerald-400 focus:outline-none shadow-sm"
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 4: Summary & Contact Form */}
          {step === 4 && (
            <div className="space-y-6">

              {/* Package Summary Box */}
              <div className="bg-slate-950/80 p-4 rounded-xl border border-white/15 space-y-3 text-xs shadow-sm">
                <h5 className="font-black text-emerald-300 uppercase tracking-wider flex items-center justify-between">
                  <span>Listado de Hardware Recomendado (BOM):</span>
                  <span className="font-mono text-slate-300">Presupuesto Estimado Generado</span>
                </h5>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center pt-2">
                  <div className="bg-slate-900 p-2.5 rounded-lg border border-white/15">
                    <p className="text-slate-300 font-bold">Consola ATG</p>
                    <p className="text-base font-black text-white font-mono">{estimatedPackage.consolesCount}x ATG-5000</p>
                  </div>
                  <div className="bg-slate-900 p-2.5 rounded-lg border border-white/15">
                    <p className="text-slate-300 font-bold">Sondas Tanque</p>
                    <p className="text-base font-black text-emerald-300 font-mono">{estimatedPackage.probesCount}x PUMP.Probes</p>
                  </div>
                  <div className="bg-slate-900 p-2.5 rounded-lg border border-white/15">
                    <p className="text-slate-300 font-bold">Control Surtidores</p>
                    <p className="text-base font-black text-cyan-300 font-mono">{estimatedPackage.controllersCount}x PUMP.TEC Box-X</p>
                  </div>
                  <div className="bg-slate-900 p-2.5 rounded-lg border border-white/15">
                    <p className="text-slate-300 font-bold">Tags RFID Flota</p>
                    <p className="text-base font-black text-purple-300 font-mono">{estimatedPackage.rfidTagsCount}x Anillos</p>
                  </div>
                </div>
              </div>

              {/* Contact Inputs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block text-slate-200 font-bold mb-1">Nombre y Apellido</label>
                  <input
                    type="text"
                    required
                    value={contactInfo.name}
                    onChange={(e) => setContactInfo({ ...contactInfo, name: e.target.value })}
                    placeholder="Ej. Martin Rodríguez"
                    className="w-full bg-slate-950/90 border border-white/20 rounded-xl px-3 py-2.5 text-white font-bold focus:border-emerald-400 focus:outline-none shadow-sm"
                  />
                </div>

                <div>
                  <label className="block text-slate-200 font-bold mb-1">Empresa / Razón Social</label>
                  <input
                    type="text"
                    required
                    value={contactInfo.company}
                    onChange={(e) => setContactInfo({ ...contactInfo, company: e.target.value })}
                    placeholder="Ej. Estación Servipetro SRL"
                    className="w-full bg-slate-950/90 border border-white/20 rounded-xl px-3 py-2.5 text-white font-bold focus:border-emerald-400 focus:outline-none shadow-sm"
                  />
                </div>

                <div>
                  <label className="block text-slate-200 font-bold mb-1">Correo Electrónico</label>
                  <input
                    type="email"
                    required
                    value={contactInfo.email}
                    onChange={(e) => setContactInfo({ ...contactInfo, email: e.target.value })}
                    placeholder="ejemplo@empresa.com"
                    className="w-full bg-slate-950/90 border border-white/20 rounded-xl px-3 py-2.5 text-white font-bold focus:border-emerald-400 focus:outline-none shadow-sm"
                  />
                </div>

                <div>
                  <label className="block text-slate-200 font-bold mb-1">Teléfono / WhatsApp</label>
                  <input
                    type="tel"
                    required
                    value={contactInfo.phone}
                    onChange={(e) => setContactInfo({ ...contactInfo, phone: e.target.value })}
                    placeholder="+54 9 11 5000-0000"
                    className="w-full bg-slate-950/90 border border-white/20 rounded-xl px-3 py-2.5 text-white font-bold focus:border-emerald-400 focus:outline-none shadow-sm"
                  />
                </div>
              </div>

            </div>
          )}

          {/* Wizard Buttons Footer */}
          <div className="flex justify-between items-center pt-4 border-t border-white/15">
            {step > 1 ? (
              <button
                onClick={() => setStep(step - 1)}
                className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-xl text-xs cursor-pointer shadow-sm border border-white/20"
              >
                Anterior
              </button>
            ) : <div></div>}

            {step < 4 ? (
              <button
                onClick={() => setStep(step + 1)}
                className="px-6 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black rounded-xl text-xs transition-all shadow-md flex items-center gap-1.5 cursor-pointer"
              >
                <span>Siguiente Paso</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <div className="flex items-center gap-3">
                <button
                  onClick={handleSendWhatsapp}
                  className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-black rounded-xl text-xs shadow-lg flex items-center gap-2 cursor-pointer"
                >
                  <Phone className="w-4 h-4" />
                  <span>Enviar por WhatsApp</span>
                </button>

                <button
                  onClick={() => setIsSubmitted(true)}
                  className="px-5 py-2.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black rounded-xl text-xs shadow-lg flex items-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Solicitar Propuesta Oficial</span>
                </button>
              </div>
            )}
          </div>

        </div>
      ) : (
        /* Submission Success Message */
        <div className="bg-slate-950/90 p-8 rounded-xl border border-emerald-500 text-center space-y-4 shadow-sm">
          <div className="w-12 h-12 bg-emerald-950 text-emerald-300 rounded-full flex items-center justify-center mx-auto border border-emerald-400">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <h4 className="text-xl font-black text-white">¡Solicitud de Cotización Recibida!</h4>
          <p className="text-xs text-slate-200 max-w-md mx-auto leading-relaxed font-semibold">
            Gracias {contactInfo.name || 'por comunicarse'}. Un Ingeniero Especialista de PUMP.TEC revisará su requerimiento para {contactInfo.company || 'su empresa'} y le enviará la propuesta técnica y comercial dentro de las próximas 2 horas.
          </p>
          <button
            onClick={() => {
              setIsSubmitted(false);
              setStep(1);
            }}
            className="px-6 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold rounded-xl shadow-sm font-black"
          >
            Realizar Otra Cotización
          </button>
        </div>
      )}

    </div>
  );
};
