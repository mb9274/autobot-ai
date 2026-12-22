export const ROBOT_ACTIVITIES = [
  {
    id: 'browse',
    label: 'Browsing the internet',
    category: 'Web Browser',
    prompt: 'Browse latest enterprise AI benchmarks and extract key pricing metrics.',
    steps: [
      'Launching sandboxed browser session...',
      'Navigating to target sources and extracting structured tables...',
      'Verifying citations and compiling browser summary...',
    ],
    outputSummary:
      'Collected 12 pricing and latency data points across 4 providers and saved a structured comparison brief.',
  },
  {
    id: 'apps',
    label: 'Opening applications',
    category: 'Computer Control',
    prompt: 'Open workspace spreadsheet and prepare weekly KPI template.',
    steps: [
      'Initializing desktop application bridge...',
      'Opening spreadsheet workspace and loading Q4 KPI template...',
      'Validating formulas and saving ready-to-use workbook...',
    ],
    outputSummary:
      'Prepared weekly KPI workbook with automated variance formulas and executive summary tab.',
  },
  {
    id: 'docs',
    label: 'Reading documents',
    category: 'Document Analysis',
    prompt: 'Read quarterly operations PDFs and highlight action items.',
    steps: [
      'Parsing PDF text and section headings...',
      'Extracting deliverables, owners, and due dates...',
      'Formatting action-item digest for leadership review...',
    ],
    outputSummary:
      'Extracted 9 action items across 3 operations memos with owners and target dates.',
  },
  {
    id: 'reports',
    label: 'Creating reports',
    category: 'Document Studio',
    prompt: 'Create an executive summary report for our Q1 automation roadmap.',
    steps: [
      'Structuring executive narrative and KPI highlights...',
      'Generating clean tables and milestone timeline...',
      'Finalizing Markdown and PDF-ready report...',
    ],
    outputSummary:
      'Drafted a 4-section Q1 Automation Roadmap report ready for stakeholder sign-off.',
  },
  {
    id: 'files',
    label: 'Organising files',
    category: 'File Management',
    prompt: 'Organise project assets by date, department, and naming standard.',
    steps: [
      'Scanning target workspace directory...',
      'Applying YYYY-MM-DD_Dept_Title naming convention...',
      'Archiving duplicates and writing manifest log...',
    ],
    outputSummary:
      'Organised 42 files into 5 structured folders and logged a clean audit manifest.',
  },
  {
    id: 'experiments',
    label: 'Running experiments',
    category: 'R&D Lab',
    prompt: 'Run prompt-routing latency experiment across 3 reasoning models.',
    steps: [
      'Configuring benchmark dataset and evaluation prompts...',
      'Executing parallel test runs and recording token latency...',
      'Aggregating accuracy vs. cost metrics...',
    ],
    outputSummary:
      'Completed 30 test runs: hybrid routing reduced average latency by 34% with 98% accuracy.',
  },
];

export const INITIAL_TASKS = [
  {
    id: 'TSK-204',
    title: 'Compile weekly vendor pricing comparison',
    activityLabel: 'Browsing the internet',
    status: 'Completed',
    timestamp: '12 mins ago',
    duration: '1m 38s',
    steps: [
      'Launched sandboxed browser session',
      'Extracted pricing tiers from 4 vendor pages',
      'Saved comparison table to /reports/vendor-pricing.md',
    ],
    outputSummary:
      'Comparison matrix completed. Provider B offers 22% lower cost at 50M tokens/month.',
  },
  {
    id: 'TSK-203',
    title: 'Organise Q4 finance invoices & audit manifest',
    activityLabel: 'Organising files',
    status: 'Completed',
    timestamp: '44 mins ago',
    duration: '31s',
    steps: [
      'Scanned 36 PDF invoices in /finance/q4',
      'Standardized filenames to YYYY-MM-DD_Vendor_Amount',
      'Generated CSV audit manifest',
    ],
    outputSummary:
      'All 36 invoices renamed and verified with zero missing records.',
  },
  {
    id: 'TSK-202',
    title: 'Draft onboarding checklist for operations team',
    activityLabel: 'Creating reports',
    status: 'Completed',
    timestamp: '2 hours ago',
    duration: '52s',
    steps: [
      'Loaded HR onboarding template',
      'Added IT provisioning & security checklist',
      'Exported Markdown brief',
    ],
    outputSummary:
      'Created 18-step onboarding guide covering hardware, SSO, and compliance.',
  },
];

export const EXPERIMENTS_DATA = [
  {
    id: 'EXP-01',
    name: 'Hybrid Model Routing',
    status: 'Active',
    metric: '-34% latency',
    description:
      'Routes simple file/UI commands to fast models and deep research to reasoning models.',
  },
  {
    id: 'EXP-02',
    name: 'Self-Healing Browser Selectors',
    status: 'Testing',
    metric: '96.4% success',
    description:
      'Semantic fallback locators when target web pages update their DOM layout.',
  },
  {
    id: 'EXP-03',
    name: 'Voice Command Intent Parser',
    status: 'Prototype',
    metric: '420ms avg',
    description:
      'Converts spoken office instructions into structured multi-step task plans.',
  },
];

export const OPEN_SOURCE_PROJECTS = [
  {
    name: 'autobot-core',
    stack: 'React · Tailwind · Vite',
    status: 'v0.2 Active',
    description: '3D-inspired digital employee UI & expressive state engine.',
  },
  {
    name: 'autobot-gateway',
    stack: 'Node / FastAPI Proxy',
    status: 'Stage 2',
    description: 'Zero-trust backend proxy isolating organisation AI API keys.',
  },
  {
    name: 'autobot-browser-kit',
    stack: 'Playwright · Sandbox',
    status: 'Stage 3',
    description: 'Deterministic web navigation and structured extraction tools.',
  },
];

export const PROJECT_DOCS = [
  {
    title: 'Robot State & Expression Spec',
    tag: 'Design',
    summary:
      'Defines Idle, Listening, Thinking, Working, Successful, and Error visual states and transitions.',
  },
  {
    title: 'Organisation AI API Proxy Guide',
    tag: 'Security',
    summary:
      'Explains server-side key isolation, rate limiting, and spend caps via /api/*.',
  },
  {
    title: '5-Stage Development Roadmap',
    tag: 'Architecture',
    summary:
      'Step-by-step progression from UI identity to live AI gateway, browser, OS control, and office automation.',
  },
];
