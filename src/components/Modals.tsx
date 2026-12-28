import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Lock, X } from 'lucide-react';
import { HR_MODULES } from '../data/hrmisData';

export interface DemoSubmission {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  organization: string;
  employeeCount: string;
  deployment: string;
  interest: string;
  notes: string;
  submittedAt: string;
}

interface DemoModalProps {
  open: boolean;
  preselectedModule?: string;
  onClose: () => void;
}

export function DemoModal({ open, preselectedModule, onClose }: DemoModalProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [organization, setOrganization] = useState('');
  const [employeeCount, setEmployeeCount] = useState('150–500');
  const [deployment, setDeployment] = useState('Managed Cloud');
  const [interest, setInterest] = useState(preselectedModule || 'Full 12-Module Suite');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (open) {
      setInterest(preselectedModule || 'Full 12-Module Suite');
      setError('');
      setSubmitted(false);
    }
  }, [open, preselectedModule]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !organization.trim()) {
      setError('Please enter your name and organization.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid work email address.');
      return;
    }
    setError('');

    const record: DemoSubmission = {
      id: `REQ-${Date.now().toString().slice(-6)}`,
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      organization: organization.trim(),
      employeeCount,
      deployment,
      interest,
      notes: notes.trim(),
      submittedAt: new Date().toISOString(),
    };

    try {
      const existing = JSON.parse(localStorage.getItem('hrmis_demo_requests') || '[]');
      localStorage.setItem('hrmis_demo_requests', JSON.stringify([record, ...existing]));
    } catch {
      // Ignore storage quota errors
    }

    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-[100] bg-light-secondary/60 backdrop-blur-[2px] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-light-surface border border-light-outline-variant rounded-lg shadow-[0_24px_60px_-12px_rgba(17,28,45,0.28)] w-full max-w-xl max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 px-gutter-lg py-gutter-md border-b border-light-outline-variant">
          <div>
            <h2 id="demo-modal-title" className="font-headline text-headline-sm text-light-on-surface">
              Request a Personalized Demo
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant mt-0.5">
              OrangeBD&apos;s HRMIS team will schedule a tailored walkthrough for your workflow.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close demo dialog"
            className="w-8 h-8 rounded flex items-center justify-center text-light-on-surface-variant hover:bg-light-surface-container-low"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-gutter-lg">
          {submitted ? (
            <div className="flex flex-col items-center text-center gap-gutter-md py-gutter-md">
              <span className="w-12 h-12 rounded-full bg-success/10 text-success flex items-center justify-center">
                <CheckCircle2 className="w-7 h-7" />
              </span>
              <div>
                <h3 className="font-headline text-headline-sm text-light-on-surface">
                  Demo Request Received
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant mt-1 max-w-md">
                  Thank you, <span className="font-semibold text-light-on-surface">{fullName}</span>.
                  We recorded your inquiry for{' '}
                  <span className="font-semibold text-light-on-surface">{organization}</span> (
                  {interest}) and saved it locally for this session.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="bg-light-primary text-light-on-primary px-gutter-lg py-2.5 rounded font-label text-label-lg hover:brightness-95"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md" noValidate>
              {error && (
                <div className="bg-error/10 border border-error/25 text-error px-3.5 py-2.5 rounded font-body text-body-sm">
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-sm text-light-on-surface">Full Name *</span>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Tariq Mahmud"
                    className="px-3 py-2 rounded border border-light-outline-variant bg-light-surface font-body text-body-sm text-light-on-surface focus:outline-none focus:border-light-primary"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-sm text-light-on-surface">Work Email *</span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="px-3 py-2 rounded border border-light-outline-variant bg-light-surface font-body text-body-sm text-light-on-surface focus:outline-none focus:border-light-primary"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-sm text-light-on-surface">Organization *</span>
                  <input
                    type="text"
                    required
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="Company or Agency Name"
                    className="px-3 py-2 rounded border border-light-outline-variant bg-light-surface font-body text-body-sm text-light-on-surface focus:outline-none focus:border-light-primary"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-sm text-light-on-surface">Phone Number</span>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+88 01XXX-XXXXXX"
                    className="px-3 py-2 rounded border border-light-outline-variant bg-light-surface font-body text-body-sm text-light-on-surface focus:outline-none focus:border-light-primary"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-sm text-light-on-surface">Employee Count</span>
                  <select
                    value={employeeCount}
                    onChange={(e) => setEmployeeCount(e.target.value)}
                    className="px-3 py-2 rounded border border-light-outline-variant bg-light-surface font-body text-body-sm text-light-on-surface focus:outline-none focus:border-light-primary"
                  >
                    <option value="Under 50">Under 50</option>
                    <option value="50–150">50–150</option>
                    <option value="150–500">150–500</option>
                    <option value="500–1,500">500–1,500</option>
                    <option value="1,500+">1,500+</option>
                  </select>
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-sm text-light-on-surface">Deployment</span>
                  <select
                    value={deployment}
                    onChange={(e) => setDeployment(e.target.value)}
                    className="px-3 py-2 rounded border border-light-outline-variant bg-light-surface font-body text-body-sm text-light-on-surface focus:outline-none focus:border-light-primary"
                  >
                    <option value="Managed Cloud">Managed Cloud</option>
                    <option value="On-Premise">On-Premise</option>
                    <option value="Private Data Center">Private Data Center</option>
                  </select>
                </label>
              </div>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-sm text-light-on-surface">Module or Plan of Interest</span>
                <select
                  value={interest}
                  onChange={(e) => setInterest(e.target.value)}
                  className="px-3 py-2 rounded border border-light-outline-variant bg-light-surface font-body text-body-sm text-light-on-surface focus:outline-none focus:border-light-primary"
                >
                  <option value="Full 12-Module Suite">Full 12-Module Suite</option>
                  <option value="Core HR">Core HR Plan</option>
                  <option value="Business Suite">Business Suite Plan</option>
                  <option value="Enterprise">Enterprise Plan</option>
                  {HR_MODULES.map((m) => (
                    <option key={m.id} value={m.name}>
                      {m.name}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-sm text-light-on-surface">
                  Goals or Integration Needs (optional)
                </span>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Biometric devices, payroll timeline, branch count..."
                  className="px-3 py-2 rounded border border-light-outline-variant bg-light-surface font-body text-body-sm text-light-on-surface focus:outline-none focus:border-light-primary resize-none"
                />
              </label>

              <div className="flex items-center justify-end gap-3 pt-gutter-xs">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-gutter-md py-2.5 rounded border border-light-outline-variant bg-light-surface text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-low"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-gutter-lg py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg shadow-sm hover:brightness-95"
                >
                  Submit Request
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

interface LoginModalProps {
  open: boolean;
  onClose: () => void;
  onLaunchPreview: () => void;
}

export function LoginModal({ open, onClose, onLaunchPreview }: LoginModalProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (open) setError('');
  }, [open]);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Enter your registered work email address.');
      return;
    }
    if (password.length < 4) {
      setError('Enter your workspace password to continue.');
      return;
    }
    setError('');
    onClose();
    onLaunchPreview();
  };

  return (
    <div
      className="fixed inset-0 z-[100] bg-light-secondary/60 backdrop-blur-[2px] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="login-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-light-surface border border-light-outline-variant rounded-lg shadow-[0_24px_60px_-12px_rgba(17,28,45,0.28)] w-full max-w-md overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 px-gutter-lg py-gutter-md border-b border-light-outline-variant">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded bg-light-secondary flex items-center justify-center shrink-0">
              <Lock className="w-4 h-4 text-orangebd-orange" aria-hidden="true" />
            </div>
            <div>
              <h2 id="login-modal-title" className="font-headline text-title-lg text-light-on-surface">
                Customer Login
              </h2>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Access your HRMIS workspace
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close login dialog"
            className="w-8 h-8 rounded flex items-center justify-center text-light-on-surface-variant hover:bg-light-surface-container-low"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-gutter-lg flex flex-col gap-gutter-md" noValidate>
          {error && (
            <div className="bg-error/10 border border-error/25 text-error px-3.5 py-2.5 rounded font-body text-body-sm">
              {error}
            </div>
          )}

          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-sm text-light-on-surface">Work Email</span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@organization.com"
              className="px-3 py-2 rounded border border-light-outline-variant bg-light-surface font-body text-body-sm text-light-on-surface focus:outline-none focus:border-light-primary"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-sm text-light-on-surface">Password</span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              className="px-3 py-2 rounded border border-light-outline-variant bg-light-surface font-body text-body-sm text-light-on-surface focus:outline-none focus:border-light-primary"
            />
          </label>

          <button
            type="submit"
            className="w-full py-2.5 rounded bg-light-secondary text-light-on-secondary font-label text-label-lg hover:opacity-95 transition-opacity"
          >
            Sign In to Workspace
          </button>

          <div className="pt-gutter-sm border-t border-light-outline-variant text-center">
            <button
              type="button"
              onClick={() => {
                onClose();
                onLaunchPreview();
              }}
              className="font-label text-label-sm text-orangebd-orange-deep hover:underline"
            >
              Explore interactive sample preview instead
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

interface LegalModalProps {
  type: 'privacy' | 'terms' | null;
  onClose: () => void;
}

export function LegalModal({ type, onClose }: LegalModalProps) {
  if (!type) return null;

  const isPrivacy = type === 'privacy';

  return (
    <div
      className="fixed inset-0 z-[100] bg-light-secondary/60 backdrop-blur-[2px] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="bg-light-surface border border-light-outline-variant rounded-lg shadow-[0_24px_60px_-12px_rgba(17,28,45,0.28)] w-full max-w-lg max-h-[85vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-gutter-lg py-gutter-md border-b border-light-outline-variant">
          <h2 className="font-headline text-title-lg text-light-on-surface">
            {isPrivacy ? 'Privacy Policy' : 'Terms of Service'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close legal dialog"
            className="w-8 h-8 rounded flex items-center justify-center text-light-on-surface-variant hover:bg-light-surface-container-low"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-gutter-lg flex flex-col gap-3 font-body text-body-sm text-light-on-surface-variant">
          {isPrivacy ? (
            <>
              <p>
                Orange Business Development Limited respects the confidentiality of employee and
                organizational records processed inside HRMIS.
              </p>
              <p>
                In this interactive showcase, demo requests submitted through the form are stored
                only inside your browser&apos;s local storage and are not transmitted to external
                servers.
              </p>
              <p>
                For enterprise data-handling policies, hosting residency, or ISO compliance
                documentation, contact info@orangebd.com.
              </p>
            </>
          ) : (
            <>
              <p>
                All sample headcount, attendance, leave, and payroll figures shown on this site are
                illustrative placeholder data demonstrating HRMIS workflows.
              </p>
              <p>
                Production licensing, service-level agreements, and deployment terms for cloud or
                on-premise installations are governed by the master agreement executed with Orange
                Business Development Limited.
              </p>
            </>
          )}
          <div className="pt-gutter-sm flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className="px-gutter-md py-2 rounded bg-light-secondary text-light-on-secondary font-label text-label-md"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
