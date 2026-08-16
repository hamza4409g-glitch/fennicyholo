import React, { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  ChevronDown,
  ChevronRight,
  Menu,
  X,
  ArrowRight,
  Sparkles,
  Bot,
  Workflow,
  Cpu,
  Code,
  Layers,
  Building,
  ShoppingBag,
  HeartPulse,
  DollarSign,
  Briefcase,
  Rocket,
  ShieldCheck
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [solutionsDropdownOpen, setSolutionsDropdownOpen] = useState(false);
  const location = useLocation();

  const servicesTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const solutionsTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
    setSolutionsDropdownOpen(false);
  }, [location.pathname]);

  const serviceItems = [
    {
      name: 'AI Consultancy',
      desc: 'Strategic AI advisory & operational readiness roadmap',
      to: '/services',
      icon: Cpu,
    },
    {
      name: 'AI Workflow Automation',
      desc: 'Multi-step n8n pipelines & enterprise process sync',
      to: '/ai-automation',
      icon: Workflow,
    },
    {
      name: 'Custom AI Agents',
      desc: 'Autonomous role-specific agents & swarm systems',
      to: '/ai-agents',
      icon: Bot,
    },
    {
      name: 'Custom AI Development',
      desc: 'Internal AI tools, bespoke apps & private infrastructure',
      to: '/custom-ai',
      icon: Code,
    },
    {
      name: 'AI SaaS Development',
      desc: 'Monetizable AI products, MVPs & multi-tenant platforms',
      to: '/ai-saas',
      icon: Layers,
    },
  ];

  const solutionItems = [
    { name: 'Real Estate', desc: '24/7 lead intake & showing schedulers', to: '/solutions', icon: Building },
    { name: 'E-commerce', desc: 'Catalog enrichment & automated support', to: '/solutions', icon: ShoppingBag },
    { name: 'Healthcare', desc: 'HIPAA-compliant intake & triage workflows', to: '/solutions', icon: HeartPulse },
    { name: 'Finance', desc: 'Invoice reconciliation & document OCR', to: '/solutions', icon: DollarSign },
    { name: 'Professional Services', desc: 'Contract redlining & client onboarding', to: '/solutions', icon: Briefcase },
    { name: 'Startups & Scaleups', desc: 'Rapid AI feature prototyping & MVPs', to: '/solutions', icon: Rocket },
  ];

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#080a0f]/95 backdrop-blur-xl border-b border-slate-800/80 py-3 shadow-2xl shadow-black/50'
          : 'bg-[#080a0f]/60 backdrop-blur-md border-b border-slate-800/40 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <Link
            to="/"
            className="flex items-center gap-3 group focus:outline-none focus:ring-2 focus:ring-cyan-500/50 rounded-lg p-1"
          >
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 p-[1px] shadow-lg shadow-cyan-500/20 group-hover:shadow-cyan-500/40 transition-all duration-300">
              <div className="w-full h-full bg-[#090b10] rounded-[7px] flex items-center justify-center">
                <span className="font-mono font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400 text-base">
                  F
                </span>
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold tracking-tight text-white flex items-center gap-1.5 font-sans">
                FENNICY
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
              </span>
              <span className="text-[10px] tracking-widest uppercase font-mono text-slate-400 -mt-1 font-medium">
                AI Systems &amp; Automation
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 bg-slate-900/70 border border-slate-800/90 px-3.5 py-1.5 rounded-full backdrop-blur-md">
            {/* Home Link */}
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `text-sm font-medium px-3.5 py-1.5 rounded-full transition-all duration-200 ${
                  isActive
                    ? 'text-cyan-400 bg-slate-800/80 shadow-inner'
                    : 'text-slate-300 hover:text-cyan-400 hover:bg-slate-800/50'
                }`
              }
            >
              Home
            </NavLink>

            {/* Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => {
                if (servicesTimeoutRef.current) clearTimeout(servicesTimeoutRef.current);
                setServicesDropdownOpen(true);
              }}
              onMouseLeave={() => {
                servicesTimeoutRef.current = setTimeout(() => setServicesDropdownOpen(false), 150);
              }}
            >
              <NavLink
                to="/services"
                className={({ isActive }) =>
                  `text-sm font-medium px-3.5 py-1.5 rounded-full flex items-center gap-1 transition-all duration-200 ${
                    isActive
                      ? 'text-cyan-400 bg-slate-800/80 shadow-inner'
                      : 'text-slate-300 hover:text-cyan-400 hover:bg-slate-800/50'
                  }`
                }
              >
                <span>Services</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${servicesDropdownOpen ? 'rotate-180 text-cyan-400' : 'text-slate-400'}`} />
              </NavLink>

              {/* Services Dropdown Menu */}
              {servicesDropdownOpen && (
                <div className="absolute top-full left-0 w-80 mt-2 p-2 bg-[#0b0e14] border border-slate-800 rounded-xl shadow-2xl shadow-black/80 backdrop-blur-2xl z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                  <div className="px-3 py-2 border-b border-slate-800/60 mb-1">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 font-semibold">
                      Core Engineering &amp; Advisory
                    </span>
                  </div>
                  <div className="space-y-1">
                    {serviceItems.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.name}
                          to={item.to}
                          onClick={() => setServicesDropdownOpen(false)}
                          className="flex items-start gap-3 p-2.5 rounded-lg hover:bg-slate-850 hover:bg-cyan-500/10 border border-transparent hover:border-cyan-500/20 transition-all group"
                        >
                          <div className="p-1.5 rounded-md bg-slate-900 border border-slate-800 group-hover:border-cyan-500/40 text-cyan-400 mt-0.5">
                            <Icon className="w-4 h-4" />
                          </div>
                          <div>
                            <div className="text-sm font-medium text-slate-200 group-hover:text-cyan-300 flex items-center gap-1">
                              {item.name}
                              <ChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all text-cyan-400" />
                            </div>
                            <div className="text-[11px] text-slate-400 leading-tight mt-0.5">
                              {item.desc}
                            </div>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Solutions Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => {
                if (solutionsTimeoutRef.current) clearTimeout(solutionsTimeoutRef.current);
                setSolutionsDropdownOpen(true);
              }}
              onMouseLeave={() => {
                solutionsTimeoutRef.current = setTimeout(() => setSolutionsDropdownOpen(false), 150);
              }}
            >
              <NavLink
                to="/solutions"
                className={({ isActive }) =>
                  `text-sm font-medium px-3.5 py-1.5 rounded-full flex items-center gap-1 transition-all duration-200 ${
                    isActive
                      ? 'text-cyan-400 bg-slate-800/80 shadow-inner'
                      : 'text-slate-300 hover:text-cyan-400 hover:bg-slate-800/50'
                  }`
                }
              >
                <span>Solutions</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${solutionsDropdownOpen ? 'rotate-180 text-cyan-400' : 'text-slate-400'}`} />
              </NavLink>

              {/* Solutions Dropdown Menu */}
              {solutionsDropdownOpen && (
                <div className="absolute top-full left-0 w-80 mt-2 p-2 bg-[#0b0e14] border border-slate-800 rounded-xl shadow-2xl shadow-black/80 backdrop-blur-2xl z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                  <div className="px-3 py-2 border-b border-slate-800/60 mb-1">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 font-semibold">
                      Industry Applications
                    </span>
                  </div>
                  <div className="space-y-1">
                    {solutionItems.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.name}
                          to={item.to}
                          onClick={() => setSolutionsDropdownOpen(false)}
                          className="flex items-start gap-3 p-2.5 rounded-lg hover:bg-slate-850 hover:bg-cyan-500/10 border border-transparent hover:border-cyan-500/20 transition-all group"
                        >
                          <div className="p-1.5 rounded-md bg-slate-900 border border-slate-800 group-hover:border-cyan-500/40 text-cyan-400 mt-0.5">
                            <Icon className="w-4 h-4" />
                          </div>
                          <div>
                            <div className="text-sm font-medium text-slate-200 group-hover:text-cyan-300 flex items-center gap-1">
                              {item.name}
                              <ChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all text-cyan-400" />
                            </div>
                            <div className="text-[11px] text-slate-400 leading-tight mt-0.5">
                              {item.desc}
                            </div>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Direct Route Links */}
            <NavLink
              to="/ai-agents"
              className={({ isActive }) =>
                `text-sm font-medium px-3 py-1.5 rounded-full transition-all duration-200 ${
                  isActive
                    ? 'text-cyan-400 bg-slate-800/80 shadow-inner'
                    : 'text-slate-300 hover:text-cyan-400 hover:bg-slate-800/50'
                }`
              }
            >
              AI Agents
            </NavLink>

            <NavLink
              to="/custom-ai"
              className={({ isActive }) =>
                `text-sm font-medium px-3 py-1.5 rounded-full transition-all duration-200 ${
                  isActive
                    ? 'text-cyan-400 bg-slate-800/80 shadow-inner'
                    : 'text-slate-300 hover:text-cyan-400 hover:bg-slate-800/50'
                }`
              }
            >
              Custom AI
            </NavLink>

            <NavLink
              to="/ai-saas"
              className={({ isActive }) =>
                `text-sm font-medium px-3 py-1.5 rounded-full transition-all duration-200 ${
                  isActive
                    ? 'text-cyan-400 bg-slate-800/80 shadow-inner'
                    : 'text-slate-300 hover:text-cyan-400 hover:bg-slate-800/50'
                }`
              }
            >
              AI SaaS
            </NavLink>

            <NavLink
              to="/insights"
              className={({ isActive }) =>
                `text-sm font-medium px-3 py-1.5 rounded-full transition-all duration-200 ${
                  isActive
                    ? 'text-cyan-400 bg-slate-800/80 shadow-inner'
                    : 'text-slate-300 hover:text-cyan-400 hover:bg-slate-800/50'
                }`
              }
            >
              Insights
            </NavLink>

            <NavLink
              to="/about"
              className={({ isActive }) =>
                `text-sm font-medium px-3 py-1.5 rounded-full transition-all duration-200 ${
                  isActive
                    ? 'text-cyan-400 bg-slate-800/80 shadow-inner'
                    : 'text-slate-300 hover:text-cyan-400 hover:bg-slate-800/50'
                }`
              }
            >
              About
            </NavLink>
          </nav>

          {/* Right Action Button */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              to="/contact"
              id="nav-cta-btn"
              className="relative group overflow-hidden rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 p-[1px] focus:outline-none focus:ring-2 focus:ring-cyan-500/50 shadow-md shadow-cyan-500/10 hover:shadow-cyan-500/30 transition-all duration-300"
            >
              <span className="relative flex items-center gap-2 px-4 py-2 rounded-[7px] bg-[#090b10] group-hover:bg-transparent text-sm font-semibold text-white transition-all duration-300">
                <span>Let's Build</span>
                <ArrowRight className="w-4 h-4 text-cyan-400 group-hover:text-white group-hover:translate-x-0.5 transition-transform" />
              </span>
            </Link>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="lg:hidden flex items-center gap-2">
            <Link
              to="/contact"
              className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 text-white mr-1"
            >
              Let's Build
            </Link>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
              className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#080a0f]/98 border-b border-slate-800 px-6 py-6 shadow-2xl space-y-4 animate-in slide-in-from-top-2 duration-200 max-h-[85vh] overflow-y-auto">
          <div className="flex flex-col space-y-1">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className={`text-sm font-medium py-2 border-b border-slate-800/40 flex items-center justify-between ${
                location.pathname === '/' ? 'text-cyan-400 font-semibold' : 'text-slate-200 hover:text-cyan-400'
              }`}
            >
              <span>Home</span>
              <ChevronRight className="w-4 h-4 text-slate-500" />
            </Link>

            <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 pt-2 pb-1 font-semibold">
              Services &amp; Architecture
            </div>
            <Link
              to="/services"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-medium text-slate-200 hover:text-cyan-400 py-2 border-b border-slate-800/40 flex items-center justify-between"
            >
              <span>All Services</span>
              <ChevronRight className="w-4 h-4 text-slate-500" />
            </Link>
            <Link
              to="/ai-automation"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-medium text-slate-200 hover:text-cyan-400 py-2 border-b border-slate-800/40 flex items-center justify-between pl-3 text-cyan-300"
            >
              <span>AI Automation</span>
              <ChevronRight className="w-4 h-4 text-slate-500" />
            </Link>
            <Link
              to="/ai-agents"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-medium text-slate-200 hover:text-cyan-400 py-2 border-b border-slate-800/40 flex items-center justify-between pl-3 text-cyan-300"
            >
              <span>AI Agents</span>
              <ChevronRight className="w-4 h-4 text-slate-500" />
            </Link>
            <Link
              to="/custom-ai"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-medium text-slate-200 hover:text-cyan-400 py-2 border-b border-slate-800/40 flex items-center justify-between pl-3 text-cyan-300"
            >
              <span>Custom AI Development</span>
              <ChevronRight className="w-4 h-4 text-slate-500" />
            </Link>
            <Link
              to="/ai-saas"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-medium text-slate-200 hover:text-cyan-400 py-2 border-b border-slate-800/40 flex items-center justify-between pl-3 text-cyan-300"
            >
              <span>AI SaaS</span>
              <ChevronRight className="w-4 h-4 text-slate-500" />
            </Link>

            <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 pt-3 pb-1 font-semibold">
              Platform &amp; Company
            </div>
            <Link
              to="/solutions"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-medium text-slate-200 hover:text-cyan-400 py-2 border-b border-slate-800/40 flex items-center justify-between"
            >
              <span>Solutions &amp; Industries</span>
              <ChevronRight className="w-4 h-4 text-slate-500" />
            </Link>
            <Link
              to="/insights"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-medium text-slate-200 hover:text-cyan-400 py-2 border-b border-slate-800/40 flex items-center justify-between"
            >
              <span>Insights Hub</span>
              <ChevronRight className="w-4 h-4 text-slate-500" />
            </Link>
            <Link
              to="/about"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-medium text-slate-200 hover:text-cyan-400 py-2 border-b border-slate-800/40 flex items-center justify-between"
            >
              <span>About Fennicy</span>
              <ChevronRight className="w-4 h-4 text-slate-500" />
            </Link>
            <Link
              to="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-medium text-slate-200 hover:text-cyan-400 py-2 border-b border-slate-800/40 flex items-center justify-between"
            >
              <span>Contact &amp; Inquiries</span>
              <ChevronRight className="w-4 h-4 text-slate-500" />
            </Link>
          </div>

          <div className="pt-2">
            <Link
              to="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold text-sm shadow-lg shadow-cyan-500/25"
            >
              <span>Let's Build →</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
