import React from 'react';
import { ArrowRight, Sparkles, Terminal } from 'lucide-react';

interface FinalCTAProps {
  onStartConversation: () => void;
}

export const FinalCTASection: React.FC<FinalCTAProps> = ({ onStartConversation }) => {
  return (
    <section className="py-24 relative bg-[#090b10] border-t border-slate-800 overflow-hidden">
      {/* Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-gradient-to-r from-cyan-500/15 via-blue-500/15 to-indigo-500/15 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="p-8 sm:p-14 rounded-3xl bg-gradient-to-b from-[#0d1322] to-[#0a0d16] border border-cyan-500/30 text-center space-y-8 shadow-2xl shadow-cyan-950/40">
          
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-700/60 text-xs font-mono text-cyan-300">
            <Terminal className="w-3.5 h-3.5" />
            ENGINEERED FOR PRODUCTION
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Ready to Put AI to Work?
          </h2>

          <p className="text-base sm:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Tell us what you want to automate, build, or improve. We'll help you turn the idea into a practical AI system.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <button
              id="final-cta-start-btn"
              onClick={onStartConversation}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-500 via-teal-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-extrabold text-base flex items-center justify-center gap-3 shadow-xl shadow-cyan-500/30 hover:scale-[1.02] transition-all duration-200"
            >
              <span>Start a Conversation</span>
              <ArrowRight className="w-5 h-5" />
            </button>

            <a
              href="#services"
              className="w-full sm:w-auto px-7 py-4 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-200 hover:text-white border border-slate-700 font-semibold text-base transition-all"
            >
              Explore Services
            </a>
          </div>

        </div>
      </div>
    </section>
  );
};
