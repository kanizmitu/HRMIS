import { useState } from 'react';
import {
  CheckCircle2,
  RotateCcw,
  Search,
} from 'lucide-react';
import {
  INITIAL_LEAVE_REQUESTS,
  SAMPLE_EMPLOYEES,
  type SampleLeaveRequest,
} from '../data/hrmisData';
import { ICON_MAP, type IconName } from './Icons';

type WorkspaceView =
  | 'overview'
  | 'directory'
  | 'attendance'
  | 'leave'
  | 'payroll'
  | 'appraisals';

const SIDEBAR_ITEMS: { id: WorkspaceView; label: string; icon: IconName }[] = [
  { id: 'overview', label: 'Executive Overview', icon: 'dashboard' },
  { id: 'directory', label: 'Employee Directory', icon: 'badge' },
  { id: 'attendance', label: 'Biometric Attendance', icon: 'schedule' },
  { id: 'leave', label: 'Leave Approvals', icon: 'event_available' },
  { id: 'payroll', label: 'Payroll Processing', icon: 'payments' },
  { id: 'appraisals', label: 'Appraisals & KPIs', icon: 'trending_up' },
];

export function DashboardPreview() {
  const [activeView, setActiveView] = useState<WorkspaceView>('overview');
  const [leaveRequests, setLeaveRequests] = useState<SampleLeaveRequest[]>(INITIAL_LEAVE_REQUESTS);
  const [searchQuery, setSearchQuery] = useState('');
  const [payrollVerified, setPayrollVerified] = useState(true);

  const pendingCount = leaveRequests.filter((r) => r.status === 'Pending MSS').length;
  const approvedCount = 60 + leaveRequests.filter((r) => r.status === 'Approved').length;

  const updateLeaveStatus = (id: string, status: SampleLeaveRequest['status']) => {
    setLeaveRequests((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status } : item)),
    );
  };

  const resetSampleLeaves = () => {
    setLeaveRequests(INITIAL_LEAVE_REQUESTS);
  };

  const filteredEmployees = SAMPLE_EMPLOYEES.filter(
    (emp) =>
      emp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      emp.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
      emp.branch.toLowerCase().includes(searchQuery.toLowerCase()) ||
      emp.id.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const topTab: 'workforce' | 'payroll' = activeView === 'payroll' ? 'payroll' : 'workforce';

  return (
    <section
      id="workspace-preview"
      className="bg-light-surface py-section-md border-b border-light-outline-variant scroll-mt-[72px]"
    >
      <div className="max-w-[1280px] mx-auto px-gutter-lg">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl">
          <div className="max-w-2xl">
            <span className="font-label text-label-sm text-orangebd-orange-deep uppercase tracking-wider">
              Inside HRMIS
            </span>
            <h2 className="font-headline text-display-md-mobile lg:text-display-md text-light-on-surface mt-1">
              Clarity Across Every HR Operation
            </h2>
          </div>
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Dashboard preview views">
            <button
              type="button"
              role="tab"
              aria-selected={topTab === 'workforce'}
              onClick={() => setActiveView('overview')}
              className={`px-3.5 py-2 rounded font-label text-label-md transition-colors duration-150 whitespace-nowrap shrink-0 ${
                topTab === 'workforce'
                  ? 'bg-light-secondary text-light-on-secondary'
                  : 'bg-light-surface text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low'
              }`}
            >
              Workforce &amp; Attendance
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={topTab === 'payroll'}
              onClick={() => setActiveView('payroll')}
              className={`px-3.5 py-2 rounded font-label text-label-md transition-colors duration-150 whitespace-nowrap shrink-0 ${
                topTab === 'payroll'
                  ? 'bg-light-secondary text-light-on-secondary'
                  : 'bg-light-surface text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low'
              }`}
            >
              Payroll Cycle
            </button>
          </div>
        </div>

        {/* Large Software Frame */}
        <div className="bg-light-surface border border-light-outline-variant rounded-lg shadow-[0_16px_48px_-12px_rgba(17,28,45,0.10)] overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Interactive Sidebar */}
            <aside className="lg:col-span-3 bg-light-secondary text-light-on-secondary p-gutter-lg flex flex-col gap-gutter-md">
              <div className="flex items-center gap-2 pb-gutter-md border-b border-dark-outline-variant">
                <span className="w-7 h-7 rounded bg-orangebd-orange text-light-on-primary font-headline font-bold flex items-center justify-center text-body-sm">
                  H
                </span>
                <span className="font-headline text-title-md text-light-on-secondary">
                  HRMIS Workspace
                </span>
              </div>
              <nav aria-label="Workspace preview modules" className="flex flex-col gap-1 font-label text-label-md">
                {SIDEBAR_ITEMS.map((item) => {
                  const Icon = ICON_MAP[item.icon];
                  const isActive = activeView === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveView(item.id)}
                      className={`px-3 py-2 rounded flex items-center justify-between gap-2.5 text-left transition-colors duration-150 ${
                        isActive
                          ? 'bg-dark-surface-container text-orangebd-orange font-semibold'
                          : 'text-dark-on-surface-variant hover:bg-dark-surface-container-low hover:text-dark-on-surface'
                      }`}
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        <Icon className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
                        <span className="truncate">{item.label}</span>
                      </span>
                      {item.id === 'leave' && pendingCount > 0 && (
                        <span className="font-mono text-label-sm bg-orangebd-orange text-light-on-primary px-1.5 py-0.5 rounded tabular-nums">
                          {pendingCount}
                        </span>
                      )}
                    </button>
                  );
                })}
              </nav>
            </aside>

            {/* Main Canvas */}
            <div className="lg:col-span-9 p-gutter-lg bg-light-surface-container-low min-h-[380px]">
              {/* EXECUTIVE OVERVIEW / LEAVE / ATTENDANCE */}
              {(activeView === 'overview' || activeView === 'leave' || activeView === 'attendance') && (
                <div className="flex flex-col gap-gutter-md">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 className="font-headline text-headline-sm text-light-on-surface">
                        {activeView === 'leave'
                          ? 'Manager Leave Approval Queue'
                          : activeView === 'attendance'
                            ? 'Biometric Attendance Monitor'
                            : 'Daily Attendance & Leave Queue'}
                      </h3>
                      <p className="font-body text-body-sm text-light-on-surface-variant">
                        Real-time sync across Head Office &amp; 6 Regional Branches
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      {leaveRequests.some((r, idx) => r.status !== INITIAL_LEAVE_REQUESTS[idx].status) && (
                        <button
                          type="button"
                          onClick={resetSampleLeaves}
                          className="inline-flex items-center gap-1 font-label text-label-sm text-light-on-surface-variant hover:text-light-on-surface px-2.5 py-1.5 rounded border border-light-outline-variant bg-light-surface"
                        >
                          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Reset</span>
                        </button>
                      )}
                      <span className="font-mono text-label-sm bg-light-surface border border-light-outline-variant px-3 py-1.5 rounded text-light-on-surface">
                        Sample Preview
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-gutter-sm">
                    <div className="bg-light-surface border border-light-outline-variant rounded p-gutter-md">
                      <div className="font-label text-label-sm text-light-on-surface-variant">
                        Attendance Rate
                      </div>
                      <div className="font-headline text-headline-md text-light-on-surface tabular-nums mt-1">
                        94.1%
                      </div>
                    </div>
                    <div className="bg-light-surface border border-light-outline-variant rounded p-gutter-md">
                      <div className="font-label text-label-sm text-light-on-surface-variant">
                        On-Time Check-In
                      </div>
                      <div className="font-headline text-headline-md text-light-on-surface tabular-nums mt-1">
                        1,284
                      </div>
                    </div>
                    <div className="bg-light-surface border border-light-outline-variant rounded p-gutter-md">
                      <div className="font-label text-label-sm text-light-on-surface-variant">
                        Late Arrivals
                      </div>
                      <div className="font-headline text-headline-md text-orangebd-orange-deep tabular-nums mt-1">
                        64
                      </div>
                    </div>
                    <div className="bg-light-surface border border-light-outline-variant rounded p-gutter-md">
                      <div className="font-label text-label-sm text-light-on-surface-variant">
                        Approved Leave
                      </div>
                      <div className="font-headline text-headline-md text-light-on-surface tabular-nums mt-1">
                        {approvedCount}
                      </div>
                    </div>
                  </div>

                  {/* Interactive Data Table */}
                  <div className="bg-light-surface border border-light-outline-variant rounded overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-light-outline-variant bg-light-surface-container-low font-label text-label-sm text-light-on-surface-variant">
                          <th className="py-3 px-4">Employee</th>
                          <th className="py-3 px-4">Department</th>
                          <th className="py-3 px-4">Request Type</th>
                          <th className="py-3 px-4">Duration</th>
                          <th className="py-3 px-4">Status</th>
                          <th className="py-3 px-4 text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-light-outline-variant font-body text-body-sm">
                        {leaveRequests.map((req) => (
                          <tr key={req.id} className="hover:bg-light-surface-container-low/50">
                            <td className="py-3 px-4">
                              <div className="font-semibold text-light-on-surface">
                                {req.employee}
                              </div>
                              <div className="font-mono text-label-sm text-light-on-surface-variant">
                                {req.empId} · {req.dates}
                              </div>
                            </td>
                            <td className="py-3 px-4 text-light-on-surface-variant whitespace-nowrap">
                              {req.department}
                            </td>
                            <td className="py-3 px-4 text-light-on-surface whitespace-nowrap">
                              {req.requestType}
                            </td>
                            <td className="py-3 px-4 font-mono tabular-nums text-light-on-surface-variant whitespace-nowrap">
                              {req.duration}
                            </td>
                            <td className="py-3 px-4 whitespace-nowrap">
                              <span
                                className={`inline-block px-2.5 py-0.5 rounded-full font-label text-label-sm ${
                                  req.status === 'Approved'
                                    ? 'bg-success text-on-success'
                                    : req.status === 'Returned'
                                      ? 'bg-light-surface-container-high text-light-on-surface-variant'
                                      : 'bg-light-primary-container text-light-on-primary-container'
                                }`}
                              >
                                {req.status}
                              </span>
                            </td>
                            <td className="py-3 px-4 text-right whitespace-nowrap">
                              {req.status === 'Pending MSS' ? (
                                <div className="inline-flex items-center gap-1.5">
                                  <button
                                    type="button"
                                    onClick={() => updateLeaveStatus(req.id, 'Approved')}
                                    className="px-2.5 py-1 rounded bg-light-secondary text-light-on-secondary font-label text-label-sm hover:opacity-90"
                                  >
                                    Approve
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => updateLeaveStatus(req.id, 'Returned')}
                                    className="px-2.5 py-1 rounded border border-light-outline-variant bg-light-surface text-light-on-surface-variant font-label text-label-sm hover:bg-light-surface-container-low"
                                  >
                                    Return
                                  </button>
                                </div>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => updateLeaveStatus(req.id, 'Pending MSS')}
                                  className="font-label text-label-sm text-orangebd-orange-deep hover:underline"
                                >
                                  Reopen
                                </button>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* EMPLOYEE DIRECTORY */}
              {activeView === 'directory' && (
                <div className="flex flex-col gap-gutter-md">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h3 className="font-headline text-headline-sm text-light-on-surface">
                        Employee Directory
                      </h3>
                      <p className="font-body text-body-sm text-light-on-surface-variant">
                        Search sample records by name, ID, department, or branch
                      </p>
                    </div>
                    <div className="relative w-full sm:w-64">
                      <Search className="w-4 h-4 text-light-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search employees..."
                        aria-label="Search sample employees"
                        className="w-full pl-9 pr-3 py-2 rounded border border-light-outline-variant bg-light-surface font-body text-body-sm text-light-on-surface focus:outline-none focus:border-light-primary"
                      />
                    </div>
                  </div>

                  <div className="bg-light-surface border border-light-outline-variant rounded overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-light-outline-variant bg-light-surface-container-low font-label text-label-sm text-light-on-surface-variant">
                          <th className="py-3 px-4">Employee</th>
                          <th className="py-3 px-4">Department</th>
                          <th className="py-3 px-4">Branch</th>
                          <th className="py-3 px-4">Check-In</th>
                          <th className="py-3 px-4">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-light-outline-variant font-body text-body-sm">
                        {filteredEmployees.length > 0 ? (
                          filteredEmployees.map((emp) => (
                            <tr key={emp.id}>
                              <td className="py-3 px-4">
                                <div className="font-semibold text-light-on-surface">{emp.name}</div>
                                <div className="font-mono text-label-sm text-light-on-surface-variant">
                                  {emp.id} · {emp.designation}
                                </div>
                              </td>
                              <td className="py-3 px-4 text-light-on-surface-variant whitespace-nowrap">
                                {emp.department}
                              </td>
                              <td className="py-3 px-4 text-light-on-surface whitespace-nowrap">
                                {emp.branch}
                              </td>
                              <td className="py-3 px-4 font-mono tabular-nums text-light-on-surface-variant whitespace-nowrap">
                                {emp.checkIn}
                              </td>
                              <td className="py-3 px-4 whitespace-nowrap">
                                <span
                                  className={`inline-block px-2.5 py-0.5 rounded-full font-label text-label-sm ${
                                    emp.status === 'Present'
                                      ? 'bg-success text-on-success'
                                      : emp.status === 'Late'
                                        ? 'bg-light-primary-container text-light-on-primary-container'
                                        : 'bg-light-surface-container-high text-light-on-surface-variant'
                                  }`}
                                >
                                  {emp.status}
                                </span>
                              </td>
                            </tr>
                          ))
                        ) : (
                          <tr>
                            <td
                              colSpan={5}
                              className="py-8 px-4 text-center text-light-on-surface-variant"
                            >
                              No matching employees found for &ldquo;{searchQuery}&rdquo;.
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* PAYROLL CYCLE */}
              {activeView === 'payroll' && (
                <div className="flex flex-col gap-gutter-md">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 className="font-headline text-headline-sm text-light-on-surface">
                        December 2026 Payroll Disbursement
                      </h3>
                      <p className="font-body text-body-sm text-light-on-surface-variant">
                        Automated gross-to-net calculation with tax &amp; provident fund
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setPayrollVerified((prev) => !prev)}
                      className={`font-label text-label-sm px-3 py-1 rounded-full transition-colors ${
                        payrollVerified
                          ? 'bg-success text-on-success'
                          : 'bg-light-primary-container text-light-on-primary-container'
                      }`}
                    >
                      {payrollVerified ? 'Ready for Bank Advice' : 'Pending Final Check'}
                    </button>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-gutter-sm">
                    <div className="bg-light-surface border border-light-outline-variant rounded p-gutter-md">
                      <div className="font-label text-label-sm text-light-on-surface-variant">
                        Gross Payroll
                      </div>
                      <div className="font-headline text-headline-md text-light-on-surface tabular-nums mt-1">
                        BDT 7.18M
                      </div>
                    </div>
                    <div className="bg-light-surface border border-light-outline-variant rounded p-gutter-md">
                      <div className="font-label text-label-sm text-light-on-surface-variant">
                        Tax &amp; PF Withheld
                      </div>
                      <div className="font-headline text-headline-md text-light-on-surface tabular-nums mt-1">
                        BDT 0.76M
                      </div>
                    </div>
                    <div className="bg-light-surface border border-light-outline-variant rounded p-gutter-md">
                      <div className="font-label text-label-sm text-light-on-surface-variant">
                        Net Payable
                      </div>
                      <div className="font-headline text-headline-md text-orangebd-orange-deep tabular-nums mt-1">
                        BDT 6.42M
                      </div>
                    </div>
                    <div className="bg-light-surface border border-light-outline-variant rounded p-gutter-md">
                      <div className="font-label text-label-sm text-light-on-surface-variant">
                        Payslips Generated
                      </div>
                      <div className="font-headline text-headline-md text-light-on-surface tabular-nums mt-1">
                        1,432
                      </div>
                    </div>
                  </div>

                  <div className="bg-light-surface border border-light-outline-variant rounded p-gutter-md flex flex-col gap-3">
                    <div className="font-title text-label-lg text-light-on-surface">
                      Payroll Verification Checklist
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm font-body text-body-sm">
                      <div className="flex items-center gap-2 text-light-on-surface">
                        <CheckCircle2 className="w-[18px] h-[18px] text-success shrink-0" aria-hidden="true" />
                        <span>Attendance &amp; Overtime Locked</span>
                      </div>
                      <div className="flex items-center gap-2 text-light-on-surface">
                        <CheckCircle2 className="w-[18px] h-[18px] text-success shrink-0" aria-hidden="true" />
                        <span>Statutory Tax Slabs Applied</span>
                      </div>
                      <div className="flex items-center gap-2 text-light-on-surface">
                        <CheckCircle2 className="w-[18px] h-[18px] text-success shrink-0" aria-hidden="true" />
                        <span>ESS Payslip Portal Ready</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-light-surface border border-light-outline-variant rounded overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-light-outline-variant bg-light-surface-container-low font-label text-label-sm text-light-on-surface-variant">
                          <th className="py-3 px-4">Employee</th>
                          <th className="py-3 px-4">Department</th>
                          <th className="py-3 px-4 text-right">Net Payable</th>
                          <th className="py-3 px-4 text-right">Slip Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-light-outline-variant font-body text-body-sm">
                        {SAMPLE_EMPLOYEES.slice(0, 4).map((emp) => (
                          <tr key={emp.id}>
                            <td className="py-2.5 px-4 font-semibold text-light-on-surface">
                              {emp.name}
                            </td>
                            <td className="py-2.5 px-4 text-light-on-surface-variant">
                              {emp.department}
                            </td>
                            <td className="py-2.5 px-4 text-right font-mono tabular-nums text-light-on-surface">
                              {emp.netSalary}
                            </td>
                            <td className="py-2.5 px-4 text-right font-label text-label-sm text-success">
                              Published
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* APPRAISALS & KPIs */}
              {activeView === 'appraisals' && (
                <div className="flex flex-col gap-gutter-md">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 className="font-headline text-headline-sm text-light-on-surface">
                        Annual Appraisal &amp; KPI Scorecard
                      </h3>
                      <p className="font-body text-body-sm text-light-on-surface-variant">
                        Weighted goal completion and calibration status across branches
                      </p>
                    </div>
                    <span className="font-mono text-label-sm bg-light-surface border border-light-outline-variant px-3 py-1.5 rounded text-light-on-surface">
                      FY 2026 Cycle
                    </span>
                  </div>

                  <div className="bg-light-surface border border-light-outline-variant rounded overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-light-outline-variant bg-light-surface-container-low font-label text-label-sm text-light-on-surface-variant">
                          <th className="py-3 px-4">Employee</th>
                          <th className="py-3 px-4">Department</th>
                          <th className="py-3 px-4">KPI Score</th>
                          <th className="py-3 px-4 text-right">Calibration</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-light-outline-variant font-body text-body-sm">
                        {SAMPLE_EMPLOYEES.map((emp) => (
                          <tr key={emp.id}>
                            <td className="py-3 px-4 font-semibold text-light-on-surface">
                              {emp.name}
                            </td>
                            <td className="py-3 px-4 text-light-on-surface-variant">
                              {emp.department}
                            </td>
                            <td className="py-3 px-4">
                              <div className="flex items-center gap-3">
                                <div className="w-24 h-2 bg-light-surface-container rounded-full overflow-hidden">
                                  <div
                                    className="h-full bg-orangebd-orange rounded-full"
                                    style={{ width: emp.kpiScore }}
                                  />
                                </div>
                                <span className="font-mono tabular-nums text-light-on-surface">
                                  {emp.kpiScore}
                                </span>
                              </div>
                            </td>
                            <td className="py-3 px-4 text-right font-label text-label-sm text-success">
                              Reviewed
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
