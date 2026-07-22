/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { LiveStationSimulator } from './components/LiveStationSimulator';
import { HardwareEngineeringCatalog } from './components/HardwareEngineeringCatalog';
import { ComparisonTable } from './components/ComparisonTable';
import { RoiCalculator } from './components/RoiCalculator';
import { ComplianceSirSection } from './components/ComplianceSirSection';
import { PetroAiCopilot } from './components/PetroAiCopilot';
import { StationConfigurator } from './components/StationConfigurator';
import { Footer } from './components/Footer';
import { HardwareProduct } from './types';
import { X } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('simulator');
  const [showAiCopilotModal, setShowAiCopilotModal] = useState<boolean>(false);
  const [showConfiguratorModal, setShowConfiguratorModal] = useState<boolean>(false);
  const [quoteProduct, setQuoteProduct] = useState<HardwareProduct | null>(null);

  const handleSelectProductForQuote = (product: HardwareProduct) => {
    setQuoteProduct(product);
    setShowConfiguratorModal(true);
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-sky-600 via-sky-900 to-slate-950 text-slate-100 font-sans selection:bg-cyan-300 selection:text-slate-950 relative overflow-x-hidden">
      
      {/* Windows Aero / Frutiger Aero Vivid Crystal Glass Wallpaper Background with Industrial High-Tech Image */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {/* High-Resolution Enterprise Industrial Service Station Wallpaper Layer */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-25 scale-105 filter blur-[2px] transition-all duration-1000 mix-blend-overlay"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=2000')`
          }}
        ></div>

        {/* Bright Aero Sunburst / Top Sky Flare */}
        <div className="absolute top-[-20%] left-[20%] w-[1000px] h-[600px] rounded-full bg-gradient-to-b from-cyan-300/50 via-sky-400/30 to-transparent blur-[90px]"></div>

        {/* Sky Cyan Glowing Orb */}
        <div className="absolute top-[5%] left-[-10%] w-[850px] h-[850px] rounded-full bg-gradient-to-br from-cyan-400/40 via-teal-400/25 to-transparent blur-[120px] animate-pulse"></div>

        {/* Emerald Crystal Wave */}
        <div className="absolute top-[35%] right-[-10%] w-[900px] h-[900px] rounded-full bg-gradient-to-bl from-emerald-400/35 via-teal-500/25 to-transparent blur-[140px]"></div>

        {/* Royal Aqua Aero Orb */}
        <div className="absolute bottom-[-10%] left-[10%] w-[1000px] h-[1000px] rounded-full bg-gradient-to-tr from-blue-500/40 via-cyan-500/30 to-transparent blur-[160px]"></div>
        
        {/* Frutiger Aero Glossy Diagonal Light Beams */}
        <div className="absolute top-[-10%] left-1/3 w-[600px] h-[1200px] bg-gradient-to-b from-white/30 via-cyan-200/20 to-transparent transform -rotate-45 blur-xl pointer-events-none"></div>
        <div className="absolute top-[20%] right-1/3 w-[500px] h-[1000px] bg-gradient-to-b from-emerald-200/25 via-teal-300/15 to-transparent transform -rotate-35 blur-xl pointer-events-none"></div>

        {/* Translucent Aero Glass Grid & Caustics Effect */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#e0f2fe33_1px,transparent_1px),linear-gradient(to_bottom,#e0f2fe33_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-75"></div>
      </div>

      {/* Top Main Navigation Header */}
      <div className="relative z-20">
        <Header
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          onOpenAiCopilot={() => setShowAiCopilotModal(true)}
          onOpenConfigurator={() => setShowConfiguratorModal(true)}
        />
      </div>

      {/* Main Landing Hero Section */}
      <div className="relative z-10">
        <HeroSection
          onStartDemo={() => {
            setActiveTab('simulator');
            const simEl = document.getElementById('simulator');
            simEl?.scrollIntoView({ behavior: 'smooth' });
          }}
          onOpenConfigurator={() => setShowConfiguratorModal(true)}
          onOpenAiCopilot={() => setShowAiCopilotModal(true)}
        />
      </div>

      {/* Content Area Rendering Selected View / Scroll Sections */}
      <main className="space-y-16 pb-16 relative z-10 pt-6">
        
        {/* Interactive Station & Telemetry Simulator */}
        <section className={activeTab === 'simulator' ? 'block' : 'hidden lg:block'}>
          <LiveStationSimulator />
        </section>

        {/* Integrated Hardware Engineering Catalog */}
        <section className={activeTab === 'catalog' ? 'block' : 'hidden lg:block'}>
          <HardwareEngineeringCatalog
            onSelectProductForQuote={handleSelectProductForQuote}
          />
        </section>

        {/* Market Comparison Table vs Desitec & Pump Control */}
        <section className={activeTab === 'comparison' ? 'block' : 'hidden lg:block'}>
          <ComparisonTable />
        </section>

        {/* Financial ROI Calculator */}
        <section className={activeTab === 'calculator' ? 'block' : 'hidden lg:block'}>
          <RoiCalculator />
        </section>

        {/* Compliance & SIR Section */}
        <section className={activeTab === 'compliance' ? 'block' : 'hidden lg:block'}>
          <ComplianceSirSection />
        </section>

        {/* Embedded Station Configurator Wizard Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <StationConfigurator preselectedProduct={quoteProduct} />
        </section>

      </main>

      {/* AI Copilot Drawer / Modal Overlay */}
      {showAiCopilotModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xl flex items-center justify-center p-4">
          <div className="max-w-3xl w-full animate-in fade-in zoom-in-95 duration-200">
            <PetroAiCopilot onClose={() => setShowAiCopilotModal(false)} />
          </div>
        </div>
      )}

      {/* Station Configurator Standalone Modal Overlay */}
      {showConfiguratorModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xl flex items-center justify-center p-4 overflow-y-auto">
          <div className="max-w-3xl w-full max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in-95 duration-200">
            <StationConfigurator
              preselectedProduct={quoteProduct}
              onClose={() => {
                setShowConfiguratorModal(false);
                setQuoteProduct(null);
              }}
            />
          </div>
        </div>
      )}

      {/* Global Corporate Footer */}
      <div className="relative z-10">
        <Footer
          setActiveTab={setActiveTab}
          onOpenConfigurator={() => setShowConfiguratorModal(true)}
        />
      </div>

    </div>
  );
}
