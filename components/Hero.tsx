import React from 'react';
import { ArrowRight, Play } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background Gradient Blurs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full z-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-brand-500/20 rounded-full blur-[100px]" />
        <div className="absolute top-40 right-10 w-96 h-96 bg-indigo-500/20 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800/50 border border-slate-700/50 text-brand-300 text-xs font-medium mb-8 animate-fade-in-up">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-500"></span>
          </span>
          v2.0 is now live: Explore the new Gemini Engine
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-6 leading-tight">
          Supercharge your workflow with <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-indigo-400">Intelligent AI</span>
        </h1>

        <p className="mt-4 text-xl text-slate-400 max-w-2xl mx-auto mb-10">
          Unlock the potential of generative AI. Build, deploy, and scale intelligent applications in minutes, not months.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#"
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-brand-600 hover:bg-brand-500 text-white font-bold text-lg shadow-lg shadow-brand-500/25 transition-all hover:scale-105 flex items-center justify-center gap-2"
          >
            Start Building Free <ArrowRight className="h-5 w-5" />
          </a>
          <a
            href="#"
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-semibold text-lg transition-all hover:scale-105 flex items-center justify-center gap-2"
          >
            <Play className="h-5 w-5 fill-current" /> Watch Demo
          </a>
        </div>

        <div className="mt-20 relative">
            <div className="absolute -inset-1 bg-gradient-to-r from-brand-500 to-indigo-600 rounded-2xl blur opacity-30"></div>
            <div className="relative rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden shadow-2xl">
                <img 
                    src="https://picsum.photos/1200/600?grayscale" 
                    alt="App Dashboard" 
                    className="w-full h-auto object-cover opacity-90 hover:opacity-100 transition-opacity duration-700"
                />
                 {/* Fake UI Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-60"></div>
            </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-slate-800/50">
            <p className="text-sm text-slate-500 font-medium mb-4">TRUSTED BY INNOVATORS AT</p>
            <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-50 grayscale">
               {/* Just using text placeholders for logos for simplicity/speed/no-external-svgs */}
               <span className="text-xl font-bold tracking-tighter">ACME Corp</span>
               <span className="text-xl font-bold tracking-tighter">GlobalTech</span>
               <span className="text-xl font-bold tracking-tighter">Nebula</span>
               <span className="text-xl font-bold tracking-tighter">Vertex</span>
               <span className="text-xl font-bold tracking-tighter">SaaS.io</span>
            </div>
        </div>
      </div>
    </section>
  );
};