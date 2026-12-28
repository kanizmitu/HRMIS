import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { HR_MODULES, type HRModule } from '../data/hrmisData';
import { ICON_MAP } from './Icons';

interface ModuleDetailViewProps {
  module: HRModule;
  onBack: () => void;
  onSelectModule: (module: HRModule) => void;
  onOpenDemo: (preselectedModule?: string) => void;
}

export function ModuleDetailView({
  module,
  onBack,
  onSelectModule,
  onOpenDemo,
}: ModuleDetailViewProps) {
  const Icon = ICON_MAP[module.icon];
  const relatedModules = HR_MODULES.filter((m) => m.id !== module.id).slice(0, 3);

  return (
    <div className="bg-light-surface">
      {/* Breadcrumb & Hero */}
      <section className="bg-light-surface-container-low border-b border-light-outline-variant py-section-sm lg:py-section-md">
        <div className="max-w-[1280px] mx-auto px-gutter-lg">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 font-label text-label-md text-light-on-surface-variant hover:text-orangebd-orange-deep mb-gutter-lg transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to HRMIS Overview</span>
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-7 flex flex-col gap-gutter-md">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center justify-center w-11 h-11 rounded bg-light-primary-container text-light-on-primary-container">
                  <Icon className="w-6 h-6" aria-hidden="true" />
                </span>
                <span className="font-label text-label-sm text-orangebd-orange-deep uppercase tracking-wider">
                  {module.category}
                </span>
              </div>

              <h1 className="font-headline text-display-lg-mobile lg:text-display-md text-light-on-surface text-balance">
                {module.name}
              </h1>
              <p className="font-title text-title-lg text-light-on-surface">
                {module.tagline}
              </p>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                {module.overview}
              </p>

              <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
                <button
                  type="button"
                  onClick={() => onOpenDemo(module.name)}
                  className="inline-flex items-center justify-center gap-2 bg-light-primary text-light-on-primary px-gutter-lg py-3 rounded font-label text-label-lg shadow-sm hover:brightness-95 transition-all"
                >
                  <span>Request a Demo for {module.shortName}</span>
                </button>
                <button
                  type="button"
                  onClick={onBack}
                  className="inline-flex items-center justify-center gap-2 bg-light-surface text-light-on-surface border border-light-outline-variant px-gutter-lg py-3 rounded font-label text-label-lg hover:bg-light-surface-container-low transition-colors"
                >
                  <span>Explore All 12 Modules</span>
                </button>
              </div>
            </div>

            {/* Right Metrics Card */}
            <div className="lg:col-span-5">
              <div className="bg-light-surface border border-light-outline-variant rounded-lg p-gutter-lg shadow-[0_12px_36px_-8px_rgba(17,28,45,0.08)] flex flex-col gap-gutter-md">
                <div className="flex items-center justify-between pb-gutter-sm border-b border-light-outline-variant">
                  <span className="font-title text-title-md text-light-on-surface">
                    Sample Module Snapshot
                  </span>
                  <span className="font-mono text-label-sm text-light-on-surface-variant">
                    Live Preview
                  </span>
                </div>
                <div className="grid grid-cols-1 gap-gutter-sm">
                  {module.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="bg-light-surface-container-low border border-light-outline-variant rounded p-gutter-md flex items-center justify-between gap-4"
                    >
                      <div>
                        <div className="font-label text-label-sm text-light-on-surface-variant">
                          {metric.label}
                        </div>
                        <div className="font-body text-body-sm text-light-on-surface-variant">
                          {metric.note}
                        </div>
                      </div>
                      <div className="font-headline text-headline-md text-light-on-surface tabular-nums shrink-0">
                        {metric.value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities & Workflow */}
      <section className="py-section-md border-b border-light-outline-variant">
        <div className="max-w-[1280px] mx-auto px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
          <div className="lg:col-span-7">
            <h2 className="font-headline text-headline-lg text-light-on-surface mb-gutter-md">
              Key Capabilities
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              {module.capabilities.map((cap) => (
                <div
                  key={cap}
                  className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-md flex items-start gap-2.5"
                >
                  <CheckCircle2 className="w-5 h-5 text-success mt-0.5 shrink-0" aria-hidden="true" />
                  <span className="font-body text-body-sm text-light-on-surface">{cap}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <h2 className="font-headline text-headline-lg text-light-on-surface mb-gutter-md">
              How It Works
            </h2>
            <div className="flex flex-col gap-gutter-sm">
              {module.workflow.map((step) => (
                <div
                  key={step.step}
                  className="bg-light-surface border border-light-outline-variant rounded-md p-gutter-md flex items-start gap-gutter-md"
                >
                  <span className="w-9 h-9 rounded bg-light-primary-container text-light-on-primary-container font-mono text-label-lg flex items-center justify-center shrink-0">
                    {step.step}
                  </span>
                  <div>
                    <div className="font-title text-title-md text-light-on-surface">
                      {step.title}
                    </div>
                    <p className="font-body text-body-sm text-light-on-surface-variant mt-0.5">
                      {step.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-gutter-lg pt-gutter-md border-t border-light-outline-variant">
              <div className="font-label text-label-sm text-light-on-surface-variant uppercase tracking-wider mb-2">
                Connected Modules
              </div>
              <div className="flex flex-wrap gap-2">
                {module.integrations.map((name) => {
                  const target = HR_MODULES.find((m) => m.name === name);
                  return (
                    <button
                      key={name}
                      type="button"
                      onClick={() => target && onSelectModule(target)}
                      className="px-3 py-1.5 rounded bg-light-surface-container-low border border-light-outline-variant font-label text-label-sm text-light-on-surface hover:border-light-primary transition-colors"
                    >
                      {name}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Explore Other Modules */}
      <section className="bg-light-surface-container-low py-section-md">
        <div className="max-w-[1280px] mx-auto px-gutter-lg">
          <h2 className="font-headline text-headline-md text-light-on-surface mb-gutter-lg">
            Continue Exploring HRMIS Modules
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            {relatedModules.map((mod) => {
              const RelIcon = ICON_MAP[mod.icon];
              return (
                <article
                  key={mod.id}
                  className="bg-light-surface border border-light-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md"
                >
                  <div className="flex flex-col gap-gutter-sm">
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded bg-light-primary-container text-light-on-primary-container">
                      <RelIcon className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <h3 className="font-title text-title-lg text-light-on-surface">{mod.name}</h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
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
    </div>
  );
}
