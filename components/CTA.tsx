import React from 'react';
import { ArrowRight } from 'lucide-react';

export const CTA: React.FC = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-brand-600/10 z-0"></div>
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-brand-500/20 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
          Ready to build the future?
        </h2>
        <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
          Join thousands of developers building the next generation of AI-powered applications today.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button className="w-full sm:w-auto px-8 py-4 rounded-full bg-white text-slate-900 font-bold text-lg hover:bg-slate-100 transition-colors flex items-center justify-center gap-2">
            Get Started Now <ArrowRight className="h-5 w-5" />
          </button>
          <button className="w-full sm:w-auto px-8 py-4 rounded-full bg-slate-800 text-white border border-slate-700 font-semibold text-lg hover:bg-slate-700 transition-colors">
            Contact Sales
          </button>
        </div>
      </div>
    </section>
  );
};