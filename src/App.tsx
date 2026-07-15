import React, { useState, useEffect } from 'react';
import { HeroSection } from './components/features/hero/HeroSection';
import { FeatureHighlights } from './components/features/features/FeatureHighlights';
import { LiveDemoWidget } from './components/features/demo/LiveDemoWidget';
import { TestimonialsSection } from './components/features/testimonials/TestimonialsSection';
import { WaitlistSection } from './components/features/waitlist/WaitlistSection';
import { AdminDashboard } from './components/features/waitlist/AdminDashboard';
import { WaitlistSignup, ShopType } from './types';
import { Button } from './components/common/Button';
import { 
  Scissors, 
  Menu, 
  X, 
  Smartphone, 
  ShieldCheck, 
  Lock, 
  HelpCircle,
  Sparkles
} from 'lucide-react';

const INITIAL_MOCK_REGISTRATIONS: WaitlistSignup[] = [
  {
    id: 'waitlist-1',
    name: 'Gilles Laurent',
    email: 'gilles@laurentbespoke.fr',
    phone: '+33 6 1234 5678',
    shopName: 'Laurent Bespoke Paris',
    shopType: ShopType.BRIDAL,
    employeesCount: '4-10 Staff',
    createdAt: '2026-07-01T10:30:00.000Z'
  },
  {
    id: 'waitlist-2',
    name: 'Hassan Al-Fayed',
    email: 'hassan@cairoroyalsuits.com',
    phone: '+20 12 3456 7890',
    shopName: 'Cairo Royal Suits',
    shopType: ShopType.MULTI_SHOP,
    employeesCount: '11+ Staff',
    createdAt: '2026-07-04T15:20:00.000Z'
  },
  {
    id: 'waitlist-3',
    name: 'Siddharth Sen',
    email: 'siddharth@senoutfitters.in',
    phone: '+91 98222 11100',
    shopName: 'Sen & Sons Outfitters',
    shopType: ShopType.BESPOKE,
    employeesCount: '4-10 Staff',
    createdAt: '2026-07-09T08:45:00.000Z'
  },
  {
    id: 'waitlist-4',
    name: 'Amara Osei',
    email: 'amara@accrafashion.gh',
    phone: '+233 24 123 4567',
    shopName: 'Accra Fashion Label',
    shopType: ShopType.CASUAL,
    employeesCount: '1-3 Staff',
    createdAt: '2026-07-12T11:15:00.000Z'
  }
];

export default function App() {
  const [signups, setSignups] = useState<WaitlistSignup[]>([]);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Load signups from LocalStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem('darzi_pro_waitlist_signups');
    if (stored) {
      try {
        setSignups(JSON.parse(stored));
      } catch (e) {
        setSignups(INITIAL_MOCK_REGISTRATIONS);
      }
    } else {
      setSignups(INITIAL_MOCK_REGISTRATIONS);
      localStorage.setItem('darzi_pro_waitlist_signups', JSON.stringify(INITIAL_MOCK_REGISTRATIONS));
    }
  }, []);

  const saveSignupsToStorage = (updatedList: WaitlistSignup[]) => {
    setSignups(updatedList);
    localStorage.setItem('darzi_pro_waitlist_signups', JSON.stringify(updatedList));
  };

  // Waitlist actions
  const handleNewSignup = (newSignup: WaitlistSignup) => {
    const updated = [newSignup, ...signups];
    saveSignupsToStorage(updated);
  };

  const handleDeleteSignup = (id: string) => {
    const updated = signups.filter(s => s.id !== id);
    saveSignupsToStorage(updated);
  };

  const handleClearAll = () => {
    saveSignupsToStorage([]);
  };

  const handleAddMockData = () => {
    const currentCount = signups.length;
    const testers: WaitlistSignup[] = [
      {
        id: `waitlist-mock-${Date.now()}-1`,
        name: 'Elena Rostova',
        email: `elena${currentCount + 1}@rostovafittings.com`,
        phone: '+7 901 234-56-78',
        shopName: 'Rostova Bridal Salon',
        shopType: ShopType.BRIDAL,
        employeesCount: '4-10 Staff',
        createdAt: new Date(Date.now() - 3600000 * 4).toISOString()
      },
      {
        id: `waitlist-mock-${Date.now()}-2`,
        name: 'Marcus Sterling',
        email: `marcus${currentCount + 2}@sterlingthreads.co.uk`,
        phone: '+44 7911 888777',
        shopName: 'Sterling Threads London',
        shopType: ShopType.MULTI_SHOP,
        employeesCount: '11+ Staff',
        createdAt: new Date(Date.now() - 3600000 * 2).toISOString()
      },
      {
        id: `waitlist-mock-${Date.now()}-3`,
        name: 'Karamat Ali',
        email: `karamat${currentCount + 3}@karamatkurtas.com`,
        phone: '+92 300 1234567',
        shopName: 'Karamat Tailors & Co.',
        shopType: ShopType.BESPOKE,
        employeesCount: '1-3 Staff',
        createdAt: new Date(Date.now() - 60000).toISOString()
      }
    ];

    saveSignupsToStorage([...testers, ...signups]);
  };

  // Section scroll handler
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col relative font-sans selection:bg-primary-100 selection:text-primary-900">
      
      {/* HEADER / NAVIGATION BAR */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          
          {/* Logo */}
          <div 
            onClick={() => scrollToSection('hero')}
            className="flex items-center gap-2.5 cursor-pointer select-none group"
          >
            <div className="bg-slate-900 text-primary-500 p-2 rounded-xl group-hover:scale-105 group-hover:bg-primary-600 group-hover:text-white transition-all duration-300">
              <Scissors className="w-5 h-5 transform group-hover:rotate-12 transition-transform duration-300" />
            </div>
            <div className="text-left">
              <span className="text-lg md:text-xl font-black text-slate-950 tracking-tight block">Darzi Pro</span>
              <span className="text-[10px] text-slate-500 font-extrabold uppercase tracking-widest block -mt-1 font-mono">Bespoke SaaS</span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-bold text-slate-600">
            <button 
              id="nav-link-features"
              onClick={() => scrollToSection('features-section')} 
              className="hover:text-slate-950 transition-colors cursor-pointer"
            >
              System Features
            </button>
            <button 
              id="nav-link-demo"
              onClick={() => scrollToSection('demo-section')} 
              className="hover:text-slate-950 transition-colors cursor-pointer"
            >
              Try Live Demo
            </button>
            <button 
              id="nav-link-testimonials"
              onClick={() => scrollToSection('testimonials-section')} 
              className="hover:text-slate-950 transition-colors cursor-pointer"
            >
              Boutique Reviews
            </button>
            <button 
              id="nav-link-waitlist"
              onClick={() => scrollToSection('waitlist-section')} 
              className="hover:text-slate-950 transition-colors cursor-pointer"
            >
              Get Early Access
            </button>
          </nav>

          {/* CTA & Admin Trigger */}
          <div className="hidden md:flex items-center gap-3">
            <Button
              id="nav-cta-admin"
              variant="outline"
              size="sm"
              onClick={() => setIsAdminOpen(true)}
              className="border-slate-200 text-slate-700 bg-white hover:bg-slate-50 font-bold"
            >
              Admin View
            </Button>
            <Button
              id="nav-cta-waitlist"
              variant="primary"
              size="sm"
              onClick={() => scrollToSection('waitlist-section')}
              className="font-bold shadow-sm"
            >
              Join Waitlist
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            id="mobile-menu-toggle"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-xl text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors cursor-pointer"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

        </div>

        {/* Mobile Dropdown Navigation Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-slate-100 px-6 py-6 space-y-4 animate-in slide-in-from-top-4 duration-200">
            <div className="flex flex-col space-y-3.5 text-left font-bold text-slate-700">
              <button 
                id="mobile-nav-features"
                onClick={() => scrollToSection('features-section')} 
                className="hover:text-slate-950 transition-colors cursor-pointer text-sm"
              >
                System Features
              </button>
              <button 
                id="mobile-nav-demo"
                onClick={() => scrollToSection('demo-section')} 
                className="hover:text-slate-950 transition-colors cursor-pointer text-sm"
              >
                Try Live Demo
              </button>
              <button 
                id="mobile-nav-testimonials"
                onClick={() => scrollToSection('testimonials-section')} 
                className="hover:text-slate-950 transition-colors cursor-pointer text-sm"
              >
                Boutique Reviews
              </button>
              <button 
                id="mobile-nav-waitlist"
                onClick={() => scrollToSection('waitlist-section')} 
                className="hover:text-slate-950 transition-colors cursor-pointer text-sm"
              >
                Get Early Access
              </button>
            </div>
            
            <div className="pt-4 border-t border-slate-100 grid grid-cols-2 gap-3">
              <Button
                id="mobile-nav-admin"
                variant="outline"
                size="sm"
                onClick={() => { setIsAdminOpen(true); setIsMobileMenuOpen(false); }}
                className="w-full text-center"
              >
                Admin View
              </Button>
              <Button
                id="mobile-nav-cta"
                variant="primary"
                size="sm"
                onClick={() => scrollToSection('waitlist-section')}
                className="w-full text-center"
              >
                Join Waitlist
              </Button>
            </div>
          </div>
        )}
      </header>

      {/* CORE LANDING CONTENT SECTIONS */}
      <main className="flex-1">
        {/* Section 1: Hero Section */}
        <HeroSection 
          onCtaClick={() => scrollToSection('waitlist-section')} 
          onDemoClick={() => scrollToSection('demo-section')} 
        />

        {/* Section 2: Core Feature Highlights */}
        <FeatureHighlights />

        {/* Section 3: Try Live Interactive Demo Playground */}
        <LiveDemoWidget />

        {/* Section 4: Customer Testimonial Matrix */}
        <TestimonialsSection />

        {/* Section 5: Waitlist Signup Form */}
        <WaitlistSection 
          onSignupSuccess={handleNewSignup}
          onToggleAdmin={() => setIsAdminOpen(true)}
          signupsCount={signups.length}
        />
      </main>

      {/* COMPACT CLEAN FOOTER */}
      <footer className="bg-slate-950 text-slate-400 border-t border-slate-900 py-16">
        <div className="max-w-7xl mx-auto px-6 space-y-12">
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-left">
            {/* Column 1: Brand details */}
            <div className="space-y-4 md:col-span-1">
              <div className="flex items-center gap-2">
                <Scissors className="w-5 h-5 text-primary-500" />
                <span className="text-lg font-extrabold text-white">Darzi Pro</span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed max-w-xs font-medium">
                The ultimate cloud-synced digital workbook and multi-shop management system designed explicitly for boutique designers, bridal salons, and bespoke tailoring houses.
              </p>
            </div>

            {/* Column 2: Navigation anchors */}
            <div className="space-y-3">
              <span className="text-xs font-extrabold text-slate-200 uppercase tracking-wider block">Product Core</span>
              <ul className="space-y-2 text-xs font-medium">
                <li>
                  <button onClick={() => scrollToSection('features-section')} className="hover:text-primary-400 transition-colors cursor-pointer">
                    Registry & Sizing
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToSection('demo-section')} className="hover:text-primary-400 transition-colors cursor-pointer">
                    Live Status Tracker
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToSection('demo-section')} className="hover:text-primary-400 transition-colors cursor-pointer">
                    Smart Invoicing Tool
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 3: App Links */}
            <div className="space-y-3">
              <span className="text-xs font-extrabold text-slate-200 uppercase tracking-wider block">Target Verticals</span>
              <ul className="space-y-2 text-xs font-medium">
                <li>Bespoke Tailoring Houses</li>
                <li>Bridal & Groomsmen Salons</li>
                <li>Corporate Uniform Manufacturers</li>
                <li>Multi-Shop Franchise Brands</li>
              </ul>
            </div>

            {/* Column 4: Platform info */}
            <div className="space-y-3">
              <span className="text-xs font-extrabold text-slate-200 uppercase tracking-wider block">Flutter Native</span>
              <p className="text-xs text-slate-400 leading-relaxed font-medium">
                Built with Flutter SDK to ensure blazing-fast performance, offline storage, and instantaneous real-time sync across iPad tablets, Android devices, and desktop web managers.
              </p>
              <div className="flex items-center gap-2 pt-1 text-[10px] text-slate-500 font-bold">
                <Smartphone className="w-3.5 h-3.5 text-primary-500" />
                <span>v1.2.0 Release Candidate</span>
              </div>
            </div>
          </div>

          {/* Legal / Copyright bar */}
          <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-semibold text-slate-600">
            <div className="flex flex-wrap gap-4 items-center justify-center sm:justify-start">
              <span>© {new Date().getFullYear()} Darzi Pro App. All rights reserved.</span>
              <span className="text-slate-800">|</span>
              <span className="flex items-center gap-1"><ShieldCheck className="w-4 h-4 text-emerald-600" /> AES-256 Cloud Security Certified</span>
            </div>
            
            <div className="flex gap-6 items-center">
              <button 
                id="btn-footer-admin"
                onClick={() => setIsAdminOpen(true)}
                className="text-primary-500 hover:text-primary-400 transition-colors flex items-center gap-1.5 cursor-pointer font-bold"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>Open Admin Portal</span>
              </button>
              <span className="text-slate-800">|</span>
              <a href="https://app.gfixdigital.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary-500 transition-colors">
                app.gfixdigital.com
              </a>
            </div>
          </div>

        </div>
      </footer>

      {/* HIDDEN MODAL ADMIN SYSTEM PANEL */}
      <AdminDashboard
        id="waitlist-admin-dashboard"
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        signups={signups}
        onAddMockData={handleAddMockData}
        onDeleteSignup={handleDeleteSignup}
        onClearAll={handleClearAll}
      />

    </div>
  );
}
