import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import { HR_MODULES, MODULE_CATEGORIES, type HRModule } from '../data/hrmisData';
import { ICON_MAP } from './Icons';

interface HeaderProps {
  onSelectModule: (module: HRModule) => void;
  onOpenDemo: (preselectedModule?: string) => void;
  onOpenLogin: () => void;
  onNavigateSection: (sectionId: string) => void;
  activeModule: HRModule | null;
}

const NAV_LINKS = [
  { label: 'Why HRMIS', id: 'why-hrmis' },
  { label: 'Integrations', id: 'integrations' },
  { label: 'Resources', id: 'resources' },
  { label: 'Pricing', id: 'pricing' },
  { label: 'About OrangeBD', id: 'about' },
  { label: 'Contact', id: 'contact' },
];

export function Header({
  onSelectModule,
  onOpenDemo,
  onOpenLogin,
  onNavigateSection,
  activeModule,
}: HeaderProps) {
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const megaRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        megaOpen &&
        megaRef.current &&
        !megaRef.current.contains(event.target as Node) &&
        triggerRef.current &&
        !triggerRef.current.contains(event.target as Node)
      ) {
        setMegaOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMegaOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [megaOpen]);

  const handleNavClick = (sectionId: string) => {
    setMegaOpen(false);
    setMobileOpen(false);
    onNavigateSection(sectionId);
  };

  const handleModuleClick = (mod: HRModule) => {
    setMegaOpen(false);
    setMobileOpen(false);
    onSelectModule(mod);
  };

  return (
    <header className="sticky top-0 z-50 bg-light-surface border-b border-light-outline-variant">
      <div className="max-w-[1280px] mx-auto px-gutter-lg h-[72px] flex items-center justify-between gap-gutter-md">
        {/* Brand Lockup */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-gutter-sm shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary rounded text-left"
        >
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded bg-light-secondary flex items-center justify-center shrink-0">
              <span className="font-headline text-title-lg text-orangebd-orange font-bold leading-none">
                H
              </span>
            </div>
            <div className="flex flex-col">
              <span className="font-headline text-title-md text-light-on-surface font-bold leading-tight tracking-tight whitespace-nowrap">
                HRMIS
              </span>
              <span className="font-label text-label-sm text-light-on-surface-variant leading-tight whitespace-nowrap">
                by OrangeBD
              </span>
            </div>
          </div>
        </button>

        {/* Primary Desktop Navigation */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-5">
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className={`font-label text-label-md py-2 transition-colors duration-150 whitespace-nowrap shrink-0 ${
              !activeModule
                ? 'text-orangebd-orange-deep font-semibold'
                : 'text-light-on-surface hover:text-orangebd-orange-deep'
            }`}
          >
            Home
          </button>

          {/* Solutions Mega Menu Trigger */}
          <div className="relative">
            <button
              ref={triggerRef}
              type="button"
              aria-expanded={megaOpen}
              aria-controls="solutions-mega-menu"
              onClick={() => setMegaOpen((prev) => !prev)}
              className={`inline-flex items-center gap-1 font-label text-label-md py-2 transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-secondary rounded whitespace-nowrap shrink-0 ${
                megaOpen || activeModule
                  ? 'text-orangebd-orange-deep font-semibold'
                  : 'text-light-on-surface hover:text-orangebd-orange-deep'
              }`}
            >
              <span>Solutions</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-150 ${megaOpen ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>
          </div>

          {NAV_LINKS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavClick(item.id)}
              className="font-label text-label-md text-light-on-surface hover:text-orangebd-orange-deep py-2 transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Header Actions */}
        <div className="hidden lg:flex items-center gap-gutter-md shrink-0">
          <button
            type="button"
            onClick={onOpenLogin}
            className="font-label text-label-lg text-light-on-surface hover:text-orangebd-orange-deep px-2 py-2 transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Login
          </button>
          <button
            type="button"
            onClick={() => onOpenDemo()}
            className="inline-flex items-center justify-center gap-gutter-sm bg-light-primary text-light-on-primary px-gutter-md py-2.5 rounded font-body text-label-lg shadow-sm hover:brightness-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary active:scale-[0.99] transition-all duration-150 whitespace-nowrap shrink-0"
          >
            <span>Request a Demo</span>
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-container-low"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* SOLUTIONS MEGA MENU (12 HRMIS Modules) */}
      {megaOpen && (
        <div
          id="solutions-mega-menu"
          ref={megaRef}
          className="border-t border-light-outline-variant bg-light-surface shadow-[0_16px_40px_-8px_rgba(17,28,45,0.12)] absolute left-0 right-0 top-[72px] z-40"
        >
          <div className="max-w-[1280px] mx-auto px-gutter-lg py-gutter-xl">
            <div className="flex items-center justify-between mb-gutter-lg pb-gutter-md border-b border-light-outline-variant">
              <div>
                <h2 className="font-headline text-title-lg text-light-on-surface">
                  12 Integrated HRMIS Modules
                </h2>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Deploy the full enterprise suite or start with the core modules your organization needs.
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleNavClick('modules-grid')}
                className="inline-flex items-center gap-1 font-label text-label-lg text-orangebd-orange-deep hover:underline whitespace-nowrap shrink-0"
              >
                <span>View All Modules</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
              {MODULE_CATEGORIES.map((category) => (
                <div key={category} className="flex flex-col gap-gutter-sm">
                  <h3 className="font-label text-label-sm text-light-on-surface-variant uppercase tracking-wider px-2">
                    {category}
                  </h3>
                  {HR_MODULES.filter((m) => m.category === category).map((mod) => {
                    const Icon = ICON_MAP[mod.icon];
                    return (
                      <button
                        key={mod.id}
                        type="button"
                        onClick={() => handleModuleClick(mod)}
                        className="flex items-start gap-gutter-sm p-2 rounded hover:bg-light-surface-container-low transition-colors duration-150 text-left w-full"
                      >
                        <Icon
                          className="w-5 h-5 text-orangebd-orange-deep mt-0.5 shrink-0"
                          aria-hidden="true"
                        />
                        <div>
                          <div className="font-title text-label-lg text-light-on-surface leading-snug">
                            {mod.shortName}
                          </div>
                          <div className="font-body text-body-sm text-light-on-surface-variant">
                            {mod.menuDesc}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-light-outline-variant bg-light-surface px-gutter-lg py-gutter-md max-h-[80vh] overflow-y-auto">
          <div className="flex flex-col gap-1">
            <button
              type="button"
              onClick={() => handleNavClick('home')}
              className="font-label text-label-lg text-orangebd-orange-deep py-2.5 text-left"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('modules-grid')}
              className="font-label text-label-lg text-light-on-surface py-2.5 text-left"
            >
              Solutions (12 Modules)
            </button>
            {NAV_LINKS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className="font-label text-label-lg text-light-on-surface py-2.5 text-left"
              >
                {item.label}
              </button>
            ))}
            <div className="pt-gutter-sm mt-gutter-xs border-t border-light-outline-variant flex items-center gap-gutter-md">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenLogin();
                }}
                className="font-label text-label-lg text-light-on-surface py-2.5 px-3"
              >
                Login
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenDemo();
                }}
                className="flex-1 bg-light-primary text-light-on-primary px-gutter-md py-2.5 rounded font-label text-label-lg"
              >
                Request a Demo
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
