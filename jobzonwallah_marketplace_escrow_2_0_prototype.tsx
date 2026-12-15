import React, { useState, useMemo } from 'react';
import {
  Briefcase,
  Cpu,
  ShieldCheck,
  Wallet,
  Plus,
  Search,
  MessageSquare,
  Send,
  Lock,
  Unlock,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  IndianRupee,
  Building2,
  Users,
  Clock,
  Star,
  Sparkles,
  TrendingUp,
  Layers,
  X,
  Sliders,
  Eye,
  BadgeCheck,
  HelpCircle,
  Sun,
  Moon,
  Palette,
  BarChart3,
  PieChart,
  Filter,
  ShieldAlert,
  Play,
  Check,
  ChevronRight,
  ChevronLeft,
  Activity,
  Award,
  FileCheck2
} from 'lucide-react';

// Format Indian Rupees cleanly
const formatINR = (amount) => {
  if (isNaN(amount)) return '₹0';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
};

// Format Compact Indian Currency (Lakhs / Crores) for Charts
const formatCompactINR = (amount) => {
  if (isNaN(amount)) return '₹0';
  if (amount >= 10000000) return `₹${(amount / 10000000).toFixed(2)} Cr`;
  if (amount >= 100000) return `₹${(amount / 100000).toFixed(1)} L`;
  if (amount >= 1000) return `₹${(amount / 1000).toFixed(0)}k`;
  return `₹${amount}`;
};

// Visual Themes Configuration
const THEMES = {
  corporate: {
    id: 'corporate',
    name: 'Classic Corporate',
    isDark: false,
    bgPage: 'bg-slate-50',
    bgCard: 'bg-white',
    bgSubtle: 'bg-slate-100/80',
    border: 'border-slate-200',
    textPrimary: 'text-slate-900',
    textSecondary: 'text-slate-600',
    textMuted: 'text-slate-400',
    headerBg: 'bg-white/95 border-slate-200',
    inputBg: 'bg-white border-slate-300 text-slate-900',
    chartGrid: '#E2E8F0',
    chartAxis: '#64748B',
  },
  dark: {
    id: 'dark',
    name: 'Executive Dark',
    isDark: true,
    bgPage: 'bg-slate-950',
    bgCard: 'bg-slate-900',
    bgSubtle: 'bg-slate-800/80',
    border: 'border-slate-800',
    textPrimary: 'text-slate-50',
    textSecondary: 'text-slate-300',
    textMuted: 'text-slate-500',
    headerBg: 'bg-slate-900/95 border-slate-800',
    inputBg: 'bg-slate-800 border-slate-700 text-white',
    chartGrid: '#1E293B',
    chartAxis: '#94A3B8',
  },
  fintech: {
    id: 'fintech',
    name: 'Emerald Fintech',
    isDark: false,
    bgPage: 'bg-emerald-50/40',
    bgCard: 'bg-white',
    bgSubtle: 'bg-teal-50/70',
    border: 'border-teal-200/80',
    textPrimary: 'text-slate-900',
    textSecondary: 'text-slate-600',
    textMuted: 'text-slate-400',
    headerBg: 'bg-white/95 border-teal-200',
    inputBg: 'bg-white border-teal-200 text-slate-900',
    chartGrid: '#CCFBF1',
    chartAxis: '#0F766E',
  },
};

// Brand Accent Palettes
const ACCENTS = {
  blue: {
    id: 'blue',
    name: 'Royal Blue',
    hex: '#2563EB',
    secondaryHex: '#0EA5E9',
    btn: 'bg-blue-600 hover:bg-blue-700 text-white',
    pillActive: 'bg-blue-600 text-white shadow-sm',
    badge: 'bg-blue-500/15 text-blue-600 border-blue-500/30',
    badgeDark: 'bg-blue-500/20 text-blue-300 border-blue-400/30',
    text: 'text-blue-600',
    textDark: 'text-blue-400',
    ring: 'focus:ring-blue-500',
    borderActive: 'border-blue-500',
  },
  indigo: {
    id: 'indigo',
    name: 'Indigo',
    hex: '#4F46E5',
    secondaryHex: '#8B5CF6',
    btn: 'bg-indigo-600 hover:bg-indigo-700 text-white',
    pillActive: 'bg-indigo-600 text-white shadow-sm',
    badge: 'bg-indigo-500/15 text-indigo-600 border-indigo-500/30',
    badgeDark: 'bg-indigo-500/20 text-indigo-300 border-indigo-400/30',
    text: 'text-indigo-600',
    textDark: 'text-indigo-400',
    ring: 'focus:ring-indigo-500',
    borderActive: 'border-indigo-500',
  },
  emerald: {
    id: 'emerald',
    name: 'Emerald',
    hex: '#059669',
    secondaryHex: '#14B8A6',
    btn: 'bg-emerald-600 hover:bg-emerald-700 text-white',
    pillActive: 'bg-emerald-600 text-white shadow-sm',
    badge: 'bg-emerald-500/15 text-emerald-700 border-emerald-500/30',
    badgeDark: 'bg-emerald-500/20 text-emerald-300 border-emerald-400/30',
    text: 'text-emerald-600',
    textDark: 'text-emerald-400',
    ring: 'focus:ring-emerald-500',
    borderActive: 'border-emerald-500',
  },
  amber: {
    id: 'amber',
    name: 'Amber Gold',
    hex: '#D97706',
    secondaryHex: '#F59E0B',
    btn: 'bg-amber-600 hover:bg-amber-700 text-white',
    pillActive: 'bg-amber-600 text-white shadow-sm',
    badge: 'bg-amber-500/15 text-amber-700 border-amber-500/30',
    badgeDark: 'bg-amber-500/20 text-amber-300 border-amber-400/30',
    text: 'text-amber-600',
    textDark: 'text-amber-400',
    ring: 'focus:ring-amber-500',
    borderActive: 'border-amber-500',
  },
};

// Initial Marketplace Listings (Module A & Module B)
const INITIAL_LISTINGS = [
  {
    id: 'REQ-101',
    module: 'software',
    category: 'CRM & WhatsApp API',
    title: 'Cloud CRM + WhatsApp Business API Integration for 40-Seat Real Estate Team',
    company: 'Apex Realty Group (Noida)',
    verified: true,
    budget: 180000,
    timeline: '25 Days',
    teamSize: '40 Users',
    postedAgo: '2 hours ago',
    status: 'Open for Bids',
    description:
      'Looking for an end-to-end CRM implementation with automated Meta/99acres lead capture, WhatsApp drip campaigns, and sales manager call tracking.',
    tags: ['CRM', 'WhatsApp API', 'Lead Routing', 'Custom Dashboard'],
    proposals: [
      {
        id: 'PROP-1',
        vendorName: 'NexGen Cloud Solutions',
        rating: 4.9,
        completedDeals: 34,
        quote: 165000,
        deliveryDays: 21,
        milestoneSplit: '30% Advance / 40% UAT / 30% Go-Live',
        verified: true,
        pitch:
          'We specialize in Real Estate CRMs with official WhatsApp Business API. Includes 30 days free hypercare & staff training.',
      },
      {
        id: 'PROP-2',
        vendorName: 'Zoho & Custom Stack Partners',
        rating: 4.7,
        completedDeals: 19,
        quote: 150000,
        deliveryDays: 24,
        milestoneSplit: '25% Kickoff / 50% Beta / 25% Handover',
        verified: true,
        pitch:
          'Ready-to-deploy custom CRM module with mobile app for site-visit tracking and instant WhatsApp brochure triggers.',
      },
      {
        id: 'PROP-7',
        vendorName: 'CloudScale SaaS Integrators',
        rating: 4.85,
        completedDeals: 41,
        quote: 175000,
        deliveryDays: 18,
        milestoneSplit: '20% Advance / 40% UAT / 40% Live',
        verified: true,
        pitch:
          'Fastest 18-day implementation with dedicated API engineer and automated IVR + WhatsApp lead scoring.',
      },
    ],
  },
  {
    id: 'REQ-102',
    module: 'software',
    category: 'HRMS & ATS',
    title: 'Enterprise HRMS, Biometric Payroll & Applicant Tracking System (ATS)',
    company: 'Vanguard Logistics Pvt Ltd (Mumbai)',
    verified: true,
    budget: 320000,
    timeline: '40 Days',
    teamSize: '250 Employees',
    postedAgo: '5 hours ago',
    status: 'Escrow Funded',
    description:
      'Need unified HRMS + ATS with PF/ESIC compliance, multi-location attendance, and vendor recruitment portal integration.',
    tags: ['HRMS', 'Payroll', 'ATS', 'PF/ESIC Compliance'],
    proposals: [
      {
        id: 'PROP-3',
        vendorName: 'PeopleCore SaaS India',
        rating: 4.95,
        completedDeals: 52,
        quote: 295000,
        deliveryDays: 35,
        milestoneSplit: '30% Kickoff / 40% UAT / 30% Go-Live',
        verified: true,
        pitch:
          'Complete HRMS + ATS deployment with automated statutory compliance (PF, PT, TDS) and biometric API sync.',
      },
    ],
  },
  {
    id: 'REQ-201',
    module: 'jobs',
    category: 'Bulk Recruitment Mandate',
    title: 'Hiring 12 B2B Field Sales & Key Account Managers (Pan-India Metro Cities)',
    company: 'FinEdge Payments (Bengaluru)',
    verified: true,
    budget: 240000,
    timeline: '30 Days',
    teamSize: '12 Hires (₹20k/hire)',
    postedAgo: '1 hour ago',
    status: 'Open for Bids',
    description:
      'Seeking verified recruitment agencies or senior freelance recruiters to close 12 B2B SaaS/Fintech sales roles across Delhi NCR, Mumbai, and Bengaluru.',
    tags: ['Recruitment Mandate', 'B2B Sales', 'Milestone Payout'],
    proposals: [
      {
        id: 'PROP-4',
        vendorName: 'TalentBridge Executive Search',
        rating: 4.85,
        completedDeals: 68,
        quote: 216000,
        deliveryDays: 25,
        milestoneSplit: '20% Retainer / 40% Offers / 40% Joining',
        verified: true,
        pitch:
          'Pre-vetted database of 400+ Fintech & SaaS field sales closers. First batch of interviews within 48 hours.',
      },
      {
        id: 'PROP-5',
        vendorName: 'HireFast Consultants',
        rating: 4.6,
        completedDeals: 27,
        quote: 195000,
        deliveryDays: 28,
        milestoneSplit: '0% Advance / 50% Offer / 50% Day-30',
        verified: true,
        pitch:
          'Dedicated 3-recruiter pod with 60-day free replacement guarantee backed by JobzonWallah Escrow.',
      },
      {
        id: 'PROP-8',
        vendorName: 'ApexTalent Pan-India Network',
        rating: 4.92,
        completedDeals: 81,
        quote: 228000,
        deliveryDays: 21,
        milestoneSplit: '15% Kickoff / 45% Offers / 40% Joining',
        verified: true,
        pitch:
          'Specialized Fintech hiring desk with 92% offer-to-joining ratio across NCR, Mumbai, and Bengaluru.',
      },
    ],
  },
  {
    id: 'REQ-202',
    module: 'jobs',
    category: 'Freelance Tech Pod',
    title: 'Senior React + Node.js Full-Stack Developer (3-Month Contract Gig)',
    company: 'MediCare Telehealth (Pune)',
    verified: true,
    budget: 270000,
    timeline: '90 Days (3 Milestones)',
    teamSize: '1 Senior Engineer',
    postedAgo: '4 hours ago',
    status: 'Open for Bids',
    description:
      'Need an experienced full-stack engineer to build doctor video consultation scheduling and e-prescription workflows. Monthly milestone payouts via Escrow.',
    tags: ['React.js', 'Node.js', 'Contract Gig', 'Monthly Escrow'],
    proposals: [
      {
        id: 'PROP-6',
        vendorName: 'Rohan Kulkarni (Verified Top 1% Dev)',
        rating: 5.0,
        completedDeals: 14,
        quote: 255000,
        deliveryDays: 90,
        milestoneSplit: '33% Month-1 / 33% Month-2 / 34% Month-3',
        verified: true,
        pitch:
          'Ex-HealthTech lead engineer. Built WebRTC consultation flows serving 50k+ patients/month. Ready to start immediately.',
      },
    ],
  },
];

// Initial Admin Escrow Ledger
const INITIAL_LEDGER = [
  {
    id: 'ESC-8841',
    project: 'Enterprise HRMS & ATS Setup',
    buyer: 'Vanguard Logistics',
    vendor: 'PeopleCore SaaS India',
    module: 'Module A: Software',
    dealAmount: 295000,
    commissionRate: 10,
    commissionEarned: 29500,
    tdsDeducted: 2950,
    netVendorPayout: 262550,
    status: 'Escrow Funded (Locked)',
    milestone: 'Milestone 2: UAT Sign-off Ready',
    progressPct: 65,
    date: '15 Dec 2026',
  },
  {
    id: 'ESC-8839',
    project: '8 Senior Java Developers Mandate',
    buyer: 'CloudMatrix Corp',
    vendor: 'TalentBridge Search',
    module: 'Module B: Recruitment',
    dealAmount: 360000,
    commissionRate: 12,
    commissionEarned: 43200,
    tdsDeducted: 3600,
    netVendorPayout: 313200,
    status: 'Released to Vendor',
    milestone: 'Completed & Verified',
    progressPct: 100,
    date: '12 Dec 2026',
  },
  {
    id: 'ESC-8835',
    project: 'Custom ERP Inventory Module',
    buyer: 'Shreeji Textiles Ltd',
    vendor: 'NexGen Cloud Solutions',
    module: 'Module A: Software',
    dealAmount: 420000,
    commissionRate: 10,
    commissionEarned: 42000,
    tdsDeducted: 4200,
    netVendorPayout: 373800,
    status: 'Escrow Funded (Locked)',
    milestone: 'Milestone 3: Go-Live Approval',
    progressPct: 85,
    date: '14 Dec 2026',
  },
];

// Initial Anti-Leakage Audit Logs
const INITIAL_AUDIT_LOGS = [
  {
    id: 'LOG-902',
    time: '12 mins ago',
    deal: 'REQ-101 (Apex Realty)',
    actor: 'Vendor Rep (Zoho Partners)',
    blockedContent: 'Phone: +91 98112-XXXXX',
    action: 'Masked & Flagged (Pre-Escrow)',
  },
  {
    id: 'LOG-901',
    time: '48 mins ago',
    deal: 'REQ-201 (FinEdge Payments)',
    actor: 'Recruiter (HireFast)',
    blockedContent: 'Email: rahul.hr@hirefast-xxx.in',
    action: 'Masked & Flagged (Pre-Escrow)',
  },
  {
    id: 'LOG-899',
    time: '2 hours ago',
    deal: 'REQ-102 (Vanguard Logistics)',
    actor: 'Buyer & Vendor',
    blockedContent: 'Direct Contact Unlocked',
    action: 'Allowed (Escrow #ESC-8841 Funded)',
  },
];

// Guided Sales Pitch Tour Steps
const PITCH_TOUR_STEPS = [
  {
    step: 1,
    title: 'Dual-Engine Marketplace (Module A + Module B)',
    subtitle: 'Monetize both B2B Software Sales & Recruitment/Freelance Gigs',
    body: 'Show JobzonWallah how existing job-board traffic converts into high-ticket B2B deals: Companies post CRM/HRMS software needs (Module A) alongside Bulk Hiring Mandates & Tech Gigs (Module B).',
    actionLabel: 'Explore Marketplace Feed',
    targetRole: 'buyer',
  },
  {
    step: 2,
    title: 'Side-by-Side Vendor Comparison & Milestone Splits',
    subtitle: 'Transparent quotes with built-in Escrow protection',
    body: 'Buyers compare verified agencies side-by-side on price, delivery timeline, and milestone schedules (e.g. 30% Advance / 40% UAT / 30% Go-Live) before locking funds.',
    actionLabel: 'Open Proposal Comparison Drawer',
    targetRole: 'buyer',
    openCompare: true,
  },
  {
    step: 3,
    title: 'Anti-Leakage Chat Shield & 4-Stage Escrow Vault',
    subtitle: 'Zero off-platform commission leakage',
    body: 'Before Escrow is funded, our regex compliance engine masks phone numbers, emails, and "direct GPay/bank" phrases in chat. Once Buyer locks funds in Razorpay/Cashfree Escrow, work begins safely.',
    actionLabel: 'Launch Protected Deal Room',
    targetRole: 'buyer',
    openDealRoom: true,
  },
  {
    step: 4,
    title: '12-Month Revenue Projections & GST/TDS Split Engine',
    subtitle: 'Boardroom-ready unit economics & Indian tax compliance',
    body: 'Switch to the Admin Command Center to demonstrate interactive 12-month GMV growth charts, automatic Sec 194-O (1% TDS) + 18% GST splits, and 1-click vendor payouts.',
    actionLabel: 'Open Admin & Revenue Analytics',
    targetRole: 'admin',
  },
];

export default function App() {
  // Theme & Accent Customizer State
  const [themeKey, setThemeKey] = useState('corporate'); // 'corporate' | 'dark' | 'fintech'
  const [accentKey, setAccentKey] = useState('blue'); // 'blue' | 'indigo' | 'emerald' | 'amber'
  const theme = THEMES[themeKey];
  const accent = ACCENTS[accentKey];

  // Role & Module State
  const [role, setRole] = useState('buyer'); // 'buyer' | 'vendor' | 'admin'
  const [activeModule, setActiveModule] = useState('software'); // 'software' | 'jobs'
  const [searchQuery, setSearchQuery] = useState('');

  // Marketplace & Ledger Data State
  const [listings, setListings] = useState(INITIAL_LISTINGS);
  const [ledger, setLedger] = useState(INITIAL_LEDGER);
  const [auditLogs, setAuditLogs] = useState(INITIAL_AUDIT_LOGS);

  // Admin Revenue Projection & Simulator Sliders
  const [growthScenario, setGrowthScenario] = useState('base'); // 'conservative' | 'base' | 'aggressive'
  const [hoveredMonthIdx, setHoveredMonthIdx] = useState(null);
  const [hoveredDonutSlice, setHoveredDonutSlice] = useState(null);

  const [simAvgSoftwareDeal, setSimAvgSoftwareDeal] = useState(220000);
  const [simAvgJobMandate, setSimAvgJobMandate] = useState(180000);
  const [simMonthlyDeals, setSimMonthlyDeals] = useState(18);
  const [simSellerFeePct, setSimSellerFeePct] = useState(10);
  const [simBuyerFeePct, setSimBuyerFeePct] = useState(2);
  const [simIncludeTds, setSimIncludeTds] = useState(true);

  // Compliance Rule Engine Toggles
  const [complianceRules, setComplianceRules] = useState({
    maskContactsPreEscrow: true,
    autoDeductTds194O: true,
    requireKycGstBadge: true,
    autoSplitRazorpayNodal: true,
  });

  // Modals, Drawers & Guided Pitch Tour
  const [showPostModal, setShowPostModal] = useState(false);
  const [activeProposalModalListing, setActiveProposalModalListing] = useState(null);
  const [viewBidsListing, setViewBidsListing] = useState(null);
  const [dealRoom, setDealRoom] = useState(null);
  const [pitchTourStep, setPitchTourStep] = useState(null); // null or 0..3
  const [toastMessage, setToastMessage] = useState(null);

  // New Requirement Form State
  const [newReq, setNewReq] = useState({
    module: 'software',
    category: 'CRM & WhatsApp API',
    title: '',
    company: 'Metro Retail India Pvt Ltd',
    budget: 180000,
    timeline: '30 Days',
    teamSize: '35 Users',
    description: '',
  });

  // Vendor Bid Form State
  const [bidForm, setBidForm] = useState({
    vendorName: 'ApexTech Digital Agency',
    quote: 155000,
    deliveryDays: 21,
    milestoneSplit: '30% Advance / 40% UAT / 30% Go-Live',
    pitch: '',
  });

  // Deal Room Chat State
  const [chatMessages, setChatMessages] = useState([]);
  const [chatInput, setChatInput] = useState('');
  const [leakageAlert, setLeakageAlert] = useState(false);

  const triggerToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  // Filtered Marketplace Listings
  const filteredListings = useMemo(() => {
    return listings.filter((item) => {
      const matchesModule = item.module === activeModule;
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.company.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q));
      return matchesModule && matchesSearch;
    });
  }, [listings, activeModule, searchQuery]);

  // Global Live KPIs
  const adminStats = useMemo(() => {
    const totalGMV = ledger.reduce((acc, d) => acc + d.dealAmount, 0);
    const activeEscrow = ledger
      .filter((d) => d.status.includes('Locked'))
      .reduce((acc, d) => acc + d.dealAmount, 0);
    const totalCommission = ledger.reduce((acc, d) => acc + d.commissionEarned, 0);
    const pendingPayouts = ledger
      .filter((d) => d.status.includes('Locked'))
      .reduce((acc, d) => acc + d.netVendorPayout, 0);
    return { totalGMV, activeEscrow, totalCommission, pendingPayouts };
  }, [ledger]);

  // 12-Month GMV & Commission Projection Data (Reactive to Scenario & Simulator Sliders)
  const projectionData = useMemo(() => {
    const months = ['M1', 'M2', 'M3', 'M4', 'M5', 'M6', 'M7', 'M8', 'M9', 'M10', 'M11', 'M12'];
    const growthRates = {
      conservative: 1.07,
      base: 1.12,
      aggressive: 1.18,
    };
    const rate = growthRates[growthScenario];
    const takeRate = (simSellerFeePct + simBuyerFeePct) / 100;

    return months.map((m, idx) => {
      const scale = Math.pow(rate, idx);
      const softDeals = Math.max(2, Math.round(simMonthlyDeals * 0.45 * scale));
      const jobDeals = Math.max(3, Math.round(simMonthlyDeals * 0.55 * scale));
      const moduleAGmv = softDeals * simAvgSoftwareDeal;
      const moduleBGmv = jobDeals * simAvgJobMandate;
      const totalGmv = moduleAGmv + moduleBGmv;
      const commission = Math.round(totalGmv * takeRate);
      return {
        month: m,
        moduleAGmv,
        moduleBGmv,
        totalGmv,
        commission,
        dealsCount: softDeals + jobDeals,
      };
    });
  }, [
    growthScenario,
    simAvgSoftwareDeal,
    simAvgJobMandate,
    simMonthlyDeals,
    simSellerFeePct,
    simBuyerFeePct,
  ]);

  const annualProjectionSummary = useMemo(() => {
    const annualGMV = projectionData.reduce((a, b) => a + b.totalGmv, 0);
    const annualCommission = projectionData.reduce((a, b) => a + b.commission, 0);
    const totalDeals = projectionData.reduce((a, b) => a + b.dealsCount, 0);
    return { annualGMV, annualCommission, totalDeals };
  }, [projectionData]);

  // Donut Chart Split Breakdown for Avg Deal
  const donutBreakdown = useMemo(() => {
    const sampleDeal = Math.round((simAvgSoftwareDeal + simAvgJobMandate) / 2);
    const sellerComm = Math.round((sampleDeal * simSellerFeePct) / 100);
    const buyerFee = Math.round((sampleDeal * simBuyerFeePct) / 100);
    const platformNet = sellerComm + buyerFee;
    const gst = Math.round(platformNet * 0.18);
    const tds = simIncludeTds ? Math.round(sampleDeal * 0.01) : 0;
    const vendorNet = sampleDeal - sellerComm - tds;
    const totalInflow = sampleDeal + buyerFee;

    const segments = [
      {
        id: 'vendor',
        label: 'Vendor / Freelancer Net Payout',
        value: vendorNet,
        color: accent.hex,
      },
      {
        id: 'platform',
        label: 'JobzonWallah Net Commission',
        value: platformNet,
        color: '#10B981',
      },
      {
        id: 'gst',
        label: 'GST on Platform Fee (18%)',
        value: gst,
        color: '#F59E0B',
      },
      {
        id: 'tds',
        label: 'Sec 194-O TDS Compliance (1%)',
        value: tds > 0 ? tds : Math.round(sampleDeal * 0.005),
        color: '#6366F1',
      },
    ];

    const sum = segments.reduce((a, s) => a + s.value, 0);
    let cumulative = 0;
    const slices = segments.map((s) => {
      const pct = s.value / sum;
      const startPct = cumulative;
      cumulative += pct;
      return { ...s, pct, startPct };
    });

    return { sampleDeal, totalInflow, platformNet, vendorNet, gst, tds, slices };
  }, [
    simAvgSoftwareDeal,
    simAvgJobMandate,
    simSellerFeePct,
    simBuyerFeePct,
    simIncludeTds,
    accent.hex,
  ]);

  // Conversion Funnel Data
  const funnelSteps = useMemo(() => {
    const posted = 140 + listings.length * 4;
    const proposals = Math.round(posted * 3.4);
    const dealRooms = Math.round(posted * 0.62);
    const escrowLocked = Math.round(posted * 0.44) + ledger.length;
    const settled = Math.round(escrowLocked * 0.86);
    return [
      { label: 'Requirements Posted', count: posted, pct: 100, color: accent.hex },
      { label: 'Verified Proposals Sent', count: proposals, pct: 84, color: '#0EA5E9' },
      { label: 'Protected Deal Rooms Opened', count: dealRooms, pct: 62, color: '#8B5CF6' },
      { label: 'Escrow Vault Funded', count: escrowLocked, pct: 44, color: '#10B981' },
      { label: 'Milestones Released & Settled', count: settled, pct: 38, color: '#059669' },
    ];
  }, [listings.length, ledger.length, accent.hex]);

  // Post New Requirement Handler
  const handlePostRequirement = (e) => {
    e.preventDefault();
    if (!newReq.title.trim()) return;
    const created = {
      id: `REQ-${Math.floor(300 + Math.random() * 699)}`,
      module: newReq.module,
      category: newReq.category,
      title: newReq.title,
      company: newReq.company || 'Verified Enterprise Buyer',
      verified: true,
      budget: Number(newReq.budget) || 150000,
      timeline: newReq.timeline || '30 Days',
      teamSize: newReq.teamSize || '25 Users',
      postedAgo: 'Just now',
      status: 'Open for Bids',
      description:
        newReq.description ||
        'Looking for a verified implementation/hiring partner with milestone-based delivery via JobzonWallah Escrow.',
      tags: [newReq.category, 'Escrow Protected', 'KYC Verified'],
      proposals: [],
    };
    setListings([created, ...listings]);
    setActiveModule(newReq.module);
    setShowPostModal(false);
    setNewReq({
      module: activeModule,
      category: activeModule === 'software' ? 'CRM & WhatsApp API' : 'Bulk Recruitment Mandate',
      title: '',
      company: 'Metro Retail India Pvt Ltd',
      budget: 180000,
      timeline: '30 Days',
      teamSize: '35 Users',
      description: '',
    });
    triggerToast(`Requirement "${created.id}" published! Live in Marketplace Feed.`);
  };

  // Vendor Submit Proposal Handler
  const handleSubmitProposal = (e) => {
    e.preventDefault();
    if (!activeProposalModalListing) return;
    const newProp = {
      id: `PROP-${Math.floor(100 + Math.random() * 899)}`,
      vendorName: bidForm.vendorName || 'ApexTech Digital Agency',
      rating: 4.9,
      completedDeals: 26,
      quote: Number(bidForm.quote) || activeProposalModalListing.budget,
      deliveryDays: Number(bidForm.deliveryDays) || 21,
      milestoneSplit: bidForm.milestoneSplit,
      verified: true,
      pitch:
        bidForm.pitch ||
        'Ready for immediate kickoff with milestone-backed delivery via JobzonWallah Escrow.',
    };

    setListings((prev) =>
      prev.map((item) =>
        item.id === activeProposalModalListing.id
          ? { ...item, proposals: [newProp, ...item.proposals] }
          : item
      )
    );
    setActiveProposalModalListing(null);
    const netEarn =
      newProp.quote -
      Math.round((newProp.quote * simSellerFeePct) / 100) -
      (simIncludeTds ? Math.round(newProp.quote * 0.01) : 0);
    triggerToast(`Proposal submitted! Guaranteed Escrow Net Payout: ${formatINR(netEarn)}`);
  };

  // Open Deal Room with Selected Proposal
  const openDealRoomWithProposal = (listing, proposal) => {
    setViewBidsListing(null);
    setLeakageAlert(false);
    const stage =
      listing.status === 'Completed & Settled'
        ? 4
        : listing.status === 'Escrow Funded'
        ? 2
        : 1;
    setDealRoom({
      listing,
      proposal,
      stage, // 1: Agreed, 2: Funded, 3: Delivered, 4: Released
    });
    setChatMessages([
      {
        id: 1,
        sender: 'vendor',
        name: proposal.vendorName,
        time: '10:14 AM',
        text: `Hello ${listing.company}! We reviewed "${listing.title}". We can execute in ${proposal.deliveryDays} days for ${formatINR(
          proposal.quote
        )} (${proposal.milestoneSplit}).`,
      },
      {
        id: 2,
        sender: 'buyer',
        name: listing.company,
        time: '10:18 AM',
        text: 'Scope looks crisp. Once we lock funds into JobzonWallah Escrow, can your team start tomorrow?',
      },
      {
        id: 3,
        sender: 'vendor',
        name: proposal.vendorName,
        time: '10:20 AM',
        text: '100% ready! Lock Milestone 1 in Escrow on the right panel to unlock kickoff.',
      },
    ]);
  };

  // Deal Room Chat with Anti-Leakage Regex Guard
  const handleSendChat = (customText = null) => {
    const textToSend = customText !== null ? customText : chatInput;
    if (!textToSend.trim()) return;

    const phoneRegex = /(\+91[\-\s]?)?[6-9]\d{9}/;
    const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/;
    const offPlatformRegex = /(whatsapp me|call me on|direct bank|gpay|paytm direct|outside)/i;

    const isPreEscrow = dealRoom?.stage === 1;
    const hasViolation =
      phoneRegex.test(textToSend) ||
      emailRegex.test(textToSend) ||
      offPlatformRegex.test(textToSend);

    if (complianceRules.maskContactsPreEscrow && isPreEscrow && hasViolation) {
      setLeakageAlert(true);
      const masked = textToSend
        .replace(phoneRegex, '[PHONE MASKED BY ESCROW GUARD]')
        .replace(emailRegex, '[EMAIL MASKED BY ESCROW GUARD]');

      setAuditLogs((prev) => [
        {
          id: `LOG-${Math.floor(903 + Math.random() * 90)}`,
          time: 'Just now',
          deal: `${dealRoom.listing.id} (${dealRoom.listing.company.split('(')[0].trim()})`,
          actor: role === 'vendor' ? dealRoom.proposal.vendorName : dealRoom.listing.company,
          blockedContent: textToSend.slice(0, 34) + '...',
          action: 'Masked & Flagged (Pre-Escrow)',
        },
        ...prev,
      ]);

      setChatMessages((prev) => [
        ...prev,
        {
          id: Date.now(),
          sender: role === 'vendor' ? 'vendor' : 'buyer',
          name: role === 'vendor' ? dealRoom.proposal.vendorName : dealRoom.listing.company,
          time: 'Just now',
          text: masked,
          flagged: true,
        },
      ]);
      if (customText === null) setChatInput('');
      return;
    }

    setChatMessages((prev) => [
      ...prev,
      {
        id: Date.now(),
        sender: role === 'vendor' ? 'vendor' : 'buyer',
        name: role === 'vendor' ? dealRoom.proposal.vendorName : dealRoom.listing.company,
        time: 'Just now',
        text: textToSend,
      },
    ]);
    if (customText === null) setChatInput('');
  };

  // Advance 4-Stage Escrow Stepper in Deal Room
  const handleAdvanceDealStage = (targetStage) => {
    if (!dealRoom) return;
    const { listing, proposal } = dealRoom;
    const commissionAmt = Math.round((proposal.quote * simSellerFeePct) / 100);
    const tdsAmt = simIncludeTds ? Math.round(proposal.quote * 0.01) : 0;
    const netVendor = proposal.quote - commissionAmt - tdsAmt;

    setDealRoom({ ...dealRoom, stage: targetStage });

    if (targetStage === 2) {
      setListings((prev) =>
        prev.map((item) => (item.id === listing.id ? { ...item, status: 'Escrow Funded' } : item))
      );
      const newEscrowEntry = {
        id: `ESC-${Math.floor(8850 + Math.random() * 140)}`,
        project: listing.title.slice(0, 34) + (listing.title.length > 34 ? '...' : ''),
        buyer: listing.company.split('(')[0].trim(),
        vendor: proposal.vendorName,
        module: listing.module === 'software' ? 'Module A: Software' : 'Module B: Recruitment',
        dealAmount: proposal.quote,
        commissionRate: simSellerFeePct,
        commissionEarned: commissionAmt,
        tdsDeducted: tdsAmt,
        netVendorPayout: netVendor,
        status: 'Escrow Funded (Locked)',
        milestone: 'Stage 2: 100% Locked in Vault',
        progressPct: 40,
        date: '15 Dec 2026',
      };
      setLedger((prev) => [newEscrowEntry, ...prev]);
      setChatMessages((prev) => [
        ...prev,
        {
          id: Date.now(),
          sender: 'system',
          text: `STAGE 2 ESCROW LOCKED: ${formatINR(
            proposal.quote
          )} secured in JobzonWallah Vault. Commission (${formatINR(
            commissionAmt
          )}) protected. Direct contact unlocked!`,
        },
      ]);
      triggerToast(`Escrow Funded (${formatINR(proposal.quote)})! Live GMV & Vault updated.`);
    } else if (targetStage === 3) {
      setChatMessages((prev) => [
        ...prev,
        {
          id: Date.now(),
          sender: 'system',
          text: `STAGE 3 MILESTONE DELIVERED: ${proposal.vendorName} uploaded deliverables for UAT / Buyer sign-off.`,
        },
      ]);
      triggerToast('Deliverables submitted! Buyer notified for milestone approval.');
    } else if (targetStage === 4) {
      setListings((prev) =>
        prev.map((item) =>
          item.id === listing.id ? { ...item, status: 'Completed & Settled' } : item
        )
      );
      setLedger((prev) =>
        prev.map((entry) =>
          entry.vendor === proposal.vendorName && entry.status.includes('Locked')
            ? {
                ...entry,
                status: 'Released to Vendor',
                milestone: 'Stage 4: Settled via NEFT/IMPS',
                progressPct: 100,
              }
            : entry
        )
      );
      setChatMessages((prev) => [
        ...prev,
        {
          id: Date.now(),
          sender: 'system',
          text: `STAGE 4 SETTLED: Buyer approved! ${formatINR(
            netVendor
          )} released to Vendor & ${formatINR(commissionAmt)} credited to JobzonWallah.`,
        },
      ]);
      triggerToast('Escrow Released! Commission realized & Vendor paid.');
    }
  };

  // Admin 1-Click Release from Ledger
  const handleAdminReleasePayout = (escrowId) => {
    setLedger((prev) =>
      prev.map((row) =>
        row.id === escrowId
          ? {
              ...row,
              status: 'Released to Vendor',
              milestone: 'Admin Settled (NEFT)',
              progressPct: 100,
            }
          : row
      )
    );
    triggerToast(`Escrow ${escrowId} settled! Commission retained & Vendor paid.`);
  };

  // Guided Tour Step Action
  const handlePitchTourAction = (stepObj) => {
    setRole(stepObj.targetRole);
    if (stepObj.openCompare) {
      setActiveModule('software');
      setViewBidsListing(listings[0]);
    } else if (stepObj.openDealRoom) {
      openDealRoomWithProposal(listings[0], listings[0].proposals[0]);
    }
  };

  return (
    <div className={`min-h-screen ${theme.bgPage} ${theme.textPrimary} font-sans pb-16 transition-colors duration-200`}>
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-3 bg-slate-900 text-white px-5 py-3.5 rounded-xl shadow-2xl border border-emerald-500/40">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span className="text-sm font-medium">{toastMessage}</span>
        </div>
      )}

      {/* TOP PITCH CONTROL, THEME CUSTOMIZER & 3-ROLE SWITCHER BAR */}
      <div className="bg-slate-950 text-white border-b border-slate-800 px-4 py-2.5">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          {/* Left: Pitch Walkthrough Trigger & Theme/Accent Customizer */}
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={() => setPitchTourStep(0)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-extrabold text-xs shadow-sm transition cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-slate-950" />
              <span>Pitch Walkthrough</span>
            </button>

            {/* Theme Switcher Pills */}
            <div className="flex items-center bg-slate-900 p-1 rounded-lg border border-slate-800 text-xs">
              <button
                onClick={() => setThemeKey('corporate')}
                className={`flex items-center gap-1 px-2 py-1 rounded-md transition cursor-pointer ${
                  themeKey === 'corporate' ? 'bg-slate-700 text-white font-semibold' : 'text-slate-400 hover:text-white'
                }`}
                title="Classic Corporate Light"
              >
                <Sun className="w-3 h-3" />
                <span className="hidden sm:inline">Corporate</span>
              </button>
              <button
                onClick={() => setThemeKey('dark')}
                className={`flex items-center gap-1 px-2 py-1 rounded-md transition cursor-pointer ${
                  themeKey === 'dark' ? 'bg-slate-700 text-white font-semibold' : 'text-slate-400 hover:text-white'
                }`}
                title="Executive Dark Boardroom Mode"
              >
                <Moon className="w-3 h-3" />
                <span className="hidden sm:inline">Dark</span>
              </button>
              <button
                onClick={() => setThemeKey('fintech')}
                className={`flex items-center gap-1 px-2 py-1 rounded-md transition cursor-pointer ${
                  themeKey === 'fintech' ? 'bg-teal-700 text-white font-semibold' : 'text-slate-400 hover:text-white'
                }`}
                title="Emerald Fintech Trust Theme"
              >
                <Sparkles className="w-3 h-3" />
                <span className="hidden sm:inline">Fintech</span>
              </button>
            </div>

            {/* Brand Accent Color Swatches */}
            <div className="hidden md:flex items-center gap-1.5 bg-slate-900 px-2.5 py-1.5 rounded-lg border border-slate-800">
              <Palette className="w-3.5 h-3.5 text-slate-400 mr-0.5" />
              {Object.values(ACCENTS).map((acc) => (
                <button
                  key={acc.id}
                  onClick={() => setAccentKey(acc.id)}
                  style={{ backgroundColor: acc.hex }}
                  className={`w-4 h-4 rounded-full transition-transform cursor-pointer ${
                    accentKey === acc.id ? 'scale-125 ring-2 ring-white' : 'opacity-75 hover:opacity-100'
                  }`}
                  title={`Accent: ${acc.name}`}
                />
              ))}
            </div>
          </div>

          {/* Right: 3-Role Perspective Switcher */}
          <div className="flex items-center bg-slate-900 p-1 rounded-xl border border-slate-800">
            <button
              onClick={() => setRole('buyer')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                role === 'buyer' ? accent.pillActive : 'text-slate-400 hover:text-white'
              }`}
            >
              <Building2 className="w-3.5 h-3.5" />
              <span>1. Buyer / Client</span>
            </button>
            <button
              onClick={() => setRole('vendor')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                role === 'vendor' ? accent.pillActive : 'text-slate-400 hover:text-white'
              }`}
            >
              <Briefcase className="w-3.5 h-3.5" />
              <span>2. Vendor / Freelancer</span>
            </button>
            <button
              onClick={() => setRole('admin')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                role === 'admin'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <BarChart3 className="w-3.5 h-3.5" />
              <span>3. Admin & Revenue Analytics</span>
            </button>
          </div>
        </div>
      </div>

      {/* MAIN BRAND HEADER */}
      <header className={`${theme.headerBg} border-b sticky top-0 z-30 backdrop-blur-md transition-colors`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-4">
          {/* Brand Identity */}
          <div className="flex items-center gap-3">
            <div
              style={{ backgroundColor: accent.hex }}
              className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-extrabold text-lg shadow-md"
            >
              JW
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className={`text-xl font-extrabold tracking-tight ${theme.textPrimary}`}>
                  Jobzon<span style={{ color: accent.hex }}>Wallah</span>
                </span>
                <span
                  className={`text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border ${
                    theme.isDark ? accent.badgeDark : accent.badge
                  }`}
                >
                  Escrow 2.0
                </span>
              </div>
              <p className={`text-xs ${theme.textSecondary}`}>
                Two-Sided B2B Software, Recruitment & Freelance Escrow Marketplace
              </p>
            </div>
          </div>

          {/* Right Header Live Vault Pill & Primary CTA */}
          <div className="flex items-center gap-3">
            <div
              onClick={() => setRole('admin')}
              className={`cursor-pointer hidden sm:flex items-center gap-2.5 ${theme.bgSubtle} border ${theme.border} px-3.5 py-2 rounded-xl hover:opacity-90 transition`}
              title="Click to open Admin & Revenue Analytics"
            >
              <div className="w-8 h-8 rounded-lg bg-emerald-500/15 text-emerald-500 flex items-center justify-center">
                <Lock className="w-4 h-4" />
              </div>
              <div>
                <div className={`text-[11px] font-medium ${theme.textSecondary}`}>
                  Escrow Vault Locked
                </div>
                <div className={`text-sm font-extrabold ${theme.textPrimary}`}>
                  {formatINR(adminStats.activeEscrow)}
                </div>
              </div>
            </div>

            <div
              onClick={() => setRole('admin')}
              className={`cursor-pointer hidden md:flex items-center gap-2.5 ${theme.bgSubtle} border ${theme.border} px-3.5 py-2 rounded-xl hover:opacity-90 transition`}
              title="Click to inspect Commission Revenue"
            >
              <div className="w-8 h-8 rounded-lg bg-amber-500/15 text-amber-500 flex items-center justify-center">
                <TrendingUp className="w-4 h-4" />
              </div>
              <div>
                <div className={`text-[11px] font-medium ${theme.textSecondary}`}>
                  Projected ARR
                </div>
                <div className="text-sm font-extrabold text-emerald-500">
                  {formatCompactINR(annualProjectionSummary.annualCommission)}
                </div>
              </div>
            </div>

            {role === 'buyer' && (
              <button
                onClick={() => {
                  setNewReq((prev) => ({
                    ...prev,
                    module: activeModule,
                    category:
                      activeModule === 'software'
                        ? 'CRM & WhatsApp API'
                        : 'Bulk Recruitment Mandate',
                  }));
                  setShowPostModal(true);
                }}
                className={`flex items-center gap-2 ${accent.btn} font-semibold text-sm px-4 py-2.5 rounded-xl shadow-sm transition-all cursor-pointer`}
              >
                <Plus className="w-4 h-4" />
                <span>Post Requirement</span>
              </button>
            )}

            {role === 'vendor' && (
              <div className="flex items-center gap-2 bg-emerald-500/15 text-emerald-600 border border-emerald-500/30 px-3.5 py-2 rounded-xl text-xs font-bold">
                <BadgeCheck className="w-4 h-4" />
                <span>Verified Partner Mode</span>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* GUIDED SALES PITCH TOUR OVERLAY BANNER */}
      {pitchTourStep !== null && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-5">
          <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-indigo-950 text-white rounded-2xl p-5 shadow-xl border border-emerald-500/40">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="space-y-1.5 max-w-3xl">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-500 text-slate-950 font-extrabold text-xs">
                    Pitch Step {PITCH_TOUR_STEPS[pitchTourStep].step} of {PITCH_TOUR_STEPS.length}
                  </span>
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-300">
                    {PITCH_TOUR_STEPS[pitchTourStep].subtitle}
                  </span>
                </div>
                <h3 className="text-lg sm:text-xl font-extrabold text-white">
                  {PITCH_TOUR_STEPS[pitchTourStep].title}
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {PITCH_TOUR_STEPS[pitchTourStep].body}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => handlePitchTourAction(PITCH_TOUR_STEPS[pitchTourStep])}
                  className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs flex items-center gap-1.5 shadow-md transition cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{PITCH_TOUR_STEPS[pitchTourStep].actionLabel}</span>
                </button>

                <div className="flex items-center gap-1 bg-slate-800 p-1 rounded-xl">
                  <button
                    disabled={pitchTourStep === 0}
                    onClick={() => setPitchTourStep((s) => Math.max(0, s - 1))}
                    className="p-1.5 rounded-lg text-slate-300 hover:bg-slate-700 disabled:opacity-40 cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    disabled={pitchTourStep === PITCH_TOUR_STEPS.length - 1}
                    onClick={() =>
                      setPitchTourStep((s) => Math.min(PITCH_TOUR_STEPS.length - 1, s + 1))
                    }
                    className="p-1.5 rounded-lg text-slate-300 hover:bg-slate-700 disabled:opacity-40 cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                <button
                  onClick={() => setPitchTourStep(null)}
                  className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
                  title="Close Pitch Tour"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MAIN CONTENT BODY */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-6">
        {/* ==================== VIEW 3: ADMIN, DATA GRAPHS & ESCROW COMMAND CENTER ==================== */}
        {role === 'admin' ? (
          <div className="space-y-6">
            {/* Top Executive Summary Banner */}
            <div
              className={`${theme.bgCard} border ${theme.border} rounded-2xl p-5 sm:p-6 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4`}
            >
              <div>
                <span
                  className={`text-xs font-bold uppercase tracking-wider ${
                    theme.isDark ? accent.textDark : accent.text
                  }`}
                >
                  JobzonWallah Executive Analytics & Escrow Command Center
                </span>
                <h1 className={`text-2xl font-extrabold ${theme.textPrimary} mt-0.5`}>
                  12-Month GMV Projections, Unit Economics & Compliance Engine
                </h1>
                <p className={`text-sm ${theme.textSecondary} mt-1`}>
                  Adjust deal sizes, monthly volumes, and take-rates below to see real-time revenue & tax splits.
                </p>
              </div>

              {/* Scenario Selector Pills */}
              <div className={`flex items-center ${theme.bgSubtle} p-1.5 rounded-xl border ${theme.border}`}>
                {[
                  { id: 'conservative', label: 'Conservative (7% MoM)' },
                  { id: 'base', label: 'Base Case (12% MoM)' },
                  { id: 'aggressive', label: 'Aggressive (18% MoM)' },
                ].map((sc) => (
                  <button
                    key={sc.id}
                    onClick={() => setGrowthScenario(sc.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                      growthScenario === sc.id
                        ? accent.pillActive
                        : `${theme.textSecondary} hover:opacity-80`
                    }`}
                  >
                    {sc.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 4 Executive KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className={`${theme.bgCard} border ${theme.border} p-5 rounded-2xl shadow-xs`}>
                <div className={`flex items-center justify-between ${theme.textSecondary} text-xs font-bold uppercase`}>
                  <span>Projected Year-1 GMV</span>
                  <TrendingUp className="w-4 h-4 text-blue-500" />
                </div>
                <div className={`text-2xl font-extrabold ${theme.textPrimary} mt-2`}>
                  {formatCompactINR(annualProjectionSummary.annualGMV)}
                </div>
                <div className="text-xs text-emerald-500 font-semibold mt-1">
                  {annualProjectionSummary.totalDeals} Escrow Deals / Year
                </div>
              </div>

              <div className="bg-gradient-to-br from-emerald-600 to-teal-700 text-white p-5 rounded-2xl shadow-md">
                <div className="flex items-center justify-between text-emerald-100 text-xs font-bold uppercase">
                  <span>Year-1 Net Commission</span>
                  <IndianRupee className="w-4 h-4 text-white" />
                </div>
                <div className="text-2xl font-extrabold mt-2">
                  {formatCompactINR(annualProjectionSummary.annualCommission)}
                </div>
                <div className="text-xs text-emerald-100 mt-1">
                  Blended Take-Rate: {simSellerFeePct + simBuyerFeePct}% per deal
                </div>
              </div>

              <div className={`${theme.bgCard} border ${theme.border} p-5 rounded-2xl shadow-xs`}>
                <div className={`flex items-center justify-between ${theme.textSecondary} text-xs font-bold uppercase`}>
                  <span>Live Vault Locked</span>
                  <Lock className="w-4 h-4 text-amber-500" />
                </div>
                <div className={`text-2xl font-extrabold ${theme.textPrimary} mt-2`}>
                  {formatINR(adminStats.activeEscrow)}
                </div>
                <div className={`text-xs ${theme.textSecondary} mt-1`}>
                  Zero off-platform commission leakage
                </div>
              </div>

              <div className={`${theme.bgCard} border ${theme.border} p-5 rounded-2xl shadow-xs`}>
                <div className={`flex items-center justify-between ${theme.textSecondary} text-xs font-bold uppercase`}>
                  <span>Realized Ledger Fees</span>
                  <Wallet className="w-4 h-4 text-indigo-500" />
                </div>
                <div className={`text-2xl font-extrabold ${theme.textPrimary} mt-2`}>
                  {formatINR(adminStats.totalCommission)}
                </div>
                <div className="text-xs text-emerald-500 font-semibold mt-1">
                  100% GST & Sec 194-O Compliant
                </div>
              </div>
            </div>

            {/* DATA VISUALIZATIONS ROW 1: 12-MONTH REVENUE/GMV BAR+LINE CHART + DONUT CHART */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Interactive 12-Month Stacked GMV & Commission Trend SVG Chart */}
              <div className={`lg:col-span-8 ${theme.bgCard} border ${theme.border} p-5 sm:p-6 rounded-2xl shadow-xs`}>
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <div>
                    <h3 className={`font-extrabold text-base sm:text-lg ${theme.textPrimary}`}>
                      12-Month GMV & Commission Growth Trajectory
                    </h3>
                    <p className={`text-xs ${theme.textSecondary}`}>
                      Hover over any month bar to inspect Module A (Software) vs Module B (Hiring/Gigs) split
                    </p>
                  </div>
                  <div className="flex items-center gap-4 text-xs font-semibold">
                    <span className="flex items-center gap-1.5">
                      <span
                        className="w-3 h-3 rounded-xs inline-block"
                        style={{ backgroundColor: accent.hex }}
                      />
                      Module A (Software)
                    </span>
                    <span className="flex items-center gap-1.5">
                      <span
                        className="w-3 h-3 rounded-xs inline-block"
                        style={{ backgroundColor: accent.secondaryHex }}
                      />
                      Module B (Jobs/Gigs)
                    </span>
                    <span className="flex items-center gap-1.5 text-emerald-500">
                      <span className="w-3 h-1 bg-emerald-500 inline-block" />
                      Net Commission
                    </span>
                  </div>
                </div>

                {/* Hover Tooltip Banner */}
                <div className={`${theme.bgSubtle} border ${theme.border} rounded-xl px-4 py-2.5 mb-4 flex flex-wrap items-center justify-between gap-2 text-xs`}>
                  {hoveredMonthIdx !== null ? (
                    <>
                      <span className="font-extrabold text-emerald-500">
                        {projectionData[hoveredMonthIdx].month} ({projectionData[hoveredMonthIdx].dealsCount} Deals):
                      </span>
                      <span>
                        Software GMV: <strong>{formatCompactINR(projectionData[hoveredMonthIdx].moduleAGmv)}</strong>
                      </span>
                      <span>
                        Hiring/Gigs GMV: <strong>{formatCompactINR(projectionData[hoveredMonthIdx].moduleBGmv)}</strong>
                      </span>
                      <span className="text-emerald-500 font-bold">
                        Net Commission: {formatCompactINR(projectionData[hoveredMonthIdx].commission)}
                      </span>
                    </>
                  ) : (
                    <span className={theme.textSecondary}>
                      Tip: Hover over any month column below to inspect exact ₹ GMV & JobzonWallah Net Revenue.
                    </span>
                  )}
                </div>

                {/* Pure SVG Interactive Stacked Bar + Commission Trend Line */}
                <div className="w-full overflow-x-auto">
                  {(() => {
                    const maxVal = Math.max(...projectionData.map((d) => d.totalGmv), 1);
                    const svgW = 680;
                    const svgH = 240;
                    const padL = 52;
                    const padB = 28;
                    const padT = 16;
                    const plotW = svgW - padL - 16;
                    const plotH = svgH - padB - padT;
                    const colW = plotW / projectionData.length;

                    // Build SVG polyline points for Net Commission (scaled 4x for clear visual slope)
                    const linePoints = projectionData
                      .map((d, i) => {
                        const x = padL + i * colW + colW / 2;
                        const y = padT + plotH - ((d.commission * 4.2) / maxVal) * plotH;
                        return `${x},${Math.max(padT, y)}`;
                      })
                      .join(' ');

                    return (
                      <svg viewBox={`0 0 ${svgW} ${svgH}`} className="w-full h-60 select-none">
                        {/* Horizontal Gridlines & Y-Axis Labels */}
                        {[0, 0.25, 0.5, 0.75, 1].map((t, idx) => {
                          const y = padT + plotH * (1 - t);
                          return (
                            <g key={idx}>
                              <line
                                x1={padL}
                                y1={y}
                                x2={svgW - 10}
                                y2={y}
                                stroke={theme.chartGrid}
                                strokeDasharray="3 3"
                              />
                              <text
                                x={padL - 8}
                                y={y + 4}
                                textAnchor="end"
                                fontSize="10"
                                fill={theme.chartAxis}
                              >
                                {formatCompactINR(maxVal * t)}
                              </text>
                            </g>
                          );
                        })}

                        {/* Stacked Bars for Module A + Module B */}
                        {projectionData.map((d, i) => {
                          const x = padL + i * colW + colW * 0.2;
                          const barW = colW * 0.6;
                          const hA = (d.moduleAGmv / maxVal) * plotH;
                          const hB = (d.moduleBGmv / maxVal) * plotH;
                          const yA = padT + plotH - hA;
                          const yB = yA - hB;
                          const isHovered = hoveredMonthIdx === i;

                          return (
                            <g
                              key={d.month}
                              onMouseEnter={() => setHoveredMonthIdx(i)}
                              onMouseLeave={() => setHoveredMonthIdx(null)}
                              className="cursor-pointer"
                            >
                              {isHovered && (
                                <rect
                                  x={padL + i * colW + 2}
                                  y={padT}
                                  width={colW - 4}
                                  height={plotH}
                                  rx="6"
                                  fill={theme.isDark ? 'rgba(255,255,255,0.05)' : 'rgba(15,23,42,0.04)'}
                                />
                              )}
                              {/* Module A Bar */}
                              <rect
                                x={x}
                                y={yA}
                                width={barW}
                                height={Math.max(2, hA)}
                                fill={accent.hex}
                                opacity={isHovered ? 1 : 0.88}
                              />
                              {/* Module B Bar */}
                              <rect
                                x={x}
                                y={yB}
                                width={barW}
                                height={Math.max(2, hB)}
                                rx="3"
                                fill={accent.secondaryHex}
                                opacity={isHovered ? 1 : 0.88}
                              />
                              {/* X-Axis Month Label */}
                              <text
                                x={padL + i * colW + colW / 2}
                                y={svgH - 8}
                                textAnchor="middle"
                                fontSize="10"
                                fontWeight={isHovered ? 'bold' : 'normal'}
                                fill={theme.chartAxis}
                              >
                                {d.month}
                              </text>
                            </g>
                          );
                        })}

                        {/* Commission Trend Line Overlay */}
                        <polyline
                          fill="none"
                          stroke="#10B981"
                          strokeWidth="2.5"
                          points={linePoints}
                        />
                        {projectionData.map((d, i) => {
                          const x = padL + i * colW + colW / 2;
                          const y = Math.max(
                            padT,
                            padT + plotH - ((d.commission * 4.2) / maxVal) * plotH
                          );
                          return (
                            <circle
                              key={i}
                              cx={x}
                              cy={y}
                              r={hoveredMonthIdx === i ? 5 : 3}
                              fill="#10B981"
                              stroke="#FFFFFF"
                              strokeWidth="1.5"
                            />
                          );
                        })}
                      </svg>
                    );
                  })()}
                </div>
              </div>

              {/* Interactive Escrow Split Donut Chart */}
              <div className={`lg:col-span-4 ${theme.bgCard} border ${theme.border} p-5 sm:p-6 rounded-2xl shadow-xs flex flex-col justify-between`}>
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className={`font-extrabold text-base ${theme.textPrimary}`}>
                      Escrow Split & Tax Donut
                    </h3>
                    <PieChart className="w-4 h-4 text-emerald-500" />
                  </div>
                  <p className={`text-xs ${theme.textSecondary} mt-0.5`}>
                    Avg Deal Inflow: <strong>{formatINR(donutBreakdown.totalInflow)}</strong>
                  </p>
                </div>

                {/* SVG Donut */}
                <div className="relative flex items-center justify-center my-4">
                  <svg viewBox="0 0 180 180" className="w-44 h-44 -rotate-90">
                    {donutBreakdown.slices.map((slice) => {
                      const radius = 64;
                      const circumference = 2 * Math.PI * radius;
                      const strokeDasharray = `${slice.pct * circumference} ${circumference}`;
                      const strokeDashoffset = -slice.startPct * circumference;
                      const isHovered = hoveredDonutSlice?.id === slice.id;

                      return (
                        <circle
                          key={slice.id}
                          cx="90"
                          cy="90"
                          r={radius}
                          fill="transparent"
                          stroke={slice.color}
                          strokeWidth={isHovered ? 24 : 20}
                          strokeDasharray={strokeDasharray}
                          strokeDashoffset={strokeDashoffset}
                          onMouseEnter={() => setHoveredDonutSlice(slice)}
                          onMouseLeave={() => setHoveredDonutSlice(null)}
                          className="transition-all duration-200 cursor-pointer"
                        />
                      );
                    })}
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none px-4">
                    <span className={`text-[10px] font-bold uppercase ${theme.textSecondary}`}>
                      {hoveredDonutSlice ? hoveredDonutSlice.label.split(' ')[0] : 'Platform Cut'}
                    </span>
                    <span className={`text-base font-extrabold ${theme.textPrimary}`}>
                      {formatINR(
                        hoveredDonutSlice ? hoveredDonutSlice.value : donutBreakdown.platformNet
                      )}
                    </span>
                  </div>
                </div>

                {/* Donut Legend */}
                <div className="space-y-2 text-xs">
                  {donutBreakdown.slices.map((s) => (
                    <div
                      key={s.id}
                      onMouseEnter={() => setHoveredDonutSlice(s)}
                      onMouseLeave={() => setHoveredDonutSlice(null)}
                      className={`flex items-center justify-between p-1.5 rounded-lg cursor-pointer transition ${
                        hoveredDonutSlice?.id === s.id ? theme.bgSubtle : ''
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span
                          className="w-2.5 h-2.5 rounded-full shrink-0"
                          style={{ backgroundColor: s.color }}
                        />
                        <span className={theme.textSecondary}>{s.label}</span>
                      </span>
                      <span className={`font-bold ${theme.textPrimary}`}>{formatINR(s.value)}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* ROW 2: REVENUE SIMULATOR SLIDERS + CONVERSION FUNNEL + COMPLIANCE MONITOR */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Interactive Unit Economics Simulator */}
              <div className={`lg:col-span-5 ${theme.bgCard} border ${theme.border} p-5 sm:p-6 rounded-2xl shadow-xs space-y-4`}>
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-indigo-500/15 text-indigo-500 flex items-center justify-center">
                    <Sliders className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className={`font-extrabold text-base ${theme.textPrimary}`}>
                      Interactive Revenue & Fee Simulator
                    </h3>
                    <p className={`text-xs ${theme.textSecondary}`}>
                      Drag sliders to recalculate the 12-Month Projection & Donut Chart live
                    </p>
                  </div>
                </div>

                <div className="space-y-3.5 text-xs">
                  <div>
                    <div className="flex justify-between font-semibold mb-1">
                      <span className={theme.textSecondary}>Avg Module A Software Deal</span>
                      <span className="font-bold text-blue-500">{formatINR(simAvgSoftwareDeal)}</span>
                    </div>
                    <input
                      type="range"
                      min="80000"
                      max="600000"
                      step="20000"
                      value={simAvgSoftwareDeal}
                      onChange={(e) => setSimAvgSoftwareDeal(Number(e.target.value))}
                      className="w-full accent-blue-600 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between font-semibold mb-1">
                      <span className={theme.textSecondary}>Avg Module B Hiring / Gig Mandate</span>
                      <span className="font-bold text-teal-500">{formatINR(simAvgJobMandate)}</span>
                    </div>
                    <input
                      type="range"
                      min="60000"
                      max="500000"
                      step="20000"
                      value={simAvgJobMandate}
                      onChange={(e) => setSimAvgJobMandate(Number(e.target.value))}
                      className="w-full accent-teal-600 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between font-semibold mb-1">
                      <span className={theme.textSecondary}>Starting Monthly Closed Deals</span>
                      <span className="font-bold text-emerald-500">{simMonthlyDeals} Deals/mo</span>
                    </div>
                    <input
                      type="range"
                      min="6"
                      max="60"
                      step="2"
                      value={simMonthlyDeals}
                      onChange={(e) => setSimMonthlyDeals(Number(e.target.value))}
                      className="w-full accent-emerald-600 cursor-pointer"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-1">
                    <div>
                      <label className={`block font-bold mb-1 ${theme.textSecondary}`}>
                        Seller Commission (%)
                      </label>
                      <input
                        type="number"
                        min="2"
                        max="25"
                        value={simSellerFeePct}
                        onChange={(e) => setSimSellerFeePct(Number(e.target.value))}
                        className={`w-full px-3 py-2 rounded-xl border text-sm font-bold ${theme.inputBg}`}
                      />
                    </div>
                    <div>
                      <label className={`block font-bold mb-1 ${theme.textSecondary}`}>
                        Buyer Escrow Fee (%)
                      </label>
                      <input
                        type="number"
                        min="0"
                        max="10"
                        value={simBuyerFeePct}
                        onChange={(e) => setSimBuyerFeePct(Number(e.target.value))}
                        className={`w-full px-3 py-2 rounded-xl border text-sm font-bold ${theme.inputBg}`}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Marketplace Conversion Funnel Visualization */}
              <div className={`lg:col-span-4 ${theme.bgCard} border ${theme.border} p-5 sm:p-6 rounded-2xl shadow-xs flex flex-col justify-between`}>
                <div>
                  <h3 className={`font-extrabold text-base ${theme.textPrimary}`}>
                    Deal Conversion Funnel
                  </h3>
                  <p className={`text-xs ${theme.textSecondary} mt-0.5`}>
                    End-to-end platform retention from posting to Escrow settlement
                  </p>
                </div>

                <div className="space-y-3 my-4">
                  {funnelSteps.map((step, idx) => (
                    <div key={idx} className="space-y-1">
                      <div className="flex justify-between text-xs font-semibold">
                        <span className={theme.textPrimary}>{step.label}</span>
                        <span className={theme.textSecondary}>
                          <strong>{step.count}</strong> ({step.pct}%)
                        </span>
                      </div>
                      <div className={`w-full h-3 rounded-full ${theme.bgSubtle} overflow-hidden`}>
                        <div
                          style={{ width: `${step.pct}%`, backgroundColor: step.color }}
                          className="h-full rounded-full transition-all duration-500"
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className={`p-3 rounded-xl ${theme.bgSubtle} border ${theme.border} text-xs ${theme.textSecondary}`}>
                  <strong>Key Insight:</strong> 71% of Deal Rooms convert to funded Escrow due to verified KYC badges & milestone assurance.
                </div>
              </div>

              {/* Anti-Leakage & RBI/Tax Compliance Rule Engine */}
              <div className={`lg:col-span-3 ${theme.bgCard} border ${theme.border} p-5 sm:p-6 rounded-2xl shadow-xs flex flex-col justify-between`}>
                <div>
                  <div className="flex items-center gap-2">
                    <ShieldAlert className="w-4 h-4 text-rose-500" />
                    <h3 className={`font-extrabold text-base ${theme.textPrimary}`}>
                      Compliance Guard
                    </h3>
                  </div>
                  <p className={`text-xs ${theme.textSecondary} mt-0.5`}>
                    Active protection rules
                  </p>

                  <div className="space-y-2.5 mt-4 text-xs">
                    {[
                      {
                        key: 'maskContactsPreEscrow',
                        label: 'Mask Phone/Email Pre-Escrow',
                      },
                      {
                        key: 'autoDeductTds194O',
                        label: 'Auto-Deduct 1% TDS (194-O)',
                      },
                      {
                        key: 'requireKycGstBadge',
                        label: 'Enforce GST/PAN KYC',
                      },
                      {
                        key: 'autoSplitRazorpayNodal',
                        label: 'Razorpay Route Split API',
                      },
                    ].map((rule) => (
                      <label
                        key={rule.key}
                        className={`flex items-center justify-between p-2.5 rounded-xl border ${theme.border} ${theme.bgSubtle} cursor-pointer`}
                      >
                        <span className={`font-semibold ${theme.textPrimary}`}>{rule.label}</span>
                        <input
                          type="checkbox"
                          checked={complianceRules[rule.key]}
                          onChange={() =>
                            setComplianceRules((prev) => ({
                              ...prev,
                              [rule.key]: !prev[rule.key],
                            }))
                          }
                          className="w-4 h-4 accent-emerald-600"
                        />
                      </label>
                    ))}
                  </div>
                </div>

                {/* Recent Blocked Attempts Mini-Log */}
                <div className="mt-4 pt-3 border-t border-slate-200/50">
                  <div className="text-[11px] font-bold uppercase text-rose-500 mb-1.5">
                    Live Anti-Leakage Log ({auditLogs.length})
                  </div>
                  <div className="space-y-1.5 max-h-28 overflow-y-auto">
                    {auditLogs.slice(0, 2).map((log) => (
                      <div
                        key={log.id}
                        className={`p-2 rounded-lg text-[11px] ${theme.bgSubtle} border ${theme.border}`}
                      >
                        <div className="font-bold text-rose-500">{log.action}</div>
                        <div className={theme.textSecondary}>{log.deal}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* ROW 3: LIVE ESCROW & PAYOUT SETTLEMENT LEDGER */}
            <div className={`${theme.bgCard} border ${theme.border} rounded-2xl shadow-xs overflow-hidden`}>
              <div className={`p-5 border-b ${theme.border} flex flex-wrap items-center justify-between gap-3`}>
                <div>
                  <h3 className={`font-extrabold text-lg ${theme.textPrimary}`}>
                    Live Escrow Vault & Milestone Payout Ledger
                  </h3>
                  <p className={`text-xs ${theme.textSecondary}`}>
                    Approve verified milestones to release net vendor payouts & recognize JobzonWallah commission
                  </p>
                </div>
                <span className={`text-xs font-bold px-3 py-1.5 rounded-lg ${theme.bgSubtle} ${theme.textPrimary}`}>
                  {ledger.length} Active Contracts
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className={`${theme.bgSubtle} border-b ${theme.border} text-[11px] font-bold uppercase ${theme.textSecondary}`}>
                      <th className="py-3.5 px-4">Escrow ID & Project</th>
                      <th className="py-3.5 px-4">Buyer & Vendor</th>
                      <th className="py-3.5 px-4">Deal Value</th>
                      <th className="py-3.5 px-4">JW Commission</th>
                      <th className="py-3.5 px-4">Net Vendor Payout</th>
                      <th className="py-3.5 px-4">Milestone Status</th>
                      <th className="py-3.5 px-4 text-right">Settlement Action</th>
                    </tr>
                  </thead>
                  <tbody className={`divide-y ${theme.border} text-sm`}>
                    {ledger.map((row) => (
                      <tr key={row.id} className="hover:opacity-95 transition">
                        <td className="py-3.5 px-4">
                          <div className={`font-bold ${theme.textPrimary}`}>{row.project}</div>
                          <div className={`text-xs ${theme.textSecondary}`}>
                            {row.id} • {row.module}
                          </div>
                        </td>
                        <td className="py-3.5 px-4">
                          <div className={`text-xs font-semibold ${theme.textPrimary}`}>
                            Buyer: {row.buyer}
                          </div>
                          <div className="text-xs font-semibold text-blue-500">
                            Vendor: {row.vendor}
                          </div>
                        </td>
                        <td className={`py-3.5 px-4 font-extrabold ${theme.textPrimary}`}>
                          {formatINR(row.dealAmount)}
                        </td>
                        <td className="py-3.5 px-4">
                          <span className="font-extrabold text-emerald-500">
                            +{formatINR(row.commissionEarned)}
                          </span>
                          <div className={`text-[11px] ${theme.textSecondary}`}>
                            ({row.commissionRate}% fee)
                          </div>
                        </td>
                        <td className={`py-3.5 px-4 font-bold ${theme.textPrimary}`}>
                          {formatINR(row.netVendorPayout)}
                        </td>
                        <td className="py-3.5 px-4">
                          <span
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold ${
                              row.status.includes('Released')
                                ? 'bg-emerald-500/15 text-emerald-500 border border-emerald-500/30'
                                : 'bg-amber-500/15 text-amber-500 border border-amber-500/30'
                            }`}
                          >
                            {row.status.includes('Released') ? (
                              <CheckCircle2 className="w-3.5 h-3.5" />
                            ) : (
                              <Lock className="w-3.5 h-3.5" />
                            )}
                            {row.status}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          {row.status.includes('Locked') ? (
                            <button
                              onClick={() => handleAdminReleasePayout(row.id)}
                              className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs transition cursor-pointer"
                            >
                              Approve & Release
                            </button>
                          ) : (
                            <span className={`text-xs font-semibold ${theme.textSecondary}`}>
                              Settled
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        ) : (
          /* ==================== VIEW 1 & 2: BUYER & VENDOR DUAL-MODULE MARKETPLACE ==================== */
          <div className="space-y-6">
            {/* Dual-Module Hero Switcher */}
            <div className={`${theme.bgCard} border ${theme.border} p-4 sm:p-5 rounded-2xl shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4`}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 flex-1">
                <button
                  onClick={() => setActiveModule('software')}
                  className={`flex items-center gap-3.5 p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                    activeModule === 'software'
                      ? `${accent.pillActive} border-transparent`
                      : `${theme.bgSubtle} ${theme.textPrimary} ${theme.border} hover:opacity-90`
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                      activeModule === 'software'
                        ? 'bg-white/20 text-white'
                        : 'bg-blue-500/15 text-blue-500'
                    }`}
                  >
                    <Cpu className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider opacity-80">
                      Module A • B2B Software & SaaS
                    </div>
                    <div className="font-extrabold text-sm sm:text-base">
                      Software & Business Tools
                    </div>
                    <div className="text-xs opacity-85 mt-0.5">
                      CRM, HRMS, ATS, ERP & Custom Implementation
                    </div>
                  </div>
                </button>

                <button
                  onClick={() => setActiveModule('jobs')}
                  className={`flex items-center gap-3.5 p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                    activeModule === 'jobs'
                      ? `${accent.pillActive} border-transparent`
                      : `${theme.bgSubtle} ${theme.textPrimary} ${theme.border} hover:opacity-90`
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                      activeModule === 'jobs'
                        ? 'bg-white/20 text-white'
                        : 'bg-emerald-500/15 text-emerald-500'
                    }`}
                  >
                    <Users className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider opacity-80">
                      Module B • Talent & Agencies
                    </div>
                    <div className="font-extrabold text-sm sm:text-base">
                      Jobs, Recruiters & Freelance Gigs
                    </div>
                    <div className="text-xs opacity-85 mt-0.5">
                      Bulk Hiring Mandates, Contract Pods & Freelancers
                    </div>
                  </div>
                </button>
              </div>

              {/* Search Input */}
              <div className="relative w-full lg:w-80">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={
                    activeModule === 'software'
                      ? 'Search CRM, HRMS, ATS, ERP...'
                      : 'Search React, Sales Mandate, HR...'
                  }
                  className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 ${accent.ring} ${theme.inputBg}`}
                />
              </div>
            </div>

            {/* Active Role Perspective Strip */}
            <div className={`flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-xl ${theme.bgCard} border ${theme.border}`}>
              <div className="flex items-center gap-2.5 text-sm">
                <span
                  className={`w-2.5 h-2.5 rounded-full ${
                    role === 'buyer' ? 'bg-blue-500' : 'bg-emerald-500'
                  }`}
                />
                <span className={`font-bold ${theme.textPrimary}`}>
                  {role === 'buyer'
                    ? 'Buyer / Client Portal: Compare Verified Proposals Side-by-Side & Lock Deals in Escrow'
                    : 'Vendor / Freelancer Portal: Bid with Milestone Splits & Guaranteed Escrow Payouts'}
                </span>
              </div>
              <div className={`text-xs ${theme.textSecondary}`}>
                Showing <strong className={theme.textPrimary}>{filteredListings.length}</strong> active{' '}
                {activeModule === 'software' ? 'Software Requirements' : 'Hiring & Gig Mandates'}
              </div>
            </div>

            {/* Marketplace Requirements Feed */}
            <div className="grid grid-cols-1 gap-4">
              {filteredListings.map((item) => (
                <div
                  key={item.id}
                  className={`${theme.bgCard} border ${theme.border} hover:border-blue-400 transition-all rounded-2xl p-5 sm:p-6 shadow-xs`}
                >
                  <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-5">
                    {/* Left Info */}
                    <div className="space-y-3 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`text-xs font-bold px-2.5 py-1 rounded-lg border ${
                            theme.isDark ? accent.badgeDark : accent.badge
                          }`}
                        >
                          {item.category}
                        </span>
                        <span className={`text-xs font-semibold ${theme.textSecondary}`}>
                          {item.id}
                        </span>
                        <span className={theme.textMuted}>•</span>
                        <span className={`text-xs ${theme.textSecondary}`}>{item.postedAgo}</span>
                        <span
                          className={`ml-auto sm:ml-2 inline-flex items-center gap-1 text-xs font-bold px-2.5 py-0.5 rounded-full ${
                            item.status === 'Escrow Funded'
                              ? 'bg-emerald-500/15 text-emerald-500 border border-emerald-500/30'
                              : item.status === 'Completed & Settled'
                              ? 'bg-blue-500/15 text-blue-500 border border-blue-500/30'
                              : 'bg-amber-500/15 text-amber-500 border border-amber-500/30'
                          }`}
                        >
                          {item.status === 'Escrow Funded' && <Lock className="w-3 h-3" />}
                          {item.status}
                        </span>
                      </div>

                      <h3 className={`text-lg sm:text-xl font-extrabold ${theme.textPrimary}`}>
                        {item.title}
                      </h3>

                      <div className={`flex flex-wrap items-center gap-4 text-xs sm:text-sm ${theme.textSecondary}`}>
                        <span className={`flex items-center gap-1.5 font-bold ${theme.textPrimary}`}>
                          <Building2 className="w-4 h-4 text-slate-400" />
                          {item.company}
                          {item.verified && (
                            <BadgeCheck
                              className="w-4 h-4 text-emerald-500"
                              title="KYC & GST Verified Buyer"
                            />
                          )}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Clock className="w-4 h-4 text-slate-400" />
                          Timeline: <strong className={theme.textPrimary}>{item.timeline}</strong>
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Layers className="w-4 h-4 text-slate-400" />
                          Scope: <strong className={theme.textPrimary}>{item.teamSize}</strong>
                        </span>
                      </div>

                      <p className={`text-sm ${theme.textSecondary} leading-relaxed`}>
                        {item.description}
                      </p>

                      <div className="flex flex-wrap gap-2 pt-1">
                        {item.tags.map((tag, idx) => (
                          <span
                            key={idx}
                            className={`text-xs font-semibold px-2.5 py-1 rounded-md ${theme.bgSubtle} ${theme.textSecondary}`}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Right Budget & Role Action Box */}
                    <div className={`lg:w-76 ${theme.bgSubtle} rounded-xl p-4 border ${theme.border} flex flex-col justify-between shrink-0`}>
                      <div>
                        <div className={`text-xs font-bold uppercase ${theme.textSecondary}`}>
                          Estimated Budget
                        </div>
                        <div className={`text-2xl font-extrabold ${theme.textPrimary} mt-0.5`}>
                          {formatINR(item.budget)}
                        </div>
                        <div className="flex items-center gap-1.5 text-xs text-emerald-500 font-bold mt-1">
                          <ShieldCheck className="w-3.5 h-3.5" />
                          <span>100% Escrow Protected Deal</span>
                        </div>
                      </div>

                      <div className={`mt-4 pt-3 border-t ${theme.border} space-y-2`}>
                        {role === 'buyer' ? (
                          <>
                            <button
                              onClick={() => setViewBidsListing(item)}
                              className={`w-full py-2.5 px-4 rounded-xl ${accent.btn} font-bold text-sm flex items-center justify-center gap-2 shadow-xs transition cursor-pointer`}
                            >
                              <Eye className="w-4 h-4" />
                              <span>Compare Proposals ({item.proposals.length})</span>
                            </button>
                            {item.proposals.length > 0 && (
                              <button
                                onClick={() =>
                                  openDealRoomWithProposal(item, item.proposals[0])
                                }
                                className="w-full py-2 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition cursor-pointer"
                              >
                                <MessageSquare className="w-3.5 h-3.5" />
                                <span>Open Deal Room & Escrow</span>
                              </button>
                            )}
                          </>
                        ) : (
                          <>
                            <button
                              onClick={() => {
                                setBidForm({
                                  vendorName: 'ApexTech Digital Agency',
                                  quote: Math.round(item.budget * 0.92),
                                  deliveryDays: 21,
                                  milestoneSplit: '30% Advance / 40% UAT / 30% Go-Live',
                                  pitch: '',
                                });
                                setActiveProposalModalListing(item);
                              }}
                              className={`w-full py-2.5 px-4 rounded-xl ${accent.btn} font-bold text-sm flex items-center justify-center gap-2 shadow-xs transition cursor-pointer`}
                            >
                              <Send className="w-4 h-4" />
                              <span>Submit Bid & Milestone Split</span>
                            </button>
                            {item.proposals.length > 0 && (
                              <button
                                onClick={() =>
                                  openDealRoomWithProposal(item, item.proposals[0])
                                }
                                className={`w-full py-2 px-3 rounded-xl ${theme.bgCard} ${theme.textPrimary} border ${theme.border} font-bold text-xs flex items-center justify-center gap-1.5 hover:opacity-90 transition cursor-pointer`}
                              >
                                <MessageSquare className="w-3.5 h-3.5" />
                                <span>Negotiate in Deal Room</span>
                              </button>
                            )}
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* ==================== MODAL 1: POST A REQUIREMENT (BUYER) ==================== */}
      {showPostModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className={`${theme.bgCard} ${theme.textPrimary} border ${theme.border} rounded-2xl max-w-lg w-full p-6 shadow-2xl max-h-[90vh] overflow-y-auto`}>
            <div className={`flex items-center justify-between border-b ${theme.border} pb-4`}>
              <div>
                <span className="text-xs font-bold uppercase text-blue-500">
                  Client Requirement Posting
                </span>
                <h3 className="text-xl font-extrabold">
                  Post Software or Hiring Mandate
                </h3>
              </div>
              <button
                onClick={() => setShowPostModal(false)}
                className="p-2 rounded-lg text-slate-400 hover:bg-slate-500/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handlePostRequirement} className="space-y-4 mt-4">
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() =>
                    setNewReq({
                      ...newReq,
                      module: 'software',
                      category: 'CRM & WhatsApp API',
                    })
                  }
                  className={`p-3 rounded-xl border text-left text-xs font-bold transition cursor-pointer ${
                    newReq.module === 'software'
                      ? `${accent.borderActive} bg-blue-500/10 text-blue-500`
                      : `${theme.border} ${theme.textSecondary}`
                  }`}
                >
                  Module A: Software / SaaS
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setNewReq({
                      ...newReq,
                      module: 'jobs',
                      category: 'Bulk Recruitment Mandate',
                    })
                  }
                  className={`p-3 rounded-xl border text-left text-xs font-bold transition cursor-pointer ${
                    newReq.module === 'jobs'
                      ? `${accent.borderActive} bg-blue-500/10 text-blue-500`
                      : `${theme.border} ${theme.textSecondary}`
                  }`}
                >
                  Module B: Jobs / Freelance
                </button>
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">Requirement Title *</label>
                <input
                  type="text"
                  required
                  placeholder={
                    newReq.module === 'software'
                      ? 'e.g., Custom HRMS + Payroll Setup for 120 Employees'
                      : 'e.g., Hiring 8 Inside Sales Executives or React Developer'
                  }
                  value={newReq.title}
                  onChange={(e) => setNewReq({ ...newReq, title: e.target.value })}
                  className={`w-full px-3.5 py-2.5 rounded-xl border text-sm ${theme.inputBg}`}
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span>Estimated Escrow Budget</span>
                  <span className="text-emerald-500 font-extrabold">
                    {formatINR(newReq.budget)}
                  </span>
                </div>
                <input
                  type="range"
                  min="50000"
                  max="1000000"
                  step="10000"
                  value={newReq.budget}
                  onChange={(e) => setNewReq({ ...newReq, budget: Number(e.target.value) })}
                  className="w-full accent-blue-600 cursor-pointer"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold mb-1">Company Name</label>
                  <input
                    type="text"
                    value={newReq.company}
                    onChange={(e) => setNewReq({ ...newReq, company: e.target.value })}
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm ${theme.inputBg}`}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">Target Timeline</label>
                  <input
                    type="text"
                    value={newReq.timeline}
                    onChange={(e) => setNewReq({ ...newReq, timeline: e.target.value })}
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm ${theme.inputBg}`}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">
                  Key Features / Deliverables
                </label>
                <textarea
                  rows="3"
                  placeholder="Describe integrations, milestones, or candidate skills required..."
                  value={newReq.description}
                  onChange={(e) => setNewReq({ ...newReq, description: e.target.value })}
                  className={`w-full px-3.5 py-2.5 rounded-xl border text-sm ${theme.inputBg}`}
                />
              </div>

              <div className="flex justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setShowPostModal(false)}
                  className={`px-4 py-2.5 rounded-xl border ${theme.border} text-sm font-semibold cursor-pointer`}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className={`px-5 py-2.5 rounded-xl ${accent.btn} text-sm font-bold shadow-sm cursor-pointer`}
                >
                  Publish to Marketplace
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==================== MODAL 2: VENDOR BID & MILESTONE CALCULATOR ==================== */}
      {activeProposalModalListing && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className={`${theme.bgCard} ${theme.textPrimary} border ${theme.border} rounded-2xl max-w-lg w-full p-6 shadow-2xl max-h-[92vh] overflow-y-auto`}>
            <div className={`flex items-center justify-between border-b ${theme.border} pb-4`}>
              <div>
                <span className="text-xs font-bold uppercase text-emerald-500">
                  Vendor Proposal & Milestone Calculator
                </span>
                <h3 className="text-lg font-extrabold line-clamp-1">
                  {activeProposalModalListing.title}
                </h3>
              </div>
              <button
                onClick={() => setActiveProposalModalListing(null)}
                className="p-2 rounded-lg text-slate-400 hover:bg-slate-500/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmitProposal} className="space-y-4 mt-4">
              <div>
                <label className="block text-xs font-bold mb-1">
                  Your Agency / Freelancer Profile Name
                </label>
                <input
                  type="text"
                  required
                  value={bidForm.vendorName}
                  onChange={(e) => setBidForm({ ...bidForm, vendorName: e.target.value })}
                  className={`w-full px-3.5 py-2.5 rounded-xl border text-sm font-semibold ${theme.inputBg}`}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold mb-1">Your Quote Amount (₹)</label>
                  <input
                    type="number"
                    required
                    value={bidForm.quote}
                    onChange={(e) => setBidForm({ ...bidForm, quote: Number(e.target.value) })}
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm font-extrabold text-blue-500 ${theme.inputBg}`}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">Delivery Timeline (Days)</label>
                  <input
                    type="number"
                    required
                    value={bidForm.deliveryDays}
                    onChange={(e) =>
                      setBidForm({ ...bidForm, deliveryDays: Number(e.target.value) })
                    }
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm font-bold ${theme.inputBg}`}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">Escrow Milestone Split</label>
                <select
                  value={bidForm.milestoneSplit}
                  onChange={(e) => setBidForm({ ...bidForm, milestoneSplit: e.target.value })}
                  className={`w-full px-3.5 py-2.5 rounded-xl border text-sm font-semibold ${theme.inputBg}`}
                >
                  <option value="30% Advance / 40% UAT / 30% Go-Live">
                    30% Advance / 40% UAT / 30% Go-Live (Standard)
                  </option>
                  <option value="20% Kickoff / 40% Beta / 40% Handover">
                    20% Kickoff / 40% Beta / 40% Handover
                  </option>
                  <option value="50% Milestone-1 / 50% Final Completion">
                    50% Milestone-1 / 50% Final Completion
                  </option>
                </select>
              </div>

              {/* Live Net Payout Breakdown Card */}
              <div className="bg-slate-900 text-white p-4 rounded-xl space-y-2 text-xs border border-slate-700">
                <div className="flex justify-between text-slate-300">
                  <span>Client Billed Quote:</span>
                  <span className="font-bold text-white">{formatINR(bidForm.quote)}</span>
                </div>
                <div className="flex justify-between text-amber-300">
                  <span>JobzonWallah Commission ({simSellerFeePct}%):</span>
                  <span>
                    -{formatINR(Math.round((bidForm.quote * simSellerFeePct) / 100))}
                  </span>
                </div>
                {simIncludeTds && (
                  <div className="flex justify-between text-slate-400">
                    <span>Sec 194-O TDS Deduction (1%):</span>
                    <span>-{formatINR(Math.round(bidForm.quote * 0.01))}</span>
                  </div>
                )}
                <div className="border-t border-slate-700 pt-2 flex justify-between text-sm font-extrabold text-emerald-400">
                  <span>Your Guaranteed Escrow Net Payout:</span>
                  <span>
                    {formatINR(
                      bidForm.quote -
                        Math.round((bidForm.quote * simSellerFeePct) / 100) -
                        (simIncludeTds ? Math.round(bidForm.quote * 0.01) : 0)
                    )}
                  </span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">
                  Execution Pitch & Case Studies
                </label>
                <textarea
                  rows="3"
                  required
                  placeholder="Highlight relevant deployments, team strength, or turnaround SLA..."
                  value={bidForm.pitch}
                  onChange={(e) => setBidForm({ ...bidForm, pitch: e.target.value })}
                  className={`w-full px-3.5 py-2.5 rounded-xl border text-sm ${theme.inputBg}`}
                />
              </div>

              <div className="flex justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setActiveProposalModalListing(null)}
                  className={`px-4 py-2.5 rounded-xl border ${theme.border} text-sm font-semibold cursor-pointer`}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold shadow-sm cursor-pointer"
                >
                  Send Binding Quote
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==================== MODAL 3: SIDE-BY-SIDE PROPOSAL COMPARISON DRAWER ==================== */}
      {viewBidsListing && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className={`${theme.bgCard} ${theme.textPrimary} border ${theme.border} rounded-2xl max-w-5xl w-full p-6 shadow-2xl max-h-[92vh] overflow-y-auto`}>
            <div className={`flex items-center justify-between border-b ${theme.border} pb-4`}>
              <div>
                <span className="text-xs font-bold uppercase text-blue-500">
                  Side-by-Side Verified Vendor Comparison ({viewBidsListing.proposals.length} Bids)
                </span>
                <h3 className="text-lg sm:text-xl font-extrabold">{viewBidsListing.title}</h3>
              </div>
              <button
                onClick={() => setViewBidsListing(null)}
                className="p-2 rounded-lg text-slate-400 hover:bg-slate-500/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {viewBidsListing.proposals.length === 0 ? (
              <div className={`text-center py-10 ${theme.textSecondary} text-sm`}>
                No proposals yet. Switch to <strong>Vendor / Freelancer</strong> role at the top to submit the first quote!
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-5">
                {viewBidsListing.proposals.map((prop, index) => (
                  <div
                    key={prop.id}
                    className={`rounded-2xl border ${
                      index === 0 ? accent.borderActive : theme.border
                    } ${theme.bgSubtle} p-5 flex flex-col justify-between space-y-4 relative`}
                  >
                    {index === 0 && (
                      <span className="absolute -top-3 right-4 px-2.5 py-0.5 rounded-full bg-emerald-500 text-slate-950 font-extrabold text-[10px] uppercase">
                        Top Recommended
                      </span>
                    )}

                    <div className="space-y-3">
                      <div>
                        <div className="font-extrabold text-base">{prop.vendorName}</div>
                        <div className="flex items-center gap-2 mt-1 text-xs">
                          <span className="inline-flex items-center gap-1 font-bold text-amber-500">
                            <Star className="w-3.5 h-3.5 fill-amber-500" />
                            {prop.rating}
                          </span>
                          <span className={theme.textSecondary}>
                            ({prop.completedDeals} Escrow deals)
                          </span>
                        </div>
                      </div>

                      <div className={`p-3 rounded-xl ${theme.bgCard} border ${theme.border}`}>
                        <div className={`text-[11px] font-bold uppercase ${theme.textSecondary}`}>
                          Quoted Deal Value
                        </div>
                        <div className="text-2xl font-extrabold text-emerald-500 mt-0.5">
                          {formatINR(prop.quote)}
                        </div>
                        <div className={`text-xs ${theme.textSecondary} mt-1`}>
                          Delivery: <strong className={theme.textPrimary}>{prop.deliveryDays} Days</strong>
                        </div>
                      </div>

                      <div className="text-xs">
                        <div className={`font-bold ${theme.textSecondary} mb-0.5`}>
                          Escrow Milestone Schedule:
                        </div>
                        <div className="font-semibold text-blue-500">
                          {prop.milestoneSplit || '30% Advance / 40% UAT / 30% Go-Live'}
                        </div>
                      </div>

                      <p className={`text-xs ${theme.textSecondary} leading-relaxed`}>
                        "{prop.pitch}"
                      </p>
                    </div>

                    <button
                      onClick={() => openDealRoomWithProposal(viewBidsListing, prop)}
                      className="w-full py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold flex items-center justify-center gap-1.5 shadow-sm transition cursor-pointer"
                    >
                      <Lock className="w-3.5 h-3.5" />
                      <span>Accept & Lock in Escrow</span>
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ==================== MODAL 4: PROTECTED DEAL ROOM & 4-STAGE ESCROW STEPPER ==================== */}
      {dealRoom && (
        <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5">
          <div className={`${theme.bgCard} ${theme.textPrimary} rounded-2xl max-w-5xl w-full shadow-2xl border ${theme.border} overflow-hidden flex flex-col max-h-[92vh]`}>
            {/* Deal Room Top Bar */}
            <div className="bg-slate-900 text-white px-5 py-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center border border-emerald-500/30">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-extrabold text-sm sm:text-base">
                      JobzonWallah Protected Deal Room
                    </span>
                    <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-500 text-slate-950">
                      Stage {dealRoom.stage} of 4
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 line-clamp-1">
                    {dealRoom.listing.title} • {dealRoom.proposal.vendorName}
                  </p>
                </div>
              </div>

              <button
                onClick={() => setDealRoom(null)}
                className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Split-Pane Deal Room Body */}
            <div className="grid grid-cols-1 lg:grid-cols-12 flex-1 overflow-y-auto">
              {/* Left Pane: Protected Chat + Anti-Leakage Guard */}
              <div className={`lg:col-span-7 flex flex-col border-b lg:border-b-0 lg:border-r ${theme.border} ${theme.bgSubtle}`}>
                <div className="bg-amber-500/15 border-b border-amber-500/30 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2 text-amber-600 font-semibold">
                    <Lock className="w-3.5 h-3.5 shrink-0" />
                    <span>
                      <strong>Anti-Leakage Shield:</strong> Phone/email masked until Stage 2 Escrow Lock.
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      handleSendChat('Call me directly on 9876543210 or email raj@agency.in')
                    }
                    className="px-2.5 py-1 rounded-md bg-amber-500 text-slate-950 font-extrabold text-[11px] hover:bg-amber-400 transition cursor-pointer"
                  >
                    Test Phone Masking
                  </button>
                </div>

                {leakageAlert && (
                  <div className="bg-rose-600 text-white px-4 py-2 text-xs font-bold flex items-center justify-between">
                    <span className="flex items-center gap-1.5">
                      <AlertTriangle className="w-4 h-4" />
                      Off-platform contact info blocked & logged! Lock Escrow first.
                    </span>
                    <button onClick={() => setLeakageAlert(false)} className="underline ml-2">
                      Dismiss
                    </button>
                  </div>
                )}

                {/* Chat Messages Stream */}
                <div className="p-4 space-y-3 flex-1 overflow-y-auto min-h-[250px] max-h-[350px]">
                  {chatMessages.map((m) =>
                    m.sender === 'system' ? (
                      <div
                        key={m.id}
                        className="bg-emerald-500/15 border border-emerald-500/30 text-emerald-500 text-xs font-bold p-3 rounded-xl text-center"
                      >
                        {m.text}
                      </div>
                    ) : (
                      <div
                        key={m.id}
                        className={`flex flex-col ${
                          m.sender === 'buyer' ? 'items-end' : 'items-start'
                        }`}
                      >
                        <div className={`text-[11px] ${theme.textSecondary} mb-1 px-1`}>
                          {m.name} • {m.time}
                        </div>
                        <div
                          className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl text-sm ${
                            m.flagged
                              ? 'bg-rose-500/15 text-rose-500 border border-rose-500/40 font-semibold'
                              : m.sender === 'buyer'
                              ? `${accent.btn} rounded-br-xs`
                              : `${theme.bgCard} ${theme.textPrimary} border ${theme.border} rounded-bl-xs`
                          }`}
                        >
                          {m.text}
                        </div>
                      </div>
                    )
                  )}
                </div>

                {/* Chat Input */}
                <div className={`p-3 ${theme.bgCard} border-t ${theme.border} flex items-center gap-2`}>
                  <input
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSendChat()}
                    placeholder="Type message or test sharing phone number..."
                    className={`flex-1 px-3.5 py-2 rounded-xl border text-sm focus:outline-none ${theme.inputBg}`}
                  />
                  <button
                    type="button"
                    onClick={() => handleSendChat()}
                    className={`px-4 py-2 rounded-xl ${accent.btn} text-sm font-bold flex items-center gap-1.5 cursor-pointer`}
                  >
                    <Send className="w-4 h-4" />
                    <span>Send</span>
                  </button>
                </div>
              </div>

              {/* Right Pane: 4-Stage Interactive Escrow Stepper & Split Summary */}
              <div className={`lg:col-span-5 p-5 ${theme.bgCard} flex flex-col justify-between space-y-4`}>
                <div className="space-y-4">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-emerald-500">
                      Interactive Escrow Settlement
                    </span>
                    <h4 className="text-lg font-extrabold mt-0.5">
                      4-Stage Vault Lifecycle
                    </h4>
                  </div>

                  {/* Deal Financial Split Box */}
                  <div className={`${theme.bgSubtle} rounded-xl p-3.5 border ${theme.border} space-y-2 text-xs`}>
                    <div className="flex justify-between">
                      <span className={theme.textSecondary}>Agreed Deal Value:</span>
                      <span className="font-extrabold">{formatINR(dealRoom.proposal.quote)}</span>
                    </div>
                    <div className="flex justify-between text-emerald-500 font-bold">
                      <span>JobzonWallah Commission ({simSellerFeePct}%):</span>
                      <span>
                        {formatINR(Math.round((dealRoom.proposal.quote * simSellerFeePct) / 100))}
                      </span>
                    </div>
                    <div className={`flex justify-between ${theme.textSecondary}`}>
                      <span>Sec 194-O TDS (1%):</span>
                      <span>-{formatINR(Math.round(dealRoom.proposal.quote * 0.01))}</span>
                    </div>
                    <div className={`border-t ${theme.border} pt-2 flex justify-between font-extrabold text-sm`}>
                      <span>Net Vendor Payout:</span>
                      <span className="text-blue-500">
                        {formatINR(
                          dealRoom.proposal.quote -
                            Math.round((dealRoom.proposal.quote * simSellerFeePct) / 100) -
                            Math.round(dealRoom.proposal.quote * 0.01)
                        )}
                      </span>
                    </div>
                  </div>

                  {/* Interactive 4-Stage Stepper */}
                  <div className="space-y-2 text-xs">
                    {[
                      {
                        num: 1,
                        title: '1. Proposal & Milestone Agreed',
                        desc: dealRoom.proposal.milestoneSplit || '30% / 40% / 30% Split',
                      },
                      {
                        num: 2,
                        title: '2. Funds Locked in Escrow Vault',
                        desc: '100% protected via Razorpay/Cashfree Split',
                      },
                      {
                        num: 3,
                        title: '3. Milestone Deliverables Uploaded',
                        desc: 'Vendor submits UAT / Candidate joining proof',
                      },
                      {
                        num: 4,
                        title: '4. Commission Split & Payout Released',
                        desc: 'Platform fee retained, net payout to Vendor',
                      },
                    ].map((st) => {
                      const isDone = dealRoom.stage >= st.num;
                      return (
                        <div
                          key={st.num}
                          onClick={() => handleAdvanceDealStage(st.num)}
                          className={`p-2.5 rounded-xl border transition cursor-pointer flex items-center justify-between ${
                            isDone
                              ? 'bg-emerald-500/10 border-emerald-500/40'
                              : `${theme.bgSubtle} ${theme.border} opacity-75 hover:opacity-100`
                          }`}
                        >
                          <div>
                            <div
                              className={`font-bold ${
                                isDone ? 'text-emerald-500' : theme.textPrimary
                              }`}
                            >
                              {st.title}
                            </div>
                            <div className={`text-[11px] ${theme.textSecondary}`}>{st.desc}</div>
                          </div>
                          {isDone ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                          ) : (
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-500/20">
                              Click
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Primary Next-Stage Action CTA */}
                <div>
                  {dealRoom.stage === 1 && (
                    <button
                      onClick={() => handleAdvanceDealStage(2)}
                      className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-md transition cursor-pointer"
                    >
                      <Lock className="w-4 h-4" />
                      <span>Lock Deal & Fund Escrow ({formatINR(dealRoom.proposal.quote)})</span>
                    </button>
                  )}
                  {dealRoom.stage === 2 && (
                    <button
                      onClick={() => handleAdvanceDealStage(3)}
                      className={`w-full py-3 px-4 rounded-xl ${accent.btn} font-extrabold text-sm flex items-center justify-center gap-2 shadow-md transition cursor-pointer`}
                    >
                      <FileCheck2 className="w-4 h-4" />
                      <span>Mark Milestone Deliverables Complete</span>
                    </button>
                  )}
                  {dealRoom.stage === 3 && (
                    <button
                      onClick={() => handleAdvanceDealStage(4)}
                      className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-md transition cursor-pointer"
                    >
                      <Unlock className="w-4 h-4" />
                      <span>Approve & Release Payout to Vendor</span>
                    </button>
                  )}
                  {dealRoom.stage === 4 && (
                    <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-500 text-xs font-extrabold text-center">
                      Deal Settled! Commission & Payout recorded in Admin Ledger.
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}