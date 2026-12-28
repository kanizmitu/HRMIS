import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { HR_MODULES, MODULE_CATEGORIES, type HRModule } from '../data/hrmisData';
import { ICON_MAP } from './Icons';

interface OverviewAndModulesProps {
  onSelectModule: (module: HRModule) => void;
}

const PILLARS = [
  {
    icon: 'database' as const,
    title: 'Single Source of Truth',
    desc: 'Maintain one accurate employee record across departments, branches, and reporting lines.',
  },
  {
    icon: 'sync_alt' as const,
    title: 'Automated Workflows',
    desc: 'Attendance logs and leave approvals flow directly into monthly payroll calculations.',
  },
  {
    icon: 'policy' as const,
    title: 'Audit-Ready Governance',
    desc: 'Role-based permissions, approval trails, and statutory compliance built in from day one.',
  },
];

export function OverviewAndModules({ onSelectModule }: OverviewAndModulesProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | HRModule['category']>('All');

  const visibleModules =
    selectedCategory === 'All'
      ? HR_MODULES
      : HR_MODULES.filter((m) => m.category === selectedCategory);

  return (
    <>
      {/* 2. HRMIS OVERVIEW */}
      <section
        id="overview"
        className="bg-light-surface-container-low py-section-md border-b border-light-outline-variant scroll-mt-[72px]"
      >
        <div className="max-w-[1280px] mx-auto px-gutter-lg">
          <div className="max-w-3xl mx-auto text-center flex flex-col gap-gutter-md">
            <span className="font-label text-label-sm text-orangebd-orange-deep uppercase tracking-wider">
              Platform Overview
            </span>
            <h2 className="font-headline text-display-md-mobile lg:text-display-md text-light-on-surface text-balance">
              Everything You Need to Manage Your Workforce
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Disconnected spreadsheets and standalone attendance tools slow down HR teams and
              create costly payroll errors. HRMIS by OrangeBD unifies every core HR workflow—from
              hiring and daily attendance to statutory payroll, appraisals, and compliance—inside
              one secure, centralized system.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg mt-gutter-xl">
            {PILLARS.map((pillar) => {
              const Icon = ICON_MAP[pillar.icon];
              return (
                <div
                  key={pillar.title}
                  className="bg-light-surface border border-light-outline-variant rounded-md p-gutter-lg flex items-start gap-gutter-md"
                >
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded bg-light-primary-container text-light-on-primary-container shrink-0">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-title text-title-md text-light-on-surface">
                      {pillar.title}
                    </h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant mt-1">
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. HRMIS MODULES (All 12 Modules) */}
      <section
        id="modules-grid"
        className="bg-light-surface py-section-md border-b border-light-outline-variant scroll-mt-[72px]"
      >
        <div className="max-w-[1280px] mx-auto px-gutter-lg">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-md mb-gutter-xl">
            <div className="max-w-2xl">
              <span className="font-label text-label-sm text-orangebd-orange-deep uppercase tracking-wider">
                Complete Suite
              </span>
              <h2 className="font-headline text-display-md-mobile lg:text-display-md text-light-on-surface mt-1">
                12 Integrated HRMIS Modules
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant mt-2 text-pretty">
                Deploy the entire suite or activate modules progressively as your organization
                scales.
              </p>
            </div>

            {/* Interactive Category Filter */}
            <div
              className="flex flex-wrap items-center gap-1.5"
              role="tablist"
              aria-label="Filter HRMIS modules by category"
            >
              {(['All', ...MODULE_CATEGORIES] as const).map((cat) => {
                const isActive = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 py-1.5 rounded font-label text-label-sm transition-colors duration-150 whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-light-secondary text-light-on-secondary'
                        : 'bg-light-surface text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low'
                    }`}
                  >
                    {cat === 'All' ? 'All (12)' : cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
            {visibleModules.map((mod) => {
              const Icon = ICON_MAP[mod.icon];
              return (
                <article
                  key={mod.id}
                  className="bg-light-surface border border-light-outline-variant rounded-md p-gutter-lg shadow-[0_4px_20px_-2px_rgba(17,28,45,0.05)] flex flex-col justify-between gap-gutter-md hover:border-light-primary transition-colors duration-150"
                >
                  <div className="flex flex-col gap-gutter-sm">
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded bg-light-primary-container text-light-on-primary-container">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <h3 className="font-title text-title-lg text-light-on-surface">{mod.name}</h3>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      {mod.cardDesc}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectModule(mod)}
                    className="inline-flex items-center gap-1 font-label text-label-lg text-orangebd-orange-deep hover:underline self-start"
                  >
                    <span>Explore Module</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
