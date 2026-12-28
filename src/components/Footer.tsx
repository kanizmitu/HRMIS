import { useState } from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';
import { HR_MODULES, ORANGEBD_LOGO_URL, type HRModule } from '../data/hrmisData';

interface FooterProps {
  onSelectModule: (module: HRModule) => void;
  onNavigateSection: (sectionId: string) => void;
  onOpenDemo: () => void;
  onOpenLogin: () => void;
  onOpenLegal: (type: 'privacy' | 'terms') => void;
}

const FOOTER_MODULE_IDS = [
  'employees',
  'attendance',
  'payroll',
  'recruitment',
  'performance',
  'ess',
];

export function Footer({
  onSelectModule,
  onNavigateSection,
  onOpenDemo,
  onOpenLogin,
  onOpenLegal,
}: FooterProps) {
  const [logoFailed, setLogoFailed] = useState(false);

  const openModuleById = (id: string) => {
    const found = HR_MODULES.find((m) => m.id === id);
    if (found) onSelectModule(found);
  };

  return (
    <footer
      id="contact"
      className="bg-light-secondary text-light-on-secondary border-t border-dark-outline-variant scroll-mt-[72px]"
    >
      <div className="max-w-[1280px] mx-auto px-gutter-lg py-section-md">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-gutter-xl">
          {/* Brand & Intro */}
          <div className="lg:col-span-4 flex flex-col gap-gutter-md">
            <div className="flex items-center gap-3">
              <div className="bg-light-surface rounded px-2.5 py-1.5 inline-flex items-center">
                {logoFailed ? (
                  <span className="font-headline text-label-lg font-bold tracking-tight text-light-on-surface">
                    Orange<span className="text-orangebd-orange">BD</span>
                  </span>
                ) : (
                  <img
                    src={ORANGEBD_LOGO_URL}
                    alt="OrangeBD Logo"
                    referrerPolicy="no-referrer"
                    onError={() => setLogoFailed(true)}
                    className="h-6 w-auto object-contain"
                  />
                )}
              </div>
              <span className="font-headline text-title-lg text-light-on-secondary font-bold">
                HRMIS
              </span>
            </div>
            <p className="font-body text-body-sm text-dark-on-surface-variant max-w-sm">
              HRMIS by OrangeBD is a comprehensive, enterprise-grade Human Resource Management
              Information System engineered by Orange Business Development Limited to streamline
              workforce, attendance, payroll, and talent operations.
            </p>
            <div className="flex flex-col gap-1.5 font-body text-body-sm text-dark-on-surface-variant pt-gutter-xs">
              <div className="flex items-start gap-2">
                <MapPin className="w-[18px] h-[18px] text-orangebd-orange mt-0.5 shrink-0" aria-hidden="true" />
                <span>Lane 1, House 171 (3rd–5th Floor), Baridhara DOHS, Dhaka-1206, Bangladesh</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-[18px] h-[18px] text-orangebd-orange shrink-0" aria-hidden="true" />
                <a href="mailto:info@orangebd.com" className="hover:text-orangebd-orange transition-colors">
                  info@orangebd.com
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-[18px] h-[18px] text-orangebd-orange shrink-0" aria-hidden="true" />
                <a href="tel:+8801713243677" className="hover:text-orangebd-orange transition-colors">
                  +88 01713-243677
                </a>
              </div>
            </div>
          </div>

          {/* Product Links */}
          <div className="lg:col-span-2 flex flex-col gap-gutter-sm">
            <h3 className="font-headline text-label-lg text-light-on-secondary">Product</h3>
            <ul className="flex flex-col gap-2 font-body text-body-sm text-dark-on-surface-variant">
              <li>
                <button type="button" onClick={() => onNavigateSection('home')} className="hover:text-orangebd-orange transition-colors">
                  Overview
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigateSection('why-hrmis')} className="hover:text-orangebd-orange transition-colors">
                  Why HRMIS
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigateSection('integrations')} className="hover:text-orangebd-orange transition-colors">
                  Integrations
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigateSection('pricing')} className="hover:text-orangebd-orange transition-colors">
                  Pricing
                </button>
              </li>
              <li>
                <button type="button" onClick={onOpenDemo} className="hover:text-orangebd-orange transition-colors">
                  Request a Demo
                </button>
              </li>
              <li>
                <button type="button" onClick={onOpenLogin} className="hover:text-orangebd-orange transition-colors">
                  Customer Login
                </button>
              </li>
            </ul>
          </div>

          {/* Module Links */}
          <div className="lg:col-span-2 flex flex-col gap-gutter-sm">
            <h3 className="font-headline text-label-lg text-light-on-secondary">Modules</h3>
            <ul className="flex flex-col gap-2 font-body text-body-sm text-dark-on-surface-variant">
              {FOOTER_MODULE_IDS.map((id) => {
                const mod = HR_MODULES.find((m) => m.id === id);
                if (!mod) return null;
                const label =
                  id === 'attendance'
                    ? 'Attendance & Leave'
                    : id === 'ess'
                      ? 'ESS & MSS'
                      : mod.shortName;
                return (
                  <li key={id}>
                    <button
                      type="button"
                      onClick={() => openModuleById(id)}
                      className="hover:text-orangebd-orange transition-colors text-left"
                    >
                      {label}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Company Links */}
          <div className="lg:col-span-2 flex flex-col gap-gutter-sm">
            <h3 className="font-headline text-label-lg text-light-on-secondary">Company</h3>
            <ul className="flex flex-col gap-2 font-body text-body-sm text-dark-on-surface-variant">
              <li>
                <button type="button" onClick={() => onNavigateSection('about')} className="hover:text-orangebd-orange transition-colors">
                  About OrangeBD
                </button>
              </li>
              <li>
                <button type="button" onClick={() => openModuleById('compliance')} className="hover:text-orangebd-orange transition-colors">
                  Security &amp; ISO
                </button>
              </li>
              <li>
                <button type="button" onClick={onOpenDemo} className="hover:text-orangebd-orange transition-colors">
                  Partner Program
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigateSection('contact')} className="hover:text-orangebd-orange transition-colors">
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Resources Links */}
          <div className="lg:col-span-2 flex flex-col gap-gutter-sm">
            <h3 className="font-headline text-label-lg text-light-on-secondary">Resources</h3>
            <ul className="flex flex-col gap-2 font-body text-body-sm text-dark-on-surface-variant">
              <li>
                <button type="button" onClick={() => onNavigateSection('modules-grid')} className="hover:text-orangebd-orange transition-colors">
                  Documentation
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigateSection('lifecycle')} className="hover:text-orangebd-orange transition-colors">
                  Workflow Guides
                </button>
              </li>
              <li>
                <button type="button" onClick={() => openModuleById('compliance')} className="hover:text-orangebd-orange transition-colors">
                  HR Compliance Guides
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigateSection('resources')} className="hover:text-orangebd-orange transition-colors">
                  FAQs
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-gutter-xl pt-gutter-lg border-t border-dark-outline-variant flex flex-col sm:flex-row items-center justify-between gap-gutter-md font-body text-body-sm text-dark-on-surface-variant">
          <p>© Orange Business Development Limited. All Rights Reserved.</p>
          <div className="flex items-center gap-gutter-lg">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="hover:text-orangebd-orange transition-colors"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="hover:text-orangebd-orange transition-colors"
            >
              Terms of Service
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
