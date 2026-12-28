interface HeroProps {
  onOpenDemo: () => void;
  onExplore: () => void;
  onInspectWorkspace: () => void;
}

const DISTRIBUTION = [
  { label: 'Operations & Delivery', count: 540, pct: 36, barClass: 'bg-orangebd-orange' },
  { label: 'Engineering & IT', count: 420, pct: 28, barClass: 'bg-light-secondary' },
  { label: 'Sales & Support', count: 310, pct: 21, barClass: 'bg-orangebd-orange' },
  { label: 'Finance & Admin', count: 210, pct: 15, barClass: 'bg-light-secondary' },
];

export function Hero({ onOpenDemo, onExplore, onInspectWorkspace }: HeroProps) {
  return (
    <section className="bg-light-surface py-section-md lg:py-section-lg border-b border-light-outline-variant">
      <div className="max-w-[1280px] mx-auto px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        {/* Left Copy */}
        <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
          <div className="inline-flex items-center gap-2 self-start bg-light-primary-container text-light-on-primary-container px-3 py-1.5 rounded-full">
            <span className="font-label text-label-sm">HRMIS by OrangeBD</span>
          </div>

          <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance">
            Simplify HR. Empower People. Transform Your Workplace.
          </h1>

          <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
            Manage your entire employee lifecycle with one integrated HRMIS platform. From
            recruitment and attendance to payroll, performance, and employee self-service,
            simplify HR operations and make smarter workforce decisions.
          </p>

          <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
            <button
              type="button"
              onClick={onOpenDemo}
              className="inline-flex items-center justify-center gap-gutter-sm bg-light-primary text-light-on-primary px-gutter-lg py-3 rounded font-body text-label-lg shadow-sm hover:brightness-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary transition-all duration-150 whitespace-nowrap shrink-0"
            >
              <span>Request a Demo</span>
            </button>

            <button
              type="button"
              onClick={onExplore}
              className="inline-flex items-center justify-center gap-gutter-sm bg-light-surface text-light-on-surface border border-light-outline-variant px-gutter-lg py-3 rounded font-body text-label-lg hover:bg-light-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <span>Explore HRMIS</span>
            </button>
          </div>
        </div>

        {/* Right: Realistic HRMIS Hero Dashboard Mockup */}
        <div className="lg:col-span-7">
          <div className="bg-light-surface border border-light-outline-variant rounded-lg shadow-[0_12px_36px_-8px_rgba(17,28,45,0.10)] overflow-hidden">
            {/* Mockup Window Bar */}
            <div className="bg-light-surface-container-low border-b border-light-outline-variant px-gutter-md py-3 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <span className="w-2.5 h-2.5 rounded-full bg-light-outline-variant shrink-0" />
                <span className="w-2.5 h-2.5 rounded-full bg-light-outline-variant shrink-0" />
                <span className="w-2.5 h-2.5 rounded-full bg-light-outline-variant shrink-0" />
                <span className="font-mono text-label-sm text-light-on-surface-variant ml-2 truncate">
                  HRMIS Control Center — Sample Data
                </span>
              </div>
              <button
                type="button"
                onClick={onInspectWorkspace}
                className="font-label text-label-sm bg-light-primary-container text-light-on-primary-container px-2.5 py-0.5 rounded-full hover:brightness-95 transition-all whitespace-nowrap shrink-0"
              >
                Live Sync
              </button>
            </div>

            <div className="p-gutter-lg flex flex-col gap-gutter-md">
              {/* Top 4 KPIs */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-gutter-sm">
                <div className="bg-light-surface-container-low border border-light-outline-variant rounded p-3">
                  <div className="font-label text-label-sm text-light-on-surface-variant">
                    Total Employees
                  </div>
                  <div className="font-headline text-headline-md text-light-on-surface tabular-nums mt-1">
                    1,480
                  </div>
                  <div className="font-body text-body-sm text-light-on-surface-variant mt-0.5">
                    All branches
                  </div>
                </div>
                <div className="bg-light-surface-container-low border border-light-outline-variant rounded p-3">
                  <div className="font-label text-label-sm text-light-on-surface-variant">
                    Active Employees
                  </div>
                  <div className="font-headline text-headline-md text-light-on-surface tabular-nums mt-1">
                    1,432
                  </div>
                  <div className="font-label text-label-sm text-success mt-0.5 tabular-nums">
                    96.8% active
                  </div>
                </div>
                <div className="bg-light-surface-container-low border border-light-outline-variant rounded p-3">
                  <div className="font-label text-label-sm text-light-on-surface-variant">
                    Present Today
                  </div>
                  <div className="font-headline text-headline-md text-light-on-surface tabular-nums mt-1">
                    1,348
                  </div>
                  <div className="font-label text-label-sm text-orangebd-orange-deep mt-0.5 tabular-nums">
                    94.1% on-site
                  </div>
                </div>
                <div className="bg-light-surface-container-low border border-light-outline-variant rounded p-3">
                  <div className="font-label text-label-sm text-light-on-surface-variant">
                    Absent Today
                  </div>
                  <div className="font-headline text-headline-md text-light-on-surface tabular-nums mt-1">
                    84
                  </div>
                  <div className="font-body text-body-sm text-light-on-surface-variant mt-0.5 tabular-nums">
                    62 on leave
                  </div>
                </div>
              </div>

              {/* Middle Row: Pending Leave Requests + Monthly Payroll Summary */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
                <div className="bg-light-surface border border-light-outline-variant rounded p-gutter-md flex flex-col justify-between gap-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-title text-label-lg text-light-on-surface">
                      Pending Leave Requests
                    </span>
                    <span className="font-mono text-label-sm bg-light-primary-container text-light-on-primary-container px-2 py-0.5 rounded-full tabular-nums whitespace-nowrap shrink-0">
                      24 Pending
                    </span>
                  </div>
                  <div className="flex flex-col gap-1.5 text-body-sm">
                    <div className="flex items-center justify-between py-1 border-b border-light-outline-variant">
                      <span className="text-light-on-surface">Annual Leave (14)</span>
                      <span className="font-label text-label-sm text-orangebd-orange-deep">
                        Awaiting MSS
                      </span>
                    </div>
                    <div className="flex items-center justify-between py-1">
                      <span className="text-light-on-surface">Medical / Casual (10)</span>
                      <span className="font-label text-label-sm text-light-on-surface-variant">
                        HR Review
                      </span>
                    </div>
                  </div>
                </div>

                <div className="bg-light-surface border border-light-outline-variant rounded p-gutter-md flex flex-col justify-between gap-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-title text-label-lg text-light-on-surface">
                      Monthly Payroll Summary
                    </span>
                    <span className="font-label text-label-sm text-success">Verified</span>
                  </div>
                  <div>
                    <div className="font-headline text-headline-md text-light-on-surface tabular-nums">
                      BDT 6.42M
                    </div>
                    <div className="font-body text-body-sm text-light-on-surface-variant mt-0.5 tabular-nums">
                      1,432 payslips ready · Dec cycle
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Row: Employee Distribution */}
              <div className="bg-light-surface-container-low border border-light-outline-variant rounded p-gutter-md flex flex-col gap-2.5">
                <div className="flex items-center justify-between">
                  <span className="font-title text-label-lg text-light-on-surface">
                    Employee Distribution
                  </span>
                  <span className="font-mono text-label-sm text-light-on-surface-variant tabular-nums">
                    1,480 Total
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-gutter-lg gap-y-2">
                  {DISTRIBUTION.map((dept) => (
                    <div key={dept.label}>
                      <div className="flex justify-between font-body text-body-sm mb-1 gap-2">
                        <span className="text-light-on-surface truncate">{dept.label}</span>
                        <span className="font-mono tabular-nums text-light-on-surface shrink-0">
                          {dept.count} ({dept.pct}%)
                        </span>
                      </div>
                      <div className="w-full h-2 bg-light-surface-container rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${dept.barClass}`}
                          style={{ width: `${dept.pct}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
