import React, { useState, useMemo } from 'react';
import {
  Briefcase,
  Cpu,
  ShieldCheck,
  Wallet,
  Plus,
  Search,
  Filter,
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
  Award,
  X,
  Sliders,
  Eye,
  FileCheck2,
  BadgeCheck,
  Percent,
  HelpCircle,
  ChevronRight,
  ExternalLink
} from 'lucide-react';

// Helper to format Indian Rupees cleanly
const formatINR = (amount) => {
  if (isNaN(amount)) return '₹0';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
};

// Initial Pre-populated Marketplace Listings (Module A & Module B)
const INITIAL_LISTINGS = [
  {
    id: 'REQ-101',
    module: 'software',
    category: 'CRM & Automation',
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
        verified: true,
        pitch:
          'Ready-to-deploy custom CRM module with mobile app for site-visit tracking and instant WhatsApp brochure triggers.',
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
    tags: ['HRMS', 'Payroll', 'ATS', 'Compliance'],
    proposals: [
      {
        id: 'PROP-3',
        vendorName: 'PeopleCore SaaS India',
        rating: 4.95,
        completedDeals: 52,
        quote: 295000,
        deliveryDays: 35,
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
        verified: true,
        pitch:
          'We have a pre-vetted database of 400+ Fintech & SaaS field sales closers. First batch of interviews within 48 hours.',
      },
      {
        id: 'PROP-5',
        vendorName: 'HireFast Consultants',
        rating: 4.6,
        completedDeals: 27,
        quote: 195000,
        deliveryDays: 28,
        verified: true,
        pitch:
          'Dedicated 3-recruiter pod with 60-day free replacement guarantee backed by JobzonWallah Escrow.',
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
        verified: true,
        pitch:
          'Ex-HealthTech lead engineer. Built WebRTC consultation flows serving 50k+ patients/month. Ready to start immediately.',
      },
    ],
  },
];

// Initial Admin Escrow Ledger Deals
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
    milestone: 'Milestone 1: UAT Sign-off Ready',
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
    milestone: 'Milestone 2: Go-Live Approval',
    date: '14 Dec 2026',
  },
];

export default function App() {
  // Active Perspective Role: 'buyer' | 'vendor' | 'admin'
  const [role, setRole] = useState('buyer');
  // Active Marketplace Module: 'software' (Module A) | 'jobs' (Module B)
  const [activeModule, setActiveModule] = useState('software');
  // Search & Filter state
  const [searchQuery, setSearchQuery] = useState('');
  // Listings & Ledger State
  const [listings, setListings] = useState(INITIAL_LISTINGS);
  const [ledger, setLedger] = useState(INITIAL_LEDGER);
  const [platformCommissionPct, setPlatformCommissionPct] = useState(10);

  // Modals & Drawers
  const [showPostModal, setShowPostModal] = useState(false);
  const [activeProposalModalListing, setActiveProposalModalListing] = useState(null);
  const [viewBidsListing, setViewBidsListing] = useState(null);
  const [dealRoom, setDealRoom] = useState(null); // { listing, proposal, escrowStatus }
  const [showPitchGuide, setShowPitchGuide] = useState(true);
  const [toastMessage, setToastMessage] = useState(null);

  // New Requirement Form State
  const [newReq, setNewReq] = useState({
    module: 'software',
    category: 'CRM & Automation',
    title: '',
    company: 'Metro Retail India Pvt Ltd',
    budget: 150000,
    timeline: '30 Days',
    teamSize: '25 Users',
    description: '',
  });

  // Vendor Bid Form State
  const [bidForm, setBidForm] = useState({
    vendorName: 'ApexTech Digital Agency',
    quote: 140000,
    deliveryDays: 20,
    pitch: '',
  });

  // Deal Room Chat State
  const [chatMessages, setChatMessages] = useState([]);
  const [chatInput, setChatInput] = useState('');
  const [leakageAlert, setLeakageAlert] = useState(false);

  // Admin Revenue Simulator State
  const [simDealValue, setSimDealValue] = useState(250000);
  const [simSellerFeePct, setSimSellerFeePct] = useState(10);
  const [simBuyerFeePct, setSimBuyerFeePct] = useState(2);
  const [simIncludeTds, setSimIncludeTds] = useState(true);

  const triggerToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  // Filtered Listings by Module & Search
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

  // Admin KPI Calculations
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

  // Handle Creating a New Requirement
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
      budget: Number(newReq.budget) || 100000,
      timeline: newReq.timeline || '30 Days',
      teamSize: newReq.teamSize || '15 Users',
      postedAgo: 'Just now',
      status: 'Open for Bids',
      description:
        newReq.description ||
        'Looking for a verified partner with milestone-based delivery via JobzonWallah Escrow.',
      tags: [newReq.category, 'Escrow Protected', 'Verified Buyer'],
      proposals: [],
    };
    setListings([created, ...listings]);
    setActiveModule(newReq.module);
    setShowPostModal(false);
    setNewReq({
      module: activeModule,
      category: activeModule === 'software' ? 'CRM & Automation' : 'Recruitment Mandate',
      title: '',
      company: 'Metro Retail India Pvt Ltd',
      budget: 150000,
      timeline: '30 Days',
      teamSize: '25 Users',
      description: '',
    });
    triggerToast(`Requirement "${created.id}" is now LIVE on JobzonWallah Marketplace!`);
  };

  // Handle Vendor Submitting a Proposal
  const handleSubmitProposal = (e) => {
    e.preventDefault();
    if (!activeProposalModalListing) return;
    const newProp = {
      id: `PROP-${Math.floor(100 + Math.random() * 899)}`,
      vendorName: bidForm.vendorName || 'Verified Partner Studio',
      rating: 4.9,
      completedDeals: 22,
      quote: Number(bidForm.quote) || activeProposalModalListing.budget,
      deliveryDays: Number(bidForm.deliveryDays) || 21,
      verified: true,
      pitch:
        bidForm.pitch ||
        'Ready to execute with full milestone transparency and JobzonWallah Escrow assurance.',
    };

    setListings((prev) =>
      prev.map((item) =>
        item.id === activeProposalModalListing.id
          ? { ...item, proposals: [newProp, ...item.proposals] }
          : item
      )
    );
    setActiveProposalModalListing(null);
    triggerToast(
      `Proposal submitted! Net payout of ${formatINR(
        newProp.quote * (1 - platformCommissionPct / 100)
      )} locked in quote.`
    );
  };

  // Open Deal Room for a Listing + Selected Proposal
  const openDealRoomWithProposal = (listing, proposal) => {
    setViewBidsListing(null);
    setLeakageAlert(false);
    const alreadyFunded = listing.status === 'Escrow Funded';
    setDealRoom({
      listing,
      proposal,
      escrowStatus: alreadyFunded ? 'funded' : 'negotiating', // 'negotiating' | 'funded' | 'released'
    });
    setChatMessages([
      {
        id: 1,
        sender: 'vendor',
        name: proposal.vendorName,
        time: '10:14 AM',
        text: `Hi ${listing.company}! We reviewed your scope for "${listing.title}". We can deliver in ${proposal.deliveryDays} days for ${formatINR(
          proposal.quote
        )} with full milestone sign-offs.`,
      },
      {
        id: 2,
        sender: 'buyer',
        name: listing.company,
        time: '10:18 AM',
        text: 'Sounds aligned. Once we lock the deal in JobzonWallah Escrow, can you kick off discovery tomorrow?',
      },
      {
        id: 3,
        sender: 'vendor',
        name: proposal.vendorName,
        time: '10:20 AM',
        text: 'Yes 100%! Our team is ready. You can fund Milestone 1 in Escrow right here to unlock kickoff.',
      },
    ]);
  };

  // Smart Anti-Leakage Detection on Chat Send
  const handleSendChat = (customText = null) => {
    const textToSend = customText !== null ? customText : chatInput;
    if (!textToSend.trim()) return;

    // Detect Indian phone numbers (10 digits), emails, or off-platform keywords
    const phoneRegex = /(\+91[\-\s]?)?[6-9]\d{9}/;
    const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/;
    const offPlatformRegex = /(whatsapp me|call me on|direct bank|gpay|paytm direct|outside)/i;

    if (
      dealRoom?.escrowStatus === 'negotiating' &&
      (phoneRegex.test(textToSend) || emailRegex.test(textToSend) || offPlatformRegex.test(textToSend))
    ) {
      setLeakageAlert(true);
      const masked = textToSend
        .replace(phoneRegex, '[PHONE HIDDEN BY ESCROW SHIELD]')
        .replace(emailRegex, '[EMAIL HIDDEN BY ESCROW SHIELD]');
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

  // Lock Deal & Fund Escrow
  const handleFundEscrow = () => {
    if (!dealRoom) return;
    const { listing, proposal } = dealRoom;
    const commissionAmt = Math.round((proposal.quote * platformCommissionPct) / 100);
    const tdsAmt = Math.round(proposal.quote * 0.01);
    const netVendor = proposal.quote - commissionAmt - tdsAmt;

    setDealRoom({ ...dealRoom, escrowStatus: 'funded' });
    setListings((prev) =>
      prev.map((item) => (item.id === listing.id ? { ...item, status: 'Escrow Funded' } : item))
    );

    const newEscrowEntry = {
      id: `ESC-${Math.floor(8850 + Math.random() * 140)}`,
      project: listing.title.slice(0, 36) + (listing.title.length > 36 ? '...' : ''),
      buyer: listing.company.split('(')[0].trim(),
      vendor: proposal.vendorName,
      module: listing.module === 'software' ? 'Module A: Software' : 'Module B: Recruitment',
      dealAmount: proposal.quote,
      commissionRate: platformCommissionPct,
      commissionEarned: commissionAmt,
      tdsDeducted: tdsAmt,
      netVendorPayout: netVendor,
      status: 'Escrow Funded (Locked)',
      milestone: '100% Funded in Vault',
      date: '15 Dec 2026',
    };

    setLedger((prev) => [newEscrowEntry, ...prev]);
    setChatMessages((prev) => [
      ...prev,
      {
        id: Date.now(),
        sender: 'system',
        text: `ESCROW LOCKED: ${formatINR(
          proposal.quote
        )} received in JobzonWallah Escrow Vault. Commission (${platformCommissionPct}% = ${formatINR(
          commissionAmt
        )}) secured. Vendor may now begin work!`,
      },
    ]);
    triggerToast(`Escrow Funded (${formatINR(proposal.quote)})! Added to Admin Escrow Ledger.`);
  };

  // Release Escrow Payout to Vendor
  const handleReleaseEscrowFromDealRoom = () => {
    if (!dealRoom) return;
    const { listing, proposal } = dealRoom;
    setDealRoom({ ...dealRoom, escrowStatus: 'released' });
    setListings((prev) =>
      prev.map((item) => (item.id === listing.id ? { ...item, status: 'Completed & Settled' } : item))
    );
    setLedger((prev) =>
      prev.map((entry) =>
        entry.vendor === proposal.vendorName && entry.status.includes('Locked')
          ? { ...entry, status: 'Released to Vendor', milestone: 'Settled via IMPS/NEFT' }
          : entry
      )
    );
    setChatMessages((prev) => [
      ...prev,
      {
        id: Date.now(),
        sender: 'system',
        text: `PAYOUT SETTLED: Milestone approved! Net payout released to ${proposal.vendorName} & platform commission credited to JobzonWallah.`,
      },
    ]);
    triggerToast('Milestone Approved! Commission credited & Vendor Payout released.');
  };

  // Admin 1-Click Release from Ledger
  const handleAdminReleasePayout = (escrowId) => {
    setLedger((prev) =>
      prev.map((row) =>
        row.id === escrowId
          ? { ...row, status: 'Released to Vendor', milestone: 'Admin Settled (NEFT)' }
          : row
      )
    );
    triggerToast(`Escrow ${escrowId} settled! Commission retained & Vendor paid.`);
  };

  // Simulator Calculations
  const simBreakdown = useMemo(() => {
    const sellerComm = Math.round((simDealValue * simSellerFeePct) / 100);
    const buyerFee = Math.round((simDealValue * simBuyerFeePct) / 100);
    const totalPlatformRevenue = sellerComm + buyerFee;
    const gstOnCommission = Math.round(totalPlatformRevenue * 0.18);
    const tdsSection194O = simIncludeTds ? Math.round(simDealValue * 0.01) : 0;
    const vendorNetReceivable = simDealValue - sellerComm - tdsSection194O;
    const buyerTotalPayable = simDealValue + buyerFee;
    return {
      sellerComm,
      buyerFee,
      totalPlatformRevenue,
      gstOnCommission,
      tdsSection194O,
      vendorNetReceivable,
      buyerTotalPayable,
    };
  }, [simDealValue, simSellerFeePct, simBuyerFeePct, simIncludeTds]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans pb-16">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-3 bg-slate-900 text-white px-5 py-3.5 rounded-xl shadow-2xl border border-emerald-500/40 animate-bounce">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span className="text-sm font-medium">{toastMessage}</span>
        </div>
      )}

      {/* TOP DEMO PERSPECTIVE SWITCHER BAR (For Client Pitch) */}
      <div className="bg-slate-950 text-white border-b border-slate-800 px-4 py-2.5">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs sm:text-sm">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-semibold border border-emerald-500/30">
              <Sparkles className="w-3.5 h-3.5" /> Interactive Pitch Prototype
            </span>
            <span className="text-slate-400 hidden md:inline">
              Switch Role to Demo Complete 2-Sided Flow:
            </span>
          </div>

          {/* 3-Role Switcher Pills */}
          <div className="flex items-center bg-slate-900 p-1 rounded-xl border border-slate-800">
            <button
              onClick={() => setRole('buyer')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all ${
                role === 'buyer'
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Building2 className="w-3.5 h-3.5" />
              <span>1. Buyer / Client</span>
            </button>
            <button
              onClick={() => setRole('vendor')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all ${
                role === 'vendor'
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Briefcase className="w-3.5 h-3.5" />
              <span>2. Vendor / Freelancer</span>
            </button>
            <button
              onClick={() => setRole('admin')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all ${
                role === 'admin'
                  ? 'bg-emerald-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>3. Admin & Escrow Revenue</span>
            </button>
          </div>
        </div>
      </div>

      {/* MAIN BRAND HEADER */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-4">
          {/* Brand Identity */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 to-slate-900 flex items-center justify-center text-white font-extrabold text-lg shadow-md">
              JW
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xl font-extrabold tracking-tight text-slate-900">
                  Jobzon<span className="text-indigo-600">Wallah</span>
                </span>
                <span className="text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200">
                  Escrow 2.0
                </span>
              </div>
              <p className="text-xs text-slate-500">
                B2B Software, Recruitment & Freelance Escrow Marketplace
              </p>
            </div>
          </div>

          {/* Right Header Actions & Escrow Vault Indicator */}
          <div className="flex items-center gap-3">
            <div
              onClick={() => setRole('admin')}
              className="cursor-pointer hidden sm:flex items-center gap-2.5 bg-slate-50 hover:bg-emerald-50/60 transition-colors border border-slate-200 px-3.5 py-2 rounded-xl"
              title="Click to inspect Admin Escrow Vault"
            >
              <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center">
                <Lock className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[11px] font-medium text-slate-500">Active Escrow Vault</div>
                <div className="text-sm font-bold text-slate-900">
                  {formatINR(adminStats.activeEscrow)}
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
                      activeModule === 'software' ? 'CRM & Automation' : 'Recruitment Mandate',
                  }));
                  setShowPostModal(true);
                }}
                className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm px-4 py-2.5 rounded-xl shadow-sm transition-all cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Post Requirement</span>
              </button>
            )}

            {role === 'vendor' && (
              <div className="flex items-center gap-2 bg-indigo-50 text-indigo-700 border border-indigo-200 px-3.5 py-2 rounded-xl text-xs font-semibold">
                <BadgeCheck className="w-4 h-4 text-indigo-600" />
                <span>Verified Partner Mode</span>
              </div>
            )}

            <button
              onClick={() => setShowPitchGuide(!showPitchGuide)}
              className="p-2.5 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 transition-colors"
              title="Toggle Sales Pitch Demo Guide"
            >
              <HelpCircle className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* SALES PITCH DEMO GUIDE BANNER (Collapsible) */}
      {showPitchGuide && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-5">
          <div className="bg-gradient-to-r from-indigo-900 via-slate-900 to-slate-900 text-white rounded-2xl p-4 sm:p-5 shadow-lg border border-indigo-500/30 relative">
            <button
              onClick={() => setShowPitchGuide(false)}
              className="absolute top-3.5 right-3.5 text-slate-400 hover:text-white p-1"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-1">
                  <Sparkles className="w-4 h-4" /> Client Demo Script (4-Step Closing Flow)
                </div>
                <h2 className="text-base sm:text-lg font-bold">
                  Show JobzonWallah how they evolve from a Job Board into a Commission-Earning Escrow Marketplace
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 text-xs">
                <button
                  onClick={() => {
                    setRole('buyer');
                    setShowPostModal(true);
                  }}
                  className="text-left bg-white/10 hover:bg-white/15 p-2.5 rounded-xl border border-white/10 transition"
                >
                  <div className="font-bold text-indigo-300">Step 1: Buyer Posts</div>
                  <div className="text-slate-300 mt-0.5">Post CRM/HRMS or Hiring mandate</div>
                </button>
                <button
                  onClick={() => setRole('vendor')}
                  className="text-left bg-white/10 hover:bg-white/15 p-2.5 rounded-xl border border-white/10 transition"
                >
                  <div className="font-bold text-indigo-300">Step 2: Vendor Bids</div>
                  <div className="text-slate-300 mt-0.5">See auto-commission deduction</div>
                </button>
                <button
                  onClick={() => {
                    setRole('buyer');
                    openDealRoomWithProposal(listings[0], listings[0].proposals[0]);
                  }}
                  className="text-left bg-white/10 hover:bg-white/15 p-2.5 rounded-xl border border-white/10 transition"
                >
                  <div className="font-bold text-emerald-300">Step 3: Deal & Escrow</div>
                  <div className="text-slate-300 mt-0.5">Anti-leakage chat + Lock Escrow</div>
                </button>
                <button
                  onClick={() => setRole('admin')}
                  className="text-left bg-emerald-500/20 hover:bg-emerald-500/30 p-2.5 rounded-xl border border-emerald-400/30 transition"
                >
                  <div className="font-bold text-emerald-300">Step 4: Revenue Split</div>
                  <div className="text-slate-200 mt-0.5">Commission & GST/TDS Simulator</div>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MAIN CONTENT AREA */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-6">
        {/* ==================== VIEW 3: ADMIN & ESCROW REVENUE DASHBOARD ==================== */}
        {role === 'admin' ? (
          <div className="space-y-6">
            {/* Admin Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-600">
                  JobzonWallah Founder & Finance Console
                </span>
                <h1 className="text-2xl font-extrabold text-slate-900 mt-0.5">
                  Escrow Vault, Commission Split & Compliance Ledger
                </h1>
                <p className="text-sm text-slate-500 mt-1">
                  Zero commission leakage: Every chat, milestone, GST/TDS deduction, and vendor payout flows through one ledger.
                </p>
              </div>
              <div className="flex items-center gap-2 bg-emerald-50 text-emerald-800 border border-emerald-200 px-4 py-2.5 rounded-xl text-xs font-semibold">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>RBI Nodal / Escrow Split Compliant Flow</span>
              </div>
            </div>

            {/* 4 KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
                <div className="flex items-center justify-between text-slate-500 text-xs font-semibold uppercase">
                  <span>Total Platform GMV</span>
                  <TrendingUp className="w-4 h-4 text-indigo-600" />
                </div>
                <div className="text-2xl font-extrabold text-slate-900 mt-2">
                  {formatINR(adminStats.totalGMV)}
                </div>
                <div className="text-xs text-emerald-600 font-medium mt-1">
                  +28% MoM across Module A & B
                </div>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
                <div className="flex items-center justify-between text-slate-500 text-xs font-semibold uppercase">
                  <span>Active Escrow Locked</span>
                  <Lock className="w-4 h-4 text-amber-600" />
                </div>
                <div className="text-2xl font-extrabold text-slate-900 mt-2">
                  {formatINR(adminStats.activeEscrow)}
                </div>
                <div className="text-xs text-slate-500 mt-1">
                  100% advance protected against off-platform deals
                </div>
              </div>

              <div className="bg-gradient-to-br from-emerald-600 to-teal-700 text-white p-5 rounded-2xl shadow-md">
                <div className="flex items-center justify-between text-emerald-100 text-xs font-semibold uppercase">
                  <span>JobzonWallah Net Revenue</span>
                  <IndianRupee className="w-4 h-4 text-white" />
                </div>
                <div className="text-2xl font-extrabold mt-2">
                  {formatINR(adminStats.totalCommission)}
                </div>
                <div className="text-xs text-emerald-100 mt-1">
                  Auto-deducted platform commission
                </div>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
                <div className="flex items-center justify-between text-slate-500 text-xs font-semibold uppercase">
                  <span>Pending Vendor Payouts</span>
                  <Wallet className="w-4 h-4 text-indigo-600" />
                </div>
                <div className="text-2xl font-extrabold text-slate-900 mt-2">
                  {formatINR(adminStats.pendingPayouts)}
                </div>
                <div className="text-xs text-slate-500 mt-1">
                  Releases upon Buyer milestone sign-off
                </div>
              </div>
            </div>

            {/* Interactive Commission & Compliance Split Simulator */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-5">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                    <Sliders className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900">Live Commission & Split Simulator</h3>
                    <p className="text-xs text-slate-500">
                      Test hybrid monetization (Seller Commission + Buyer Convenience Fee)
                    </p>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-sm font-semibold mb-1.5">
                    <span className="text-slate-700">Deal / Contract Value</span>
                    <span className="text-indigo-600 font-bold">{formatINR(simDealValue)}</span>
                  </div>
                  <input
                    type="range"
                    min="50000"
                    max="1000000"
                    step="25000"
                    value={simDealValue}
                    onChange={(e) => setSimDealValue(Number(e.target.value))}
                    className="w-full accent-indigo-600 cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] text-slate-400 mt-1">
                    <span>₹50,000</span>
                    <span>₹5,00,000</span>
                    <span>₹10,00,000</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Vendor / Agency Fee (%)
                    </label>
                    <input
                      type="number"
                      min="0"
                      max="30"
                      value={simSellerFeePct}
                      onChange={(e) => setSimSellerFeePct(Number(e.target.value))}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm font-bold text-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Buyer Escrow Fee (%)
                    </label>
                    <input
                      type="number"
                      min="0"
                      max="15"
                      value={simBuyerFeePct}
                      onChange={(e) => setSimBuyerFeePct(Number(e.target.value))}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm font-bold text-slate-900"
                    />
                  </div>
                </div>

                <label className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer">
                  <div>
                    <div className="text-xs font-bold text-slate-800">
                      Auto-Deduct 1% E-Commerce TDS (Sec 194-O)
                    </div>
                    <div className="text-[11px] text-slate-500">
                      Built-in Indian marketplace tax compliance
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={simIncludeTds}
                    onChange={(e) => setSimIncludeTds(e.target.checked)}
                    className="w-4 h-4 accent-indigo-600"
                  />
                </label>
              </div>

              {/* Simulator Live Output Card */}
              <div className="lg:col-span-7 bg-slate-900 text-white p-6 rounded-2xl shadow-lg flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                    <div>
                      <span className="text-xs uppercase tracking-wider text-emerald-400 font-bold">
                        Automated Split Settlement Preview
                      </span>
                      <h3 className="text-lg font-bold mt-0.5">
                        How Every Rupee Splits on JobzonWallah
                      </h3>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-500/30">
                      Net Take-Rate: {simSellerFeePct + simBuyerFeePct}%
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-5">
                    <div className="bg-slate-800/80 p-4 rounded-xl border border-slate-700">
                      <div className="text-xs text-slate-400">Buyer Pays into Escrow</div>
                      <div className="text-xl font-extrabold text-white mt-1">
                        {formatINR(simBreakdown.buyerTotalPayable)}
                      </div>
                      <div className="text-[11px] text-slate-400 mt-1">
                        Deal ({formatINR(simDealValue)}) + {simBuyerFeePct}% Escrow Fee
                      </div>
                    </div>

                    <div className="bg-emerald-950/80 p-4 rounded-xl border border-emerald-500/40">
                      <div className="text-xs text-emerald-300 font-semibold">
                        JobzonWallah Commission
                      </div>
                      <div className="text-xl font-extrabold text-emerald-400 mt-1">
                        {formatINR(simBreakdown.totalPlatformRevenue)}
                      </div>
                      <div className="text-[11px] text-emerald-200/80 mt-1">
                        + {formatINR(simBreakdown.gstOnCommission)} GST (18%)
                      </div>
                    </div>

                    <div className="bg-slate-800/80 p-4 rounded-xl border border-slate-700">
                      <div className="text-xs text-slate-400">Vendor / Freelancer Payout</div>
                      <div className="text-xl font-extrabold text-indigo-300 mt-1">
                        {formatINR(simBreakdown.vendorNetReceivable)}
                      </div>
                      <div className="text-[11px] text-slate-400 mt-1">
                        After {simSellerFeePct}% fee & {formatINR(simBreakdown.tdsSection194O)} TDS
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300">
                  <span>
                    Why Clients Love This: Zero manual invoicing, zero commission leakage, instant GST/TDS audit trail.
                  </span>
                </div>
              </div>
            </div>

            {/* Live Escrow & Payout Ledger Table */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
              <div className="p-5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="font-bold text-slate-900 text-lg">
                    Live Escrow Vault & Payout Settlement Ledger
                  </h3>
                  <p className="text-xs text-slate-500">
                    Approve completed milestones to release vendor funds & realize platform commission
                  </p>
                </div>
                <span className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700">
                  {ledger.length} Active Escrow Contracts
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase text-slate-500">
                      <th className="py-3.5 px-4">Escrow ID & Deal</th>
                      <th className="py-3.5 px-4">Parties</th>
                      <th className="py-3.5 px-4">Deal Value</th>
                      <th className="py-3.5 px-4">JW Commission</th>
                      <th className="py-3.5 px-4">Net Vendor Payout</th>
                      <th className="py-3.5 px-4">Status</th>
                      <th className="py-3.5 px-4 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-sm">
                    {ledger.map((row) => (
                      <tr key={row.id} className="hover:bg-slate-50/80 transition-colors">
                        <td className="py-3.5 px-4">
                          <div className="font-bold text-slate-900">{row.project}</div>
                          <div className="text-xs text-slate-500">
                            {row.id} • {row.module}
                          </div>
                        </td>
                        <td className="py-3.5 px-4">
                          <div className="text-xs font-semibold text-slate-800">
                            Buyer: {row.buyer}
                          </div>
                          <div className="text-xs text-indigo-600 font-medium">
                            Vendor: {row.vendor}
                          </div>
                        </td>
                        <td className="py-3.5 px-4 font-bold text-slate-900">
                          {formatINR(row.dealAmount)}
                        </td>
                        <td className="py-3.5 px-4">
                          <span className="font-bold text-emerald-600">
                            +{formatINR(row.commissionEarned)}
                          </span>
                          <div className="text-[11px] text-slate-400">
                            ({row.commissionRate}% fee)
                          </div>
                        </td>
                        <td className="py-3.5 px-4 font-semibold text-slate-700">
                          {formatINR(row.netVendorPayout)}
                        </td>
                        <td className="py-3.5 px-4">
                          <span
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${
                              row.status.includes('Released')
                                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                : 'bg-amber-50 text-amber-700 border border-amber-200'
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
                              className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-xs transition cursor-pointer"
                            >
                              Approve & Release
                            </button>
                          ) : (
                            <span className="text-xs text-slate-400 font-medium">Settled</span>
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
            <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              {/* Module A & Module B Tabs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 flex-1">
                <button
                  onClick={() => setActiveModule('software')}
                  className={`flex items-center gap-3.5 p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                    activeModule === 'software'
                      ? 'bg-indigo-600 text-white border-indigo-600 shadow-md'
                      : 'bg-slate-50 hover:bg-slate-100 text-slate-800 border-slate-200'
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                      activeModule === 'software'
                        ? 'bg-white/20 text-white'
                        : 'bg-indigo-100 text-indigo-600'
                    }`}
                  >
                    <Cpu className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider opacity-80">
                      Module A • B2B Tech
                    </div>
                    <div className="font-bold text-sm sm:text-base">
                      Software & Business Tools
                    </div>
                    <div
                      className={`text-xs mt-0.5 ${
                        activeModule === 'software' ? 'text-indigo-100' : 'text-slate-500'
                      }`}
                    >
                      CRM, HRMS, ATS, ERP & Custom Implementation
                    </div>
                  </div>
                </button>

                <button
                  onClick={() => setActiveModule('jobs')}
                  className={`flex items-center gap-3.5 p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                    activeModule === 'jobs'
                      ? 'bg-indigo-600 text-white border-indigo-600 shadow-md'
                      : 'bg-slate-50 hover:bg-slate-100 text-slate-800 border-slate-200'
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                      activeModule === 'jobs'
                        ? 'bg-white/20 text-white'
                        : 'bg-emerald-100 text-emerald-700'
                    }`}
                  >
                    <Users className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider opacity-80">
                      Module B • Talent & Agencies
                    </div>
                    <div className="font-bold text-sm sm:text-base">
                      Jobs, Recruiters & Freelance Gigs
                    </div>
                    <div
                      className={`text-xs mt-0.5 ${
                        activeModule === 'jobs' ? 'text-indigo-100' : 'text-slate-500'
                      }`}
                    >
                      Recruitment Mandates, Contract Pods & Freelancers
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
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>

            {/* Active Perspective Banner */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-xl bg-white border border-slate-200">
              <div className="flex items-center gap-2.5 text-sm">
                <span
                  className={`w-2.5 h-2.5 rounded-full ${
                    role === 'buyer' ? 'bg-indigo-600' : 'bg-emerald-500'
                  }`}
                />
                <span className="font-bold text-slate-900">
                  {role === 'buyer'
                    ? 'Buyer / Client Dashboard: Compare Verified Proposals & Lock Deals in Escrow'
                    : 'Vendor / Freelancer Marketplace: Bid on Verified Leads & Get Guaranteed Escrow Payouts'}
                </span>
              </div>
              <div className="text-xs text-slate-500">
                Showing <strong className="text-slate-800">{filteredListings.length}</strong> active{' '}
                {activeModule === 'software' ? 'Software Requirements' : 'Hiring & Gig Mandates'}
              </div>
            </div>

            {/* Marketplace Requirements Feed */}
            <div className="grid grid-cols-1 gap-4">
              {filteredListings.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl border border-slate-200 hover:border-indigo-300 transition-all p-5 sm:p-6 shadow-xs"
                >
                  <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-5">
                    {/* Left Info */}
                    <div className="space-y-3 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-700">
                          {item.category}
                        </span>
                        <span className="text-xs text-slate-500 font-medium">{item.id}</span>
                        <span className="text-slate-300">•</span>
                        <span className="text-xs text-slate-500">{item.postedAgo}</span>
                        <span
                          className={`ml-auto sm:ml-2 inline-flex items-center gap-1 text-xs font-bold px-2.5 py-0.5 rounded-full ${
                            item.status === 'Escrow Funded'
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                              : item.status === 'Completed & Settled'
                              ? 'bg-slate-100 text-slate-700'
                              : 'bg-amber-50 text-amber-700 border border-amber-200'
                          }`}
                        >
                          {item.status === 'Escrow Funded' && <Lock className="w-3 h-3" />}
                          {item.status}
                        </span>
                      </div>

                      <h3 className="text-lg sm:text-xl font-bold text-slate-900">{item.title}</h3>

                      <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-600">
                        <span className="flex items-center gap-1.5 font-semibold text-slate-800">
                          <Building2 className="w-4 h-4 text-slate-400" />
                          {item.company}
                          {item.verified && (
                            <BadgeCheck
                              className="w-4 h-4 text-emerald-600"
                              title="KYC Verified Buyer"
                            />
                          )}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Clock className="w-4 h-4 text-slate-400" />
                          Timeline: <strong>{item.timeline}</strong>
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Layers className="w-4 h-4 text-slate-400" />
                          Scope: <strong>{item.teamSize}</strong>
                        </span>
                      </div>

                      <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>

                      <div className="flex flex-wrap gap-2 pt-1">
                        {item.tags.map((tag, idx) => (
                          <span
                            key={idx}
                            className="text-xs font-medium px-2.5 py-1 rounded-md bg-slate-100 text-slate-600"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Right Budget & CTA Box */}
                    <div className="lg:w-72 bg-slate-50 rounded-xl p-4 border border-slate-200 flex flex-col justify-between shrink-0">
                      <div>
                        <div className="text-xs font-semibold text-slate-500 uppercase">
                          Estimated Budget
                        </div>
                        <div className="text-2xl font-extrabold text-slate-900 mt-0.5">
                          {formatINR(item.budget)}
                        </div>
                        <div className="flex items-center gap-1.5 text-xs text-emerald-700 font-medium mt-1">
                          <ShieldCheck className="w-3.5 h-3.5" />
                          <span>100% Escrow Protected Deal</span>
                        </div>
                      </div>

                      <div className="mt-4 pt-3 border-t border-slate-200 space-y-2">
                        {role === 'buyer' ? (
                          <>
                            <button
                              onClick={() => setViewBidsListing(item)}
                              className="w-full py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-xs transition cursor-pointer"
                            >
                              <Eye className="w-4 h-4" />
                              <span>View Proposals ({item.proposals.length})</span>
                            </button>
                            {item.proposals.length > 0 && (
                              <button
                                onClick={() =>
                                  openDealRoomWithProposal(item, item.proposals[0])
                                }
                                className="w-full py-2 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs flex items-center justify-center gap-1.5 transition cursor-pointer"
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
                                  deliveryDays: 20,
                                  pitch: '',
                                });
                                setActiveProposalModalListing(item);
                              }}
                              className="w-full py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-xs transition cursor-pointer"
                            >
                              <Send className="w-4 h-4" />
                              <span>Submit Proposal / Quote</span>
                            </button>
                            {item.proposals.length > 0 && (
                              <button
                                onClick={() =>
                                  openDealRoomWithProposal(item, item.proposals[0])
                                }
                                className="w-full py-2 px-3 rounded-xl bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 font-semibold text-xs flex items-center justify-center gap-1.5 transition cursor-pointer"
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
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <span className="text-xs font-bold uppercase text-indigo-600">
                  Client Requirement Posting
                </span>
                <h3 className="text-xl font-extrabold text-slate-900">
                  Post Software or Hiring Mandate
                </h3>
              </div>
              <button
                onClick={() => setShowPostModal(false)}
                className="p-2 rounded-lg text-slate-400 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handlePostRequirement} className="space-y-4 mt-4">
              {/* Module Selector */}
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() =>
                    setNewReq({
                      ...newReq,
                      module: 'software',
                      category: 'CRM & Automation',
                    })
                  }
                  className={`p-3 rounded-xl border text-left text-xs font-bold transition ${
                    newReq.module === 'software'
                      ? 'bg-indigo-50 border-indigo-600 text-indigo-700'
                      : 'border-slate-200 text-slate-600'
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
                  className={`p-3 rounded-xl border text-left text-xs font-bold transition ${
                    newReq.module === 'jobs'
                      ? 'bg-indigo-50 border-indigo-600 text-indigo-700'
                      : 'border-slate-200 text-slate-600'
                  }`}
                >
                  Module B: Jobs / Freelance
                </button>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Requirement Title *
                </label>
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
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Estimated Budget (₹)
                  </label>
                  <input
                    type="number"
                    required
                    value={newReq.budget}
                    onChange={(e) => setNewReq({ ...newReq, budget: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-bold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Target Timeline
                  </label>
                  <input
                    type="text"
                    value={newReq.timeline}
                    onChange={(e) => setNewReq({ ...newReq, timeline: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Company Name
                  </label>
                  <input
                    type="text"
                    value={newReq.company}
                    onChange={(e) => setNewReq({ ...newReq, company: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Team / Hiring Size
                  </label>
                  <input
                    type="text"
                    value={newReq.teamSize}
                    onChange={(e) => setNewReq({ ...newReq, teamSize: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Key Features / Deliverables
                </label>
                <textarea
                  rows="3"
                  placeholder="Describe integrations, milestones, or candidate skills required..."
                  value={newReq.description}
                  onChange={(e) => setNewReq({ ...newReq, description: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>

              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 flex items-center gap-2.5 text-xs text-emerald-800">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>
                  Your funds stay safe in <strong>JobzonWallah Escrow</strong> until you approve project milestones.
                </span>
              </div>

              <div className="flex justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setShowPostModal(false)}
                  className="px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold text-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold shadow-sm cursor-pointer"
                >
                  Publish to Marketplace
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==================== MODAL 2: SUBMIT PROPOSAL (VENDOR / FREELANCER) ==================== */}
      {activeProposalModalListing && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <span className="text-xs font-bold uppercase text-emerald-600">
                  Submit Verified Proposal
                </span>
                <h3 className="text-lg font-extrabold text-slate-900 line-clamp-1">
                  {activeProposalModalListing.title}
                </h3>
              </div>
              <button
                onClick={() => setActiveProposalModalListing(null)}
                className="p-2 rounded-lg text-slate-400 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmitProposal} className="space-y-4 mt-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Your Agency / Freelancer Profile Name
                </label>
                <input
                  type="text"
                  required
                  value={bidForm.vendorName}
                  onChange={(e) => setBidForm({ ...bidForm, vendorName: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Your Quote Amount (₹)
                  </label>
                  <input
                    type="number"
                    required
                    value={bidForm.quote}
                    onChange={(e) => setBidForm({ ...bidForm, quote: Number(e.target.value) })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-bold text-indigo-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Delivery Timeline (Days)
                  </label>
                  <input
                    type="number"
                    required
                    value={bidForm.deliveryDays}
                    onChange={(e) =>
                      setBidForm({ ...bidForm, deliveryDays: Number(e.target.value) })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-bold"
                  />
                </div>
              </div>

              {/* Real-Time Commission & Net Payout Calculator for Vendor */}
              <div className="bg-slate-900 text-white p-4 rounded-xl space-y-2 text-xs">
                <div className="flex justify-between text-slate-300">
                  <span>Client Billed Quote:</span>
                  <span className="font-bold text-white">{formatINR(bidForm.quote)}</span>
                </div>
                <div className="flex justify-between text-amber-300">
                  <span>JobzonWallah Platform Fee ({platformCommissionPct}%):</span>
                  <span>
                    -{formatINR(Math.round((bidForm.quote * platformCommissionPct) / 100))}
                  </span>
                </div>
                <div className="border-t border-slate-700 pt-2 flex justify-between text-sm font-extrabold text-emerald-400">
                  <span>Your Guaranteed Escrow Payout:</span>
                  <span>
                    {formatINR(
                      bidForm.quote - Math.round((bidForm.quote * platformCommissionPct) / 100)
                    )}
                  </span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Execution Pitch & Milestone Plan
                </label>
                <textarea
                  rows="3"
                  required
                  placeholder="Highlight relevant case studies, tech stack, or recruitment turnaround speed..."
                  value={bidForm.pitch}
                  onChange={(e) => setBidForm({ ...bidForm, pitch: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>

              <div className="flex justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setActiveProposalModalListing(null)}
                  className="px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold text-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold shadow-sm cursor-pointer"
                >
                  Send Binding Quote
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==================== MODAL 3: COMPARE PROPOSALS (BUYER) ==================== */}
      {viewBidsListing && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <span className="text-xs font-bold uppercase text-indigo-600">
                  Compare Verified Proposals ({viewBidsListing.proposals.length})
                </span>
                <h3 className="text-lg font-extrabold text-slate-900">{viewBidsListing.title}</h3>
              </div>
              <button
                onClick={() => setViewBidsListing(null)}
                className="p-2 rounded-lg text-slate-400 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 mt-4">
              {viewBidsListing.proposals.length === 0 ? (
                <div className="text-center py-8 text-slate-500 text-sm">
                  No proposals yet. Switch to <strong>Vendor / Freelancer</strong> role at the top to submit the first bid!
                </div>
              ) : (
                viewBidsListing.proposals.map((prop) => (
                  <div
                    key={prop.id}
                    className="p-4 rounded-xl border border-slate-200 hover:border-indigo-400 transition bg-slate-50/60 space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-slate-900 text-base">
                            {prop.vendorName}
                          </span>
                          <span className="inline-flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                            <Star className="w-3 h-3 fill-emerald-600 text-emerald-600" />
                            {prop.rating} ({prop.completedDeals} deals)
                          </span>
                        </div>
                        <div className="text-xs text-slate-500 mt-0.5">
                          Delivery in <strong>{prop.deliveryDays} Days</strong> • KYC & GST Verified
                        </div>
                      </div>

                      <div className="text-right">
                        <div className="text-xs text-slate-500">Quoted Price</div>
                        <div className="text-xl font-extrabold text-indigo-600">
                          {formatINR(prop.quote)}
                        </div>
                      </div>
                    </div>

                    <p className="text-sm text-slate-700 bg-white p-3 rounded-lg border border-slate-200">
                      "{prop.pitch}"
                    </p>

                    <div className="flex justify-end">
                      <button
                        onClick={() => openDealRoomWithProposal(viewBidsListing, prop)}
                        className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-2 shadow-xs transition cursor-pointer"
                      >
                        <MessageSquare className="w-4 h-4" />
                        <span>Open Deal Room & Lock Escrow</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* ==================== MODAL 4: IN-PLATFORM DEAL ROOM & ESCROW LOCK ==================== */}
      {dealRoom && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5">
          <div className="bg-white rounded-2xl max-w-5xl w-full shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh]">
            {/* Deal Room Top Bar */}
            <div className="bg-slate-900 text-white px-5 py-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center border border-emerald-500/30">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm sm:text-base">
                      JobzonWallah Protected Deal Room
                    </span>
                    <span
                      className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                        dealRoom.escrowStatus === 'funded'
                          ? 'bg-emerald-500 text-slate-950'
                          : dealRoom.escrowStatus === 'released'
                          ? 'bg-indigo-500 text-white'
                          : 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                      }`}
                    >
                      {dealRoom.escrowStatus === 'funded'
                        ? 'ESCROW FUNDED & LOCKED'
                        : dealRoom.escrowStatus === 'released'
                        ? 'MILESTONE SETTLED'
                        : 'PRE-ESCROW NEGOTIATION'}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 line-clamp-1">
                    {dealRoom.listing.title} • {dealRoom.proposal.vendorName}
                  </p>
                </div>
              </div>

              <button
                onClick={() => setDealRoom(null)}
                className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Split-Pane Deal Room Body */}
            <div className="grid grid-cols-1 lg:grid-cols-12 flex-1 overflow-y-auto">
              {/* Left Pane: Protected Chat + Anti-Leakage Shield */}
              <div className="lg:col-span-7 flex flex-col border-b lg:border-b-0 lg:border-r border-slate-200 bg-slate-50">
                {/* Anti-Leakage Protection Notice */}
                <div className="bg-amber-50 border-b border-amber-200 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-amber-900">
                  <div className="flex items-center gap-2">
                    <Lock className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                    <span>
                      <strong>Anti-Leakage Guard Active:</strong> Phone numbers & emails are masked until Escrow is funded.
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      handleSendChat('Call me directly on 9876543210 or email raj@agency.in')
                    }
                    className="px-2.5 py-1 rounded-md bg-amber-200/80 hover:bg-amber-300 font-bold text-[11px] text-amber-950 transition cursor-pointer"
                  >
                    Test Phone Block
                  </button>
                </div>

                {leakageAlert && (
                  <div className="bg-rose-600 text-white px-4 py-2 text-xs font-semibold flex items-center justify-between">
                    <span className="flex items-center gap-1.5">
                      <AlertTriangle className="w-4 h-4" />
                      Off-platform contact info blocked! Lock Escrow first to unlock direct contact.
                    </span>
                    <button onClick={() => setLeakageAlert(false)} className="underline ml-2">
                      Dismiss
                    </button>
                  </div>
                )}

                {/* Chat Messages Stream */}
                <div className="p-4 space-y-3 flex-1 overflow-y-auto min-h-[260px] max-h-[360px]">
                  {chatMessages.map((m) =>
                    m.sender === 'system' ? (
                      <div
                        key={m.id}
                        className="bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-semibold p-3 rounded-xl text-center"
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
                        <div className="text-[11px] text-slate-400 mb-1 px-1">
                          {m.name} • {m.time}
                        </div>
                        <div
                          className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl text-sm ${
                            m.flagged
                              ? 'bg-rose-50 text-rose-800 border border-rose-300'
                              : m.sender === 'buyer'
                              ? 'bg-indigo-600 text-white rounded-br-xs'
                              : 'bg-white text-slate-800 border border-slate-200 rounded-bl-xs'
                          }`}
                        >
                          {m.text}
                        </div>
                      </div>
                    )
                  )}
                </div>

                {/* Chat Input */}
                <div className="p-3 bg-white border-t border-slate-200 flex items-center gap-2">
                  <input
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSendChat()}
                    placeholder="Discuss scope, milestones, or delivery..."
                    className="flex-1 px-3.5 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                  <button
                    type="button"
                    onClick={() => handleSendChat()}
                    className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold flex items-center gap-1.5 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send</span>
                  </button>
                </div>
              </div>

              {/* Right Pane: Deal Value, Commission Breakdown & Escrow Action */}
              <div className="lg:col-span-5 p-5 bg-white flex flex-col justify-between space-y-5">
                <div className="space-y-4">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                      Smart Escrow Contract
                    </span>
                    <h4 className="text-lg font-extrabold text-slate-900 mt-0.5">
                      Deal & Commission Breakdown
                    </h4>
                  </div>

                  <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 space-y-2.5 text-sm">
                    <div className="flex justify-between">
                      <span className="text-slate-600">Agreed Deal Value:</span>
                      <span className="font-bold text-slate-900">
                        {formatINR(dealRoom.proposal.quote)}
                      </span>
                    </div>
                    <div className="flex justify-between text-emerald-700">
                      <span>JobzonWallah Commission ({platformCommissionPct}%):</span>
                      <span className="font-bold">
                        {formatINR(
                          Math.round((dealRoom.proposal.quote * platformCommissionPct) / 100)
                        )}
                      </span>
                    </div>
                    <div className="flex justify-between text-slate-500 text-xs">
                      <span>Sec 194-O TDS (1% Compliance):</span>
                      <span>-{formatINR(Math.round(dealRoom.proposal.quote * 0.01))}</span>
                    </div>
                    <div className="border-t border-slate-200 pt-2.5 flex justify-between font-extrabold text-base">
                      <span className="text-slate-800">Net Vendor Payout:</span>
                      <span className="text-indigo-600">
                        {formatINR(
                          dealRoom.proposal.quote -
                            Math.round((dealRoom.proposal.quote * platformCommissionPct) / 100) -
                            Math.round(dealRoom.proposal.quote * 0.01)
                        )}
                      </span>
                    </div>
                  </div>

                  {/* Escrow Status Stepper */}
                  <div className="space-y-2 text-xs">
                    <div className="flex items-center gap-2 text-emerald-700 font-semibold">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>1. Quote Agreed ({dealRoom.proposal.deliveryDays} Days Delivery)</span>
                    </div>
                    <div
                      className={`flex items-center gap-2 font-semibold ${
                        dealRoom.escrowStatus !== 'negotiating'
                          ? 'text-emerald-700'
                          : 'text-slate-400'
                      }`}
                    >
                      {dealRoom.escrowStatus !== 'negotiating' ? (
                        <CheckCircle2 className="w-4 h-4" />
                      ) : (
                        <div className="w-4 h-4 rounded-full border-2 border-slate-300" />
                      )}
                      <span>2. Buyer Funds JobzonWallah Escrow Vault</span>
                    </div>
                    <div
                      className={`flex items-center gap-2 font-semibold ${
                        dealRoom.escrowStatus === 'released'
                          ? 'text-emerald-700'
                          : 'text-slate-400'
                      }`}
                    >
                      {dealRoom.escrowStatus === 'released' ? (
                        <CheckCircle2 className="w-4 h-4" />
                      ) : (
                        <div className="w-4 h-4 rounded-full border-2 border-slate-300" />
                      )}
                      <span>3. Milestone Approved → Commission Split & Payout</span>
                    </div>
                  </div>
                </div>

                {/* Escrow Action Buttons */}
                <div className="pt-2 space-y-2">
                  {dealRoom.escrowStatus === 'negotiating' && (
                    <button
                      onClick={handleFundEscrow}
                      className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md transition cursor-pointer"
                    >
                      <Lock className="w-4 h-4" />
                      <span>Lock Deal & Fund Escrow ({formatINR(dealRoom.proposal.quote)})</span>
                    </button>
                  )}

                  {dealRoom.escrowStatus === 'funded' && (
                    <button
                      onClick={handleReleaseEscrowFromDealRoom}
                      className="w-full py-3 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md transition cursor-pointer"
                    >
                      <Unlock className="w-4 h-4" />
                      <span>Approve Milestone & Release Payout</span>
                    </button>
                  )}

                  {dealRoom.escrowStatus === 'released' && (
                    <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold text-center">
                      Deal Completed! View Commission Entry in Admin Ledger.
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