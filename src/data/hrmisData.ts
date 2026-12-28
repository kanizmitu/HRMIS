import type { IconName } from '../components/Icons';

export interface HRModule {
  id: string;
  name: string;
  shortName: string;
  menuDesc: string;
  cardDesc: string;
  category: 'Core & Structure' | 'Time & Payroll' | 'Talent Lifecycle' | 'Self-Service & Exit';
  icon: IconName;
  tagline: string;
  overview: string;
  capabilities: string[];
  workflow: { step: string; title: string; detail: string }[];
  metrics: { label: string; value: string; note: string }[];
  integrations: string[];
}

export const HR_MODULES: HRModule[] = [
  {
    id: 'employees',
    name: 'Employees',
    shortName: 'Employees',
    menuDesc: 'Unified staff profiles & records',
    cardDesc: 'Centralized digital personnel files, employment histories, contracts, and searchable directory.',
    category: 'Core & Structure',
    icon: 'badge',
    tagline: 'One accurate digital record for every person across your branches.',
    overview:
      'Replace scattered spreadsheets and filing cabinets with a structured employee database. Track personal details, job histories, promotions, transfers, contracts, emergency contacts, and statutory documents with full version history.',
    capabilities: [
      'Digital personnel dossiers with document expiry alerts',
      'Job history, promotion, increment, and branch transfer tracking',
      'Multi-branch searchable employee directory with role filters',
      'Custom fields for contract terms, IDs, and nominee details',
      'Automated employee ID generation and confirmation workflows',
      'Exportable headcount, tenure, and demographic registers',
    ],
    workflow: [
      { step: '01', title: 'Create Profile', detail: 'Auto-populated directly from approved Recruitment offers or bulk Excel import.' },
      { step: '02', title: 'Assign Structure', detail: 'Map branch, department, grade, cost center, and reporting supervisor.' },
      { step: '03', title: 'Track Lifecycle', detail: 'Log confirmations, transfers, renewals, and policy acknowledgements.' },
    ],
    metrics: [
      { label: 'Active Profiles', value: '1,432', note: 'Across 7 branches' },
      { label: 'Profile Completeness', value: '98.4%', note: 'Verified records' },
      { label: 'Pending Renewals', value: '12', note: 'Next 30 days' },
    ],
    integrations: ['Organization Management', 'Attendance', 'Payroll', 'Employee Self Service (ESS)'],
  },
  {
    id: 'organization',
    name: 'Organization Management',
    shortName: 'Organization Management',
    menuDesc: 'Departments, grades & org charts',
    cardDesc: 'Define companies, branches, departments, pay grades, and dynamic reporting hierarchies.',
    category: 'Core & Structure',
    icon: 'account_tree',
    tagline: 'Model multi-entity structures, pay scales, and reporting lines cleanly.',
    overview:
      'Build an accurate blueprint of your enterprise—from holding companies and regional offices to departments, units, designations, and salary grades. Changes automatically propagate into approval routing and payroll cost centers.',
    capabilities: [
      'Multi-company and multi-branch hierarchy management',
      'Visual interactive org charts generated from live reporting lines',
      'Job grade, band, and designation matrix linked to pay structures',
      'Approved headcount budgets and vacant position tracking',
      'Cost center and project code mapping for finance reconciliation',
      'Effective-dated restructuring without breaking historical reports',
    ],
    workflow: [
      { step: '01', title: 'Define Entities', detail: 'Configure legal entities, regional branches, and work locations.' },
      { step: '02', title: 'Map Grades', detail: 'Set up designations, reporting trees, and budgeted seat counts.' },
      { step: '03', title: 'Drive Routing', detail: 'Leave, requisition, and appraisal approvals follow the live hierarchy.' },
    ],
    metrics: [
      { label: 'Branches', value: '7', note: 'Head office + 6 regional' },
      { label: 'Departments', value: '18', note: 'Active cost centers' },
      { label: 'Open Positions', value: '26', note: 'Approved headcount' },
    ],
    integrations: ['Employees', 'Recruitment', 'Manager Self Service (MSS)', 'Compliance'],
  },
  {
    id: 'compliance',
    name: 'Compliance',
    shortName: 'Compliance',
    menuDesc: 'Labor laws, policies & audits',
    cardDesc: 'Enforce labor policies, track document expirations, and maintain complete audit logs.',
    category: 'Core & Structure',
    icon: 'verified_user',
    tagline: 'Stay audit-ready with enforceable HR policies and immutable trails.',
    overview:
      'Maintain statutory compliance with Bangladesh labor laws and internal governance standards. Track policy acknowledgements, disciplinary logs, safety certifications, and role-based system access from a single audit workspace.',
    capabilities: [
      'Role-based access control (RBAC) with granular field permissions',
      'Complete audit trail logging every create, edit, and approval event',
      'Policy repository with mandatory digital employee acknowledgement',
      'Visa, work permit, NID, and license expiration tracking',
      'Grievance, show-cause, and disciplinary case management',
      'One-click statutory registers and inspection-ready exports',
    ],
    workflow: [
      { step: '01', title: 'Publish Policy', detail: 'Upload HR handbooks and statutory guidelines with effective dates.' },
      { step: '02', title: 'Enforce Rules', detail: 'System checks overtime caps, leave limits, and tax slabs automatically.' },
      { step: '03', title: 'Audit & Export', detail: 'Generate timestamped verification reports for internal or external audits.' },
    ],
    metrics: [
      { label: 'Audit Readiness', value: '100%', note: 'Logs verified' },
      { label: 'Policies Accepted', value: '96.2%', note: 'Current FY cycle' },
      { label: 'Expiring Docs', value: '9', note: 'Flagged for renewal' },
    ],
    integrations: ['Employees', 'Payroll', 'Attendance', 'Separation & Exit'],
  },
  {
    id: 'attendance',
    name: 'Attendance',
    shortName: 'Attendance',
    menuDesc: 'Biometric & geo-fenced tracking',
    cardDesc: 'Real-time biometric integration, shift rosters, geo-fenced check-ins, and overtime logs.',
    category: 'Time & Payroll',
    icon: 'schedule',
    tagline: 'Real-time shift, biometric, and mobile check-ins synced to payroll.',
    overview:
      'Eliminate manual muster rolls by pulling logs directly from biometric devices, RFID gates, and geo-fenced mobile check-ins. Handle rotating shifts, grace periods, late penalties, and overtime approvals with complete clarity.',
    capabilities: [
      'Direct integration with ZKTeco and standard biometric terminals',
      'Geo-fenced web and mobile check-in for remote or field staff',
      'Flexible shift rosters, night shifts, and weekend swap rules',
      'Automated late arrival, early exit, and absent calculations',
      'Overtime pre-approval and multiplier rules synced to payroll',
      'Manual adjustment request workflow with supervisor approval',
    ],
    workflow: [
      { step: '01', title: 'Capture Logs', detail: 'Sync punches automatically from branch terminals and mobile apps.' },
      { step: '02', title: 'Apply Rules', detail: 'Evaluate shifts, holidays, grace windows, and approved leaves.' },
      { step: '03', title: 'Lock for Payroll', detail: 'Reconcile exceptions once per cycle and pass verified days to Payroll.' },
    ],
    metrics: [
      { label: 'Present Today', value: '1,348', note: '94.1% on-site' },
      { label: 'On-Time Check-In', value: '1,284', note: 'Before 9:15 AM' },
      { label: 'Late Arrivals', value: '64', note: 'Flagged for review' },
    ],
    integrations: ['Leave', 'Payroll', 'Employee Self Service (ESS)', 'Manager Self Service (MSS)'],
  },
  {
    id: 'leave',
    name: 'Leave',
    shortName: 'Leave',
    menuDesc: 'Balances, accruals & approvals',
    cardDesc: 'Automated leave accruals, policy rules, holiday calendars, and multi-tier approval routing.',
    category: 'Time & Payroll',
    icon: 'event_available',
    tagline: 'Automated leave policies, live balances, and fast multi-tier approvals.',
    overview:
      'Stop tracking leave balances in disconnected sheets. Configure annual, casual, sick, maternity, paternity, and compensatory leave policies with automatic monthly accrual, carry-forward caps, encashment rules, and holiday calendars.',
    capabilities: [
      'Configurable leave types, accrual frequencies, and carry-forward limits',
      'Branch-specific public and festival holiday calendars',
      'Multi-level approval workflows with delegation and reminders',
      'Sandwich rule, half-day, and short-leave handling',
      'Team leave calendar to prevent staffing conflicts',
      'Automatic deduction or encashment handoff to monthly payroll',
    ],
    workflow: [
      { step: '01', title: 'Employee Applies', detail: 'Checks live balance and submits dates with optional attachment via ESS.' },
      { step: '02', title: 'Manager Reviews', detail: 'Views team calendar coverage and approves or returns in one click.' },
      { step: '03', title: 'Syncs Everywhere', detail: 'Attendance marks approved leave and Payroll adjusts unpaid days.' },
    ],
    metrics: [
      { label: 'Pending Requests', value: '24', note: '14 annual · 10 medical/casual' },
      { label: 'On Leave Today', value: '62', note: 'All branches' },
      { label: 'Avg. Approval Time', value: '3.4 hrs', note: 'Dec 2026' },
    ],
    integrations: ['Attendance', 'Payroll', 'Employee Self Service (ESS)', 'Manager Self Service (MSS)'],
  },
  {
    id: 'payroll',
    name: 'Payroll',
    shortName: 'Payroll',
    menuDesc: 'Salary runs, tax & payslips',
    cardDesc: 'Automated salary processing, tax & provident fund deductions, bank advice, and payslips.',
    category: 'Time & Payroll',
    icon: 'payments',
    tagline: 'Accurate, compliant salary runs completed in hours instead of days.',
    overview:
      'Generate error-free payroll directly from locked attendance, leave, and overtime data. Configure earnings, allowances, festival bonuses, income tax slabs, provident fund contributions, loan deductions, and bank disbursement files.',
    capabilities: [
      'Flexible salary structures with basic, HRA, medical, and custom allowances',
      'Automated gross-to-net calculation with statutory tax slab deductions',
      'Provident fund, gratuity, and employee loan repayment schedules',
      'Festival bonus, arrears, and off-cycle settlement processing',
      'Bank advice file generation and accounting journal exports',
      'Branded digital payslips and annual tax certificates inside ESS',
    ],
    workflow: [
      { step: '01', title: 'Lock Inputs', detail: 'Import approved attendance, unpaid leave, overtime, and variable pay.' },
      { step: '02', title: 'Verify Register', detail: 'Review variances against prior cycle and apply statutory tax checks.' },
      { step: '03', title: 'Disburse & Publish', detail: 'Export bank advice sheets and release digital payslips to ESS.' },
    ],
    metrics: [
      { label: 'Gross Payroll', value: 'BDT 7.18M', note: 'Dec 2026 cycle' },
      { label: 'Net Payable', value: 'BDT 6.42M', note: 'Verified total' },
      { label: 'Payslips Ready', value: '1,432', note: 'Published to ESS' },
    ],
    integrations: ['Attendance', 'Leave', 'Compliance', 'Employee Self Service (ESS)'],
  },
  {
    id: 'recruitment',
    name: 'Recruitment',
    shortName: 'Recruitment',
    menuDesc: 'Hiring pipelines & interviews',
    cardDesc: 'Manage job requisitions, applicant tracking, interview scoring, and offer approvals.',
    category: 'Talent Lifecycle',
    icon: 'person_search',
    tagline: 'Move from approved headcount requisition to signed offer without friction.',
    overview:
      'Streamline end-to-end hiring with structured requisition approvals, branded job postings, candidate pipeline tracking, collaborative interview scorecards, and seamless conversion of selected hires into employee records.',
    capabilities: [
      'Departmental manpower requisition and budget approval workflow',
      'Centralized applicant tracking pipeline with stage filters',
      'Structured interview scheduling and panel scoring rubrics',
      'Offer letter templates with salary approval checkpoints',
      'Talent pool tagging for future hiring campaigns',
      'One-click candidate-to-employee onboarding conversion',
    ],
    workflow: [
      { step: '01', title: 'Requisition', detail: 'Hiring manager requests a role against approved headcount budget.' },
      { step: '02', title: 'Shortlist & Score', detail: 'HR screens CVs and interview panels submit structured evaluations.' },
      { step: '03', title: 'Offer & Onboard', detail: 'Approved candidates receive offer letters and auto-create staff profiles.' },
    ],
    metrics: [
      { label: 'Open Requisitions', value: '18', note: 'Across 6 departments' },
      { label: 'Active Candidates', value: '214', note: 'In pipeline' },
      { label: 'Avg. Time to Hire', value: '21 days', note: 'Q4 2026' },
    ],
    integrations: ['Organization Management', 'Employees', 'Manager Self Service (MSS)'],
  },
  {
    id: 'performance',
    name: 'Performance',
    shortName: 'Performance',
    menuDesc: 'KPIs, OKRs & appraisals',
    cardDesc: 'Goal setting, KPI & OKR tracking, structured appraisal cycles, and review scorecards.',
    category: 'Talent Lifecycle',
    icon: 'trending_up',
    tagline: 'Align individual goals with business outcomes through transparent reviews.',
    overview:
      'Run fair, structured annual and quarterly appraisal cycles. Cascade organizational OKRs into individual KPIs, collect self and manager evaluations, calibrate ratings across departments, and link outcomes directly to increments.',
    capabilities: [
      'Weighted KPI and OKR goal templates by department or role',
      'Configurable annual, semi-annual, and probation review cycles',
      'Self-assessment, manager evaluation, and 360-degree feedback forms',
      'Rating calibration views and bell-curve distribution summaries',
      'Training need identification linked directly to skill gaps',
      'Increment and promotion recommendation workflows',
    ],
    workflow: [
      { step: '01', title: 'Set Goals', detail: 'Managers and employees agree on measurable weighted KPIs.' },
      { step: '02', title: 'Evaluate', detail: 'Complete mid-year check-ins, self-reviews, and manager scoring.' },
      { step: '03', title: 'Calibrate', detail: 'Leadership finalizes ratings and feeds approved increments to Payroll.' },
    ],
    metrics: [
      { label: 'Reviews Completed', value: '89%', note: 'Annual cycle' },
      { label: 'Goals Aligned', value: '1,390', note: 'KPIs tracked' },
      { label: 'Pending Calibration', value: '3', note: 'Departments' },
    ],
    integrations: ['Training & Development', 'Payroll', 'Manager Self Service (MSS)', 'Employee Self Service (ESS)'],
  },
  {
    id: 'training',
    name: 'Training & Development',
    shortName: 'Training & Development',
    menuDesc: 'Programs & skill matrices',
    cardDesc: 'Plan skill programs, track session attendance, manage certifications, and close skill gaps.',
    category: 'Talent Lifecycle',
    icon: 'school',
    tagline: 'Build workforce capability with planned programs and verified certifications.',
    overview:
      'Organize internal workshops, external certifications, and mandatory compliance trainings. Monitor budgets, participant nominations, session attendance, trainer feedback, and post-training effectiveness across every department.',
    capabilities: [
      'Annual training calendar, batch scheduling, and budget tracking',
      'Manager nomination and employee self-enrollment workflows',
      'Session attendance logs and digital certificate repository',
      'Department skill matrices linked to Performance review gaps',
      'Trainer profiles, venue coordination, and feedback surveys',
      'Automated renewal alerts for expiring mandatory certifications',
    ],
    workflow: [
      { step: '01', title: 'Identify Gaps', detail: 'Pull skill needs directly from annual Performance appraisals.' },
      { step: '02', title: 'Run Sessions', detail: 'Schedule batches, enroll staff, and record attendance logs.' },
      { step: '03', title: 'Track Outcomes', detail: 'Store certificates and measure post-training feedback scores.' },
    ],
    metrics: [
      { label: 'Active Programs', value: '14', note: 'Q4 2026 schedule' },
      { label: 'Avg. Hours / Staff', value: '18.5 hrs', note: 'YTD completion' },
      { label: 'Certifications', value: '412', note: 'Verified records' },
    ],
    integrations: ['Performance', 'Employees', 'Compliance', 'Employee Self Service (ESS)'],
  },
  {
    id: 'ess',
    name: 'Employee Self Service (ESS)',
    shortName: 'Employee Self Service (ESS)',
    menuDesc: 'Payslips, leave & profile portal',
    cardDesc: 'Empower staff to apply for leave, download payslips, and update personal info anytime.',
    category: 'Self-Service & Exit',
    icon: 'smartphone',
    tagline: 'Give every employee instant self-service access from web or mobile.',
    overview:
      'Reduce repetitive HR desk inquiries by letting employees handle everyday requests themselves. Staff can view daily attendance, submit leave or adjustment requests, download monthly payslips and tax certificates, and track appraisals.',
    capabilities: [
      'Live leave balances, holiday calendar, and instant applications',
      'Daily punch logs with missing-punch correction requests',
      'Secure download of monthly payslips and annual tax statements',
      'Personal contact, bank, and emergency info update requests',
      'Company policy library, announcements, and org directory',
      'Self-appraisal submission and training enrollment tracking',
    ],
    workflow: [
      { step: '01', title: 'Sign In Securely', detail: 'Employees access their personal workspace via desktop or mobile.' },
      { step: '02', title: 'Submit Requests', detail: 'File leaves, reimbursements, or document updates in seconds.' },
      { step: '03', title: 'Track Status', detail: 'Receive instant updates as requests move through MSS and HR.' },
    ],
    metrics: [
      { label: 'Monthly Active Staff', value: '94%', note: 'Self-service adoption' },
      { label: 'Payslips Downloaded', value: '1,388', note: 'Latest cycle' },
      { label: 'Ticket Reduction', value: '62%', note: 'Routine HR queries' },
    ],
    integrations: ['Attendance', 'Leave', 'Payroll', 'Performance'],
  },
  {
    id: 'mss',
    name: 'Manager Self Service (MSS)',
    shortName: 'Manager Self Service (MSS)',
    menuDesc: 'Team approvals & oversight',
    cardDesc: 'Give department heads one-click approvals, team attendance visibility, and review tools.',
    category: 'Self-Service & Exit',
    icon: 'supervisor_account',
    tagline: 'Equip team leads with clear daily visibility and faster approvals.',
    overview:
      'Managers shouldn’t wait for monthly HR spreadsheets to know who is absent or overworked. MSS surfaces live team attendance, pending leave requests, overtime logs, probation reminders, and KPI review queues in one focused view.',
    capabilities: [
      'Unified approval inbox for leaves, attendance adjustments, and overtime',
      'Live daily team presence board and overlapping leave warnings',
      'Delegation settings to route approvals during manager absence',
      'Structured probation confirmation and KPI review forms',
      'Team headcount, vacancy requisition, and training nomination tools',
      'Downloadable department attendance and leave summaries',
    ],
    workflow: [
      { step: '01', title: 'Monitor Team', detail: 'View daily check-ins, late arrivals, and upcoming team leaves.' },
      { step: '02', title: 'Act Quickly', detail: 'Approve or return requests with optional remarks in one click.' },
      { step: '03', title: 'Guide Growth', detail: 'Complete appraisals and nominate staff for targeted training.' },
    ],
    metrics: [
      { label: 'Active Managers', value: '86', note: 'Department & branch heads' },
      { label: 'Approval SLA', value: '94.8%', note: 'Within 24 hours' },
      { label: 'Pending Reviews', value: '11', note: 'Team appraisals' },
    ],
    integrations: ['Attendance', 'Leave', 'Performance', 'Recruitment'],
  },
  {
    id: 'separation',
    name: 'Separation & Exit',
    shortName: 'Separation & Exit',
    menuDesc: 'Clearance & final settlement',
    cardDesc: 'Standardize resignations, departmental clearance checklists, exit interviews, and settlements.',
    category: 'Self-Service & Exit',
    icon: 'logout',
    tagline: 'Ensure smooth handovers, complete asset recovery, and accurate settlements.',
    overview:
      'Manage resignations, retirements, contract completions, and terminations with consistent governance. Automate multi-department clearance checklists (IT, Admin, Finance, Line Manager), conduct structured exit interviews, and calculate final dues.',
    capabilities: [
      'Digital resignation submission and notice-period buyout calculation',
      'Parallel clearance checklists across IT, Admin, Finance, and Supervisor',
      'Company asset return verification before settlement release',
      'Structured exit interview questionnaires and attrition analytics',
      'Automated final settlement including leave encashment, PF, and gratuity',
      'Release letter, experience certificate, and alumni archive records',
    ],
    workflow: [
      { step: '01', title: 'Initiate Exit', detail: 'Employee submits notice or HR logs separation effective date.' },
      { step: '02', title: 'Clearance Matrix', detail: 'IT, Finance, Admin, and Manager sign off assets and pending dues.' },
      { step: '03', title: 'Final Settlement', detail: 'Payroll computes final payout, generates letters, and archives profile.' },
    ],
    metrics: [
      { label: 'Active Clearances', value: '6', note: 'In progress' },
      { label: 'Avg. Closure Time', value: '4.2 days', note: 'From last working day' },
      { label: 'Asset Recovery', value: '100%', note: 'Q4 2026 exits' },
    ],
    integrations: ['Employees', 'Payroll', 'Compliance', 'Manager Self Service (MSS)'],
  },
];

export const MODULE_CATEGORIES: HRModule['category'][] = [
  'Core & Structure',
  'Time & Payroll',
  'Talent Lifecycle',
  'Self-Service & Exit',
];

export interface LifecycleStage {
  number: string;
  title: string;
  subtitle: string;
  moduleId: string;
  handoff: string;
  isFinal?: boolean;
}

export const LIFECYCLE_STAGES: LifecycleStage[] = [
  {
    number: '01',
    title: 'Recruitment',
    subtitle: 'Sourcing & selection',
    moduleId: 'recruitment',
    handoff: 'Approved offer packets automatically seed candidate data into Onboarding.',
  },
  {
    number: '02',
    title: 'Onboarding',
    subtitle: 'Joining & orientation',
    moduleId: 'employees',
    handoff: 'Digital joining checklists collect documents, bank info, and policy sign-offs.',
  },
  {
    number: '03',
    title: 'Employee Management',
    subtitle: 'Core profile & role',
    moduleId: 'employees',
    handoff: 'Assigned branch, department, grade, and supervisor drive every downstream rule.',
  },
  {
    number: '04',
    title: 'Attendance',
    subtitle: 'Daily logs & shifts',
    moduleId: 'attendance',
    handoff: 'Biometric and geo-fenced check-ins feed daily presence and overtime logs.',
  },
  {
    number: '05',
    title: 'Leave',
    subtitle: 'Balances & approvals',
    moduleId: 'leave',
    handoff: 'Approved leave requests update attendance rosters and unpaid-day registers.',
  },
  {
    number: '06',
    title: 'Payroll',
    subtitle: 'Salaries & deductions',
    moduleId: 'payroll',
    handoff: 'Locked attendance and leave inputs calculate net salary, tax, and payslips.',
  },
  {
    number: '07',
    title: 'Performance',
    subtitle: 'KPIs & appraisals',
    moduleId: 'performance',
    handoff: 'Appraisal scores drive increment proposals and highlight skill gaps for training.',
  },
  {
    number: '08',
    title: 'Training & Development',
    subtitle: 'Upskilling & growth',
    moduleId: 'training',
    handoff: 'Targeted sessions and certifications update employee competency profiles.',
  },
  {
    number: '09',
    title: 'Separation & Exit',
    subtitle: 'Clearance & settlement',
    moduleId: 'separation',
    handoff: 'Departmental clearance closes access, verifies assets, and triggers final payout.',
    isFinal: true,
  },
];

export const KEY_BENEFITS: { icon: IconName; title: string; desc: string }[] = [
  {
    icon: 'bolt',
    title: 'Reduce Manual HR Work',
    desc: 'Eliminate repetitive spreadsheet entry across attendance reconciliation, leave tracking, and monthly salary runs.',
  },
  {
    icon: 'speed',
    title: 'Improve Operational Efficiency',
    desc: 'Accelerate approvals and cross-department handoffs with automated routing and instant notifications.',
  },
  {
    icon: 'folder_shared',
    title: 'Centralize Employee Information',
    desc: 'Keep contracts, compliance documents, attendance history, and appraisals in one secure directory.',
  },
  {
    icon: 'visibility',
    title: 'Increase Transparency',
    desc: 'Give employees and managers clear visibility into leave balances, shift schedules, and review criteria.',
  },
  {
    icon: 'insights',
    title: 'Improve Decision Making',
    desc: 'Turn workforce attendance, attrition, and payroll cost data into actionable executive reports.',
  },
  {
    icon: 'sentiment_satisfied',
    title: 'Enhance Employee Experience',
    desc: 'Deliver fast self-service access for payslips, leave requests, and profile updates from any device.',
  },
];

export const STAKEHOLDERS: { icon: IconName; title: string; desc: string }[] = [
  {
    icon: 'admin_panel_settings',
    title: 'HR Administrators',
    desc: 'Automate payroll cycles, configure leave & shift policies, enforce compliance, and generate audit-ready reports in minutes.',
  },
  {
    icon: 'supervisor_account',
    title: 'Managers',
    desc: 'Approve team leave requests, monitor daily attendance, and conduct structured KPI appraisals from Manager Self Service.',
  },
  {
    icon: 'person',
    title: 'Employees',
    desc: 'Check leave balances, submit requests, download monthly payslips, and track training goals through Employee Self Service.',
  },
  {
    icon: 'monitoring',
    title: 'Leadership',
    desc: 'Gain real-time visibility into headcount distribution, payroll budgets, and workforce productivity across every branch.',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'Can we deploy HRMIS on-cloud or on-premise?',
    answer:
      'Yes. HRMIS by OrangeBD supports both managed cloud hosting and dedicated on-premise or private data-center deployments.',
  },
  {
    question: 'Does HRMIS integrate with biometric attendance devices?',
    answer:
      'Yes. Our Attendance module syncs directly with standard biometric terminals and REST APIs for real-time shift and overtime tracking.',
  },
  {
    question: 'Can we start with core modules and add more later?',
    answer:
      'Yes. You can begin with Employees, Attendance, Leave, and Payroll, then activate Recruitment, Performance, or Training whenever your team is ready.',
  },
  {
    question: 'How long does implementation and data migration take?',
    answer:
      'Typical implementations go live in 2 to 4 weeks, including employee master-data import, policy configuration, and HR/manager training.',
  },
];

export interface PricingPlan {
  id: string;
  name: string;
  audience: string;
  monthlyPrice: string;
  annualPrice: string;
  unit: string;
  recommended?: boolean;
  modulesIncluded: string;
  features: string[];
  ctaLabel: string;
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'core',
    name: 'Core HR',
    audience: 'Growing teams (25–150 employees)',
    monthlyPrice: 'BDT 180',
    annualPrice: 'BDT 145',
    unit: 'per employee / month',
    modulesIncluded: '4 Core Modules',
    features: [
      'Employees & Organization Management',
      'Biometric & Geo-Fenced Attendance',
      'Leave Policies & Holiday Calendars',
      'Employee Self Service (ESS) Portal',
      'Standard email & onboarding support',
    ],
    ctaLabel: 'Request Core Demo',
  },
  {
    id: 'growth',
    name: 'Business Suite',
    audience: 'Mid-size organizations (150–750 employees)',
    monthlyPrice: 'BDT 260',
    annualPrice: 'BDT 210',
    unit: 'per employee / month',
    recommended: true,
    modulesIncluded: '8 Integrated Modules',
    features: [
      'Everything in Core HR',
      'Automated Payroll, Tax & Provident Fund',
      'Manager Self Service (MSS) Approvals',
      'Recruitment & Applicant Tracking',
      'Performance KPIs & Appraisal Cycles',
      'Dedicated implementation specialist',
    ],
    ctaLabel: 'Request Business Demo',
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    audience: 'Large & multi-branch groups (750+ employees)',
    monthlyPrice: 'Custom',
    annualPrice: 'Custom',
    unit: 'tailored licensing & hosting',
    modulesIncluded: 'All 12 Modules',
    features: [
      'All 12 HRMIS Modules including Training, Compliance & Exit',
      'Cloud, Private Data Center, or On-Premise deployment',
      'Custom ERP, banking, & biometric API integrations',
      'Role-based multi-entity governance & audit logs',
      'Priority SLA & on-site training workshops',
    ],
    ctaLabel: 'Talk to Sales',
  },
];

// Interactive Sample Workspace Data
export interface SampleLeaveRequest {
  id: string;
  employee: string;
  empId: string;
  department: string;
  requestType: 'Annual Leave' | 'Medical Leave' | 'Casual Leave';
  duration: string;
  dates: string;
  status: 'Pending MSS' | 'Approved' | 'Returned';
}

export const INITIAL_LEAVE_REQUESTS: SampleLeaveRequest[] = [
  {
    id: 'LV-2041',
    employee: 'Farhana Rahman',
    empId: 'EMP-0118',
    department: 'Engineering',
    requestType: 'Annual Leave',
    duration: '3 Days',
    dates: 'Jan 04 – Jan 06',
    status: 'Pending MSS',
  },
  {
    id: 'LV-2042',
    employee: 'Mahmudul Hasan',
    empId: 'EMP-0084',
    department: 'Finance',
    requestType: 'Medical Leave',
    duration: '2 Days',
    dates: 'Dec 26 – Dec 27',
    status: 'Approved',
  },
  {
    id: 'LV-2043',
    employee: 'Sadia Afrin',
    empId: 'EMP-0245',
    department: 'Operations',
    requestType: 'Casual Leave',
    duration: '1 Day',
    dates: 'Dec 27',
    status: 'Approved',
  },
  {
    id: 'LV-2044',
    employee: 'Tanvir Ahmed',
    empId: 'EMP-0192',
    department: 'Sales & Support',
    requestType: 'Annual Leave',
    duration: '4 Days',
    dates: 'Jan 12 – Jan 15',
    status: 'Pending MSS',
  },
];

export interface SampleEmployee {
  id: string;
  name: string;
  designation: string;
  department: string;
  branch: string;
  status: 'Present' | 'On Leave' | 'Late';
  checkIn: string;
  netSalary: string;
  kpiScore: string;
}

export const SAMPLE_EMPLOYEES: SampleEmployee[] = [
  {
    id: 'EMP-0118',
    name: 'Farhana Rahman',
    designation: 'Senior Software Engineer',
    department: 'Engineering',
    branch: 'Dhaka HQ',
    status: 'Present',
    checkIn: '08:54 AM',
    netSalary: 'BDT 98,500',
    kpiScore: '92%',
  },
  {
    id: 'EMP-0084',
    name: 'Mahmudul Hasan',
    designation: 'Finance Manager',
    department: 'Finance',
    branch: 'Dhaka HQ',
    status: 'On Leave',
    checkIn: '—',
    netSalary: 'BDT 112,000',
    kpiScore: '89%',
  },
  {
    id: 'EMP-0245',
    name: 'Sadia Afrin',
    designation: 'Operations Coordinator',
    department: 'Operations',
    branch: 'Chattogram Branch',
    status: 'On Leave',
    checkIn: '—',
    netSalary: 'BDT 54,200',
    kpiScore: '95%',
  },
  {
    id: 'EMP-0192',
    name: 'Tanvir Ahmed',
    designation: 'Enterprise Account Lead',
    department: 'Sales & Support',
    branch: 'Dhaka HQ',
    status: 'Late',
    checkIn: '09:38 AM',
    netSalary: 'BDT 76,400',
    kpiScore: '84%',
  },
  {
    id: 'EMP-0304',
    name: 'Nusrat Jahan',
    designation: 'HR Operations Specialist',
    department: 'Finance & Admin',
    branch: 'Sylhet Branch',
    status: 'Present',
    checkIn: '08:47 AM',
    netSalary: 'BDT 61,800',
    kpiScore: '91%',
  },
  {
    id: 'EMP-0327',
    name: 'Rafiqul Islam',
    designation: 'QA Automation Lead',
    department: 'Engineering',
    branch: 'Dhaka HQ',
    status: 'Present',
    checkIn: '09:02 AM',
    netSalary: 'BDT 88,000',
    kpiScore: '90%',
  },
];

export const ORANGEBD_LOGO_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrBBLFe9tnuW66V1QABn-NPxpIZFXIxWEjR-C0vjDCuJnsqZAJrMCG_Ki26OYGKB2GGMV596VADfRotGEYKFc8x5bjTYpcCi2KiUlx61tFWu4lRdemHUk21uoAYA917gU88OHZh1TZ_LNGJL2FxJxBNTnCGa-H3VyVzgWdPwFBk2DBq9J5yXxNCYsDtSCewhS_9qRzdSv4JOeezVUDoFVv8W86OfRVHHmmSyDjIpq_9NEwmxYBLltX8MmBm6';
