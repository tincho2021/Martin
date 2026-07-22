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
import { TechVideoBackground } from './components/TechVideoBackground';
import { HardwareProduct } from './types';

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
    <div className="min-h-screen text-slate-100 font-sans selection:bg-cyan-300 selection:text-slate-950 relative overflow-x-hidden">
      
      {/* Permanent LoRaWAN Network & Microchips Background */}
      <TechVideoBackground
        selectedVideoIndex={0}
        isVideoEnabled={true}
        isPlaying={true}
      />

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
