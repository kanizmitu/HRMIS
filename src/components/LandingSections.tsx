import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  Network,
} from 'lucide-react';
import {
  FAQ_ITEMS,
  KEY_BENEFITS,
  PRICING_PLANS,
  STAKEHOLDERS,
} from '../data/hrmisData';
import { ICON_MAP } from './Icons';

interface LandingSectionsProps {
  onOpenDemo: (preselectedModule?: string) => void;
}

export function LandingSections({ onOpenDemo }: LandingSectionsProps) {
  const [billingCycle, setBillingCycle] = useState<'annual' | 'monthly'>('annual');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <>
      {/* 6. KEY BENEFITS */}
      <section className="bg-light-surface-container-low py-section-md border-b border-light-outline-variant">
        <div className="max-w-[1280px] mx-auto px-gutter-lg">
          <div className="max-w-2xl mb-gutter-xl">
            <span className="font-label text-label-sm text-orangebd-orange-deep uppercase tracking-wider">
              Measurable Impact
            </span>
            <h2 className="font-headline text-display-md-mobile lg:text-display-md text-light-on-surface mt-1">
              Key Benefits for Modern Organizations
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
            {KEY_BENEFITS.map((benefit) => {
              const Icon = ICON_MAP[benefit.icon];
              return (
                <div
                  key={benefit.title}
                  className="bg-light-surface border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm"
                >
                  <Icon className="w-6 h-6 text-orangebd-orange-deep" aria-hidden="true" />
                  <h3 className="font-title text-title-lg text-light-on-surface">
                    {benefit.title}
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {benefit.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. DESIGNED FOR EVERY HR STAKEHOLDER */}
      <section className="bg-light-surface py-section-md border-b border-light-outline-variant">
        <div className="max-w-[1280px] mx-auto px-gutter-lg">
          <div className="max-w-2xl mb-gutter-xl">
            <span className="font-label text-label-sm text-orangebd-orange-deep uppercase tracking-wider">
              Role-Based Experience
            </span>
            <h2 className="font-headline text-display-md-mobile lg:text-display-md text-light-on-surface mt-1">
              Designed for Every HR Stakeholder
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
            {STAKEHOLDERS.map((person) => {
              const Icon = ICON_MAP[person.icon];
              return (
                <article
                  key={person.title}
                  className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md"
                >
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded bg-light-secondary text-light-on-secondary">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-title text-title-lg text-light-on-surface">
                    {person.title}
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {person.desc}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. MODULE INTEGRATION OVERVIEW (Hub-and-Spoke Visual Diagram) */}
      <section
        id="integrations"
        className="bg-light-surface-container-low py-section-md border-b border-light-outline-variant scroll-mt-[72px]"
      >
        <div className="max-w-[1280px] mx-auto px-gutter-lg">
          <div className="max-w-2xl mx-auto text-center mb-gutter-xl">
            <span className="font-label text-label-sm text-orangebd-orange-deep uppercase tracking-wider">
              Connected Architecture
            </span>
            <h2 className="font-headline text-display-md-mobile lg:text-display-md text-light-on-surface mt-1">
              How HRMIS Modules Connect
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant mt-2 text-pretty">
              Every module reads from and writes to the same central Employee &amp; Organization
              core—no manual file transfers required.
            </p>
          </div>

          <div className="bg-light-surface border border-light-outline-variant rounded-lg p-gutter-xl shadow-[0_4px_20px_-2px_rgba(17,28,45,0.05)]">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg items-center">
              {/* Left Connected Pillars */}
              <div className="flex flex-col gap-gutter-md">
                <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-md flex items-center justify-between gap-gutter-sm">
                  <div>
                    <div className="font-title text-title-md text-light-on-surface">
                      Recruitment &amp; Separation
                    </div>
                    <div className="font-body text-body-sm text-light-on-surface-variant">
                      Hires auto-create profiles; exits trigger clearance
                    </div>
                  </div>
                  <ArrowRight
                    className="w-5 h-5 text-orangebd-orange-deep shrink-0"
                    aria-hidden="true"
                  />
                </div>
                <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-md flex items-center justify-between gap-gutter-sm">
                  <div>
                    <div className="font-title text-title-md text-light-on-surface">
                      Attendance &amp; Leave
                    </div>
                    <div className="font-body text-body-sm text-light-on-surface-variant">
                      Daily logs &amp; approved leave feed payroll
                    </div>
                  </div>
                  <ArrowRight
                    className="w-5 h-5 text-orangebd-orange-deep shrink-0"
                    aria-hidden="true"
                  />
                </div>
              </div>

              {/* Central Core Hub */}
              <div className="bg-light-secondary text-light-on-secondary rounded-lg p-gutter-xl text-center flex flex-col items-center gap-gutter-sm border-2 border-orangebd-orange">
                <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-orangebd-orange text-light-on-primary">
                  <Network className="w-6 h-6" aria-hidden="true" />
                </span>
                <h3 className="font-headline text-headline-sm text-light-on-secondary">
                  Core Employee &amp; Organization Hub
                </h3>
                <p className="font-body text-body-sm text-dark-on-surface-variant">
                  Unified Profiles · Org Hierarchy · Role Permissions · Compliance Audit Trail
                </p>
              </div>

              {/* Right Connected Pillars */}
              <div className="flex flex-col gap-gutter-md">
                <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-md flex items-center gap-gutter-sm">
                  <ArrowLeft
                    className="w-5 h-5 text-orangebd-orange-deep shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="font-title text-title-md text-light-on-surface">
                      Payroll &amp; Compliance
                    </div>
                    <div className="font-body text-body-sm text-light-on-surface-variant">
                      Automated salary, tax, and statutory filings
                    </div>
                  </div>
                </div>
                <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-md flex items-center gap-gutter-sm">
                  <ArrowLeft
                    className="w-5 h-5 text-orangebd-orange-deep shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="font-title text-title-md text-light-on-surface">
                      Performance, Training, ESS &amp; MSS
                    </div>
                    <div className="font-body text-body-sm text-light-on-surface-variant">
                      KPIs, upskilling, and self-service portals
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. WHY CHOOSE HRMIS? / ABOUT ORANGEBD */}
      <section
        id="why-hrmis"
        className="bg-light-surface py-section-md border-b border-light-outline-variant scroll-mt-[72px]"
      >
        <div
          id="about"
          className="max-w-[1280px] mx-auto px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center scroll-mt-[96px]"
        >
          <div className="lg:col-span-5 flex flex-col gap-gutter-md">
            <span className="font-label text-label-sm text-orangebd-orange-deep uppercase tracking-wider">
              Why OrangeBD
            </span>
            <h2 className="font-headline text-display-md-mobile lg:text-display-md text-light-on-surface text-balance">
              Why Choose HRMIS?
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Engineered by Orange Business Development Limited with over 20 years of enterprise
              and public-sector software delivery experience.
            </p>
            <div className="grid grid-cols-3 gap-gutter-md pt-gutter-sm border-t border-light-outline-variant">
              <div>
                <div className="font-headline text-headline-md text-light-on-surface tabular-nums">
                  20+
                </div>
                <div className="font-body text-body-sm text-light-on-surface-variant">
                  Years delivery
                </div>
              </div>
              <div>
                <div className="font-headline text-headline-md text-light-on-surface tabular-nums">
                  12
                </div>
                <div className="font-body text-body-sm text-light-on-surface-variant">
                  Core modules
                </div>
              </div>
              <div>
                <div className="font-headline text-headline-md text-light-on-surface tabular-nums">
                  2–4 wks
                </div>
                <div className="font-body text-body-sm text-light-on-surface-variant">
                  Typical go-live
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <div className="border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-2">
              <h3 className="font-title text-title-lg text-light-on-surface">
                Centralized HR Management
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Consolidate multi-branch employee data, contracts, and org structures in one
                governed platform.
              </p>
            </div>
            <div className="border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-2">
              <h3 className="font-title text-title-lg text-light-on-surface">
                Integrated Workflows
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Connect recruitment, attendance, leave, payroll, and exit clearance without manual
                handoffs.
              </p>
            </div>
            <div className="border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-2">
              <h3 className="font-title text-title-lg text-light-on-surface">
                Workforce Visibility
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Monitor real-time attendance, leave trends, and payroll summaries from executive
                dashboards.
              </p>
            </div>
            <div className="border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-2">
              <h3 className="font-title text-title-lg text-light-on-surface">
                Employee Self-Service
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Reduce HR ticket volume by empowering staff and managers with dedicated ESS and MSS
                portals.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PRICING SECTION */}
      <section
        id="pricing"
        className="bg-light-surface-container-low py-section-md border-b border-light-outline-variant scroll-mt-[72px]"
      >
        <div className="max-w-[1280px] mx-auto px-gutter-lg">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl">
            <div className="max-w-2xl">
              <span className="font-label text-label-sm text-orangebd-orange-deep uppercase tracking-wider">
                Flexible Licensing
              </span>
              <h2 className="font-headline text-display-md-mobile lg:text-display-md text-light-on-surface mt-1">
                Plans That Scale With Your Workforce
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant mt-2 text-pretty">
                Start with the modules you need today and expand seamlessly across branches.
              </p>
            </div>

            <div className="inline-flex items-center p-1 bg-light-surface border border-light-outline-variant rounded-md self-start">
              <button
                type="button"
                onClick={() => setBillingCycle('annual')}
                className={`px-3.5 py-1.5 rounded font-label text-label-sm transition-colors ${
                  billingCycle === 'annual'
                    ? 'bg-light-secondary text-light-on-secondary'
                    : 'text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                Annual (Save 20%)
              </button>
              <button
                type="button"
                onClick={() => setBillingCycle('monthly')}
                className={`px-3.5 py-1.5 rounded font-label text-label-sm transition-colors ${
                  billingCycle === 'monthly'
                    ? 'bg-light-secondary text-light-on-secondary'
                    : 'text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                Monthly
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg items-stretch">
            {PRICING_PLANS.map((plan) => (
              <div
                key={plan.id}
                className={`bg-light-surface rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-lg border ${
                  plan.recommended
                    ? 'border-light-primary shadow-[0_12px_36px_-8px_rgba(17,28,45,0.10)]'
                    : 'border-light-outline-variant shadow-[0_4px_20px_-2px_rgba(17,28,45,0.05)]'
                }`}
              >
                <div className="flex flex-col gap-gutter-md">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-headline text-headline-sm text-light-on-surface">
                        {plan.name}
                      </h3>
                      <span className="font-label text-label-sm text-orangebd-orange-deep">
                        {plan.recommended ? 'Most Popular' : plan.modulesIncluded}
                      </span>
                    </div>
                    <p className="font-body text-body-sm text-light-on-surface-variant mt-1">
                      {plan.audience}
                    </p>
                  </div>

                  <div className="pb-gutter-md border-b border-light-outline-variant">
                    <div className="font-headline text-headline-lg text-light-on-surface tabular-nums">
                      {billingCycle === 'annual' ? plan.annualPrice : plan.monthlyPrice}
                    </div>
                    <div className="font-body text-body-sm text-light-on-surface-variant">
                      {plan.unit}
                    </div>
                  </div>

                  <ul className="flex flex-col gap-2.5 font-body text-body-sm text-light-on-surface">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <Check
                          className="w-4 h-4 text-success mt-0.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenDemo(plan.name)}
                  className={`w-full py-2.5 px-gutter-md rounded font-label text-label-lg transition-all duration-150 ${
                    plan.recommended
                      ? 'bg-light-primary text-light-on-primary shadow-sm hover:brightness-95'
                      : 'bg-light-surface text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low'
                  }`}
                >
                  {plan.ctaLabel}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. FAQ */}
      <section
        id="resources"
        className="bg-light-surface py-section-md scroll-mt-[72px]"
      >
        <div className="max-w-[1280px] mx-auto px-gutter-lg">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-gutter-xl">
              <span className="font-label text-label-sm text-orangebd-orange-deep uppercase tracking-wider">
                Common Questions
              </span>
              <h2 className="font-headline text-display-md-mobile lg:text-display-md text-light-on-surface mt-1">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="flex flex-col gap-gutter-sm">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={item.question}
                    className="bg-light-surface border border-light-outline-variant rounded-md overflow-hidden"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      className="w-full flex items-center justify-between gap-gutter-md px-gutter-lg py-gutter-md text-left hover:bg-light-surface-container-low transition-colors duration-150"
                    >
                      <span className="font-title text-title-md text-light-on-surface">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-light-on-surface-variant shrink-0 transition-transform duration-150 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="px-gutter-lg pb-gutter-md pt-gutter-sm border-t border-light-outline-variant">
                        <p className="font-body text-body-md text-light-on-surface-variant">
                          {item.answer}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 11. FINAL CTA */}
      <section
        id="final-cta"
        className="bg-light-secondary text-light-on-secondary py-section-md scroll-mt-[72px]"
      >
        <div className="max-w-[1280px] mx-auto px-gutter-lg flex flex-col lg:flex-row items-start lg:items-center justify-between gap-gutter-lg">
          <div className="max-w-2xl">
            <h2 className="font-headline text-display-md-mobile lg:text-display-md text-light-on-secondary text-balance">
              Ready to Transform Your HR Operations?
            </h2>
            <p className="font-body text-body-lg text-dark-on-surface-variant mt-2">
              Schedule a personalized walkthrough with OrangeBD&apos;s HRMIS specialists.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-gutter-md shrink-0">
            <button
              type="button"
              onClick={() => onOpenDemo()}
              className="inline-flex items-center justify-center gap-gutter-sm bg-light-primary text-light-on-primary px-gutter-lg py-3 rounded font-body text-label-lg shadow-sm hover:brightness-95 transition-all duration-150 whitespace-nowrap"
            >
              <span>Request a Demo</span>
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
