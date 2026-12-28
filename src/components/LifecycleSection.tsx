import { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { HR_MODULES, LIFECYCLE_STAGES, type HRModule } from '../data/hrmisData';

interface LifecycleSectionProps {
  onSelectModule: (module: HRModule) => void;
}

export function LifecycleSection({ onSelectModule }: LifecycleSectionProps) {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const activeStage = LIFECYCLE_STAGES[activeIndex];
  const linkedModule = HR_MODULES.find((m) => m.id === activeStage.moduleId);

  return (
    <section
      id="lifecycle"
      className="bg-light-surface-container-low py-section-md border-b border-light-outline-variant scroll-mt-[72px]"
    >
      <div className="max-w-[1280px] mx-auto px-gutter-lg">
        <div className="max-w-2xl mb-gutter-xl">
          <span className="font-label text-label-sm text-orangebd-orange-deep uppercase tracking-wider">
            End-to-End Journey
          </span>
          <h2 className="font-headline text-display-md-mobile lg:text-display-md text-light-on-surface mt-1">
            Complete Employee Lifecycle in One Flow
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant mt-2 text-pretty">
            Every stage connects automatically—eliminating duplicate data entry from first
            application to final clearance.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-md">
          {LIFECYCLE_STAGES.map((stage, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={stage.number}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`bg-light-surface border rounded-md p-gutter-md flex items-center gap-gutter-md text-left transition-colors duration-150 ${
                  isSelected
                    ? 'border-light-primary shadow-[0_4px_20px_-2px_rgba(17,28,45,0.06)]'
                    : 'border-light-outline-variant hover:border-light-outline'
                }`}
              >
                <span
                  className={`w-9 h-9 rounded font-mono text-label-lg flex items-center justify-center shrink-0 ${
                    stage.isFinal
                      ? 'bg-light-secondary text-light-on-secondary'
                      : 'bg-light-primary-container text-light-on-primary-container'
                  }`}
                >
                  {stage.number}
                </span>
                <div className="flex-1 min-w-0">
                  <div className="font-title text-title-md text-light-on-surface truncate">
                    {stage.title}
                  </div>
                  <div className="font-body text-body-sm text-light-on-surface-variant truncate">
                    {stage.subtitle}
                  </div>
                </div>
                {stage.isFinal ? (
                  <CheckCircle2 className="w-[18px] h-[18px] text-success shrink-0" aria-hidden="true" />
                ) : (
                  <ArrowRight
                    className="w-[18px] h-[18px] text-orangebd-orange-deep shrink-0"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Active Stage Handoff Detail Bar */}
        <div className="mt-gutter-lg bg-light-surface border border-light-outline-variant rounded-md px-gutter-lg py-gutter-md flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
            <span className="font-mono text-label-sm text-orangebd-orange-deep shrink-0">
              Stage {activeStage.number} · {activeStage.title}
            </span>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              {activeStage.handoff}
            </p>
          </div>
          {linkedModule && (
            <button
              type="button"
              onClick={() => onSelectModule(linkedModule)}
              className="inline-flex items-center gap-1 font-label text-label-md text-orangebd-orange-deep hover:underline whitespace-nowrap shrink-0"
            >
              <span>Open {linkedModule.shortName}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
