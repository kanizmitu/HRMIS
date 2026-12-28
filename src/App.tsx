/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { DashboardPreview } from './components/DashboardPreview';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { LandingSections } from './components/LandingSections';
import { LifecycleSection } from './components/LifecycleSection';
import { DemoModal, LegalModal, LoginModal } from './components/Modals';
import { ModuleDetailView } from './components/ModuleDetailView';
import { OverviewAndModules } from './components/OverviewAndModules';
import type { HRModule } from './data/hrmisData';

export default function App() {
  const [activeModule, setActiveModule] = useState<HRModule | null>(null);
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [demoModule, setDemoModule] = useState<string | undefined>(undefined);
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [legalType, setLegalType] = useState<'privacy' | 'terms' | null>(null);

  const openDemo = (preselectedModule?: string) => {
    setDemoModule(preselectedModule);
    setDemoModalOpen(true);
  };

  const handleSelectModule = (module: HRModule) => {
    setActiveModule(module);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateSection = (sectionId: string) => {
    if (sectionId === 'home') {
      setActiveModule(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (activeModule) {
      setActiveModule(null);
      window.setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body antialiased">
      <Header
        activeModule={activeModule}
        onSelectModule={handleSelectModule}
        onOpenDemo={openDemo}
        onOpenLogin={() => setLoginModalOpen(true)}
        onNavigateSection={handleNavigateSection}
      />

      <main id="home" className="flex-1">
        {activeModule ? (
          <ModuleDetailView
            module={activeModule}
            onBack={() => handleNavigateSection('modules-grid')}
            onSelectModule={handleSelectModule}
            onOpenDemo={openDemo}
          />
        ) : (
          <>
            <Hero
              onOpenDemo={() => openDemo()}
              onExplore={() => handleNavigateSection('overview')}
              onInspectWorkspace={() => handleNavigateSection('workspace-preview')}
            />
            <OverviewAndModules onSelectModule={handleSelectModule} />
            <LifecycleSection onSelectModule={handleSelectModule} />
            <DashboardPreview />
            <LandingSections onOpenDemo={openDemo} />
          </>
        )}
      </main>

      <Footer
        onSelectModule={handleSelectModule}
        onNavigateSection={handleNavigateSection}
        onOpenDemo={() => openDemo()}
        onOpenLogin={() => setLoginModalOpen(true)}
        onOpenLegal={(type) => setLegalType(type)}
      />

      <DemoModal
        open={demoModalOpen}
        preselectedModule={demoModule}
        onClose={() => setDemoModalOpen(false)}
      />
      <LoginModal
        open={loginModalOpen}
        onClose={() => setLoginModalOpen(false)}
        onLaunchPreview={() => handleNavigateSection('workspace-preview')}
      />
      <LegalModal type={legalType} onClose={() => setLegalType(null)} />
    </div>
  );
}
