import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';
import { FluidTrail } from './components/originkit/fluid-trail';

// Pages
import { Home } from './pages/Home';
import { Services } from './pages/Services';
import { AIAutomation } from './pages/AIAutomation';
import { AIAgents } from './pages/AIAgents';
import { CustomAI } from './pages/CustomAI';
import { AISaaS } from './pages/AISaaS';
import { Solutions } from './pages/Solutions';
import { About } from './pages/About';
import { Insights } from './pages/Insights';
import { Contact } from './pages/Contact';

export default function App() {
  return (
    <BrowserRouter>
      {/* Scroll to top automatically on route changes */}
      <ScrollToTop />

      <div className="w-full min-h-screen bg-[#080a0f] text-[#f1f5f9] selection:bg-cyan-500/20 selection:text-cyan-200 relative overflow-x-hidden flex flex-col justify-between m-0 p-0 border-0">
        {/* Originkit Fluid Trail — Subtle Electric-Blue Ambient Cursor Effect */}
        <FluidTrail
          color="#2563eb"
          highlightColor="#38bdf8"
          deepColor="#1d4ed8"
          opacity={0.32}
          damping={0.92}
          radius={26}
        />

        {/* Global Multi-Page Navigation */}
        <Navbar />

        {/* Dynamic Route Content */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/ai-automation" element={<AIAutomation />} />
            <Route path="/ai-agents" element={<AIAgents />} />
            <Route path="/custom-ai" element={<CustomAI />} />
            <Route path="/ai-saas" element={<AISaaS />} />
            <Route path="/solutions" element={<Solutions />} />
            <Route path="/about" element={<About />} />
            <Route path="/insights" element={<Insights />} />
            <Route path="/contact" element={<Contact />} />
            {/* Fallback Catch-All */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        {/* Global Multi-Page Footer */}
        <Footer />
      </div>
    </BrowserRouter>
  );
}
