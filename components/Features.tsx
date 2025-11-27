import React from 'react';
import { Cpu, Shield, Zap, Globe, BarChart, Layers } from 'lucide-react';

const features = [
  {
    icon: <Cpu className="h-6 w-6" />,
    title: 'Advanced Neural Networks',
    description: 'Leverage our proprietary Gemini-based models for unmatched speed and accuracy in natural language processing.',
  },
  {
    icon: <Shield className="h-6 w-6" />,
    title: 'Enterprise-Grade Security',
    description: 'Your data is encrypted at rest and in transit. SOC2 Type II compliant infrastructure ensures peace of mind.',
  },
  {
    icon: <Zap className="h-6 w-6" />,
    title: 'Real-time Processing',
    description: 'Experience sub-millisecond latency with our globally distributed edge network optimized for AI inference.',
  },
  {
    icon: <Globe className="h-6 w-6" />,
    title: 'Global Scale',
    description: 'Deploy instantly to 35+ regions worldwide. Automatic failover and redundancy are built-in by default.',
  },
  {
    icon: <BarChart className="h-6 w-6" />,
    title: 'Deep Analytics',
    description: 'Gain actionable insights into your AI usage, token consumption, and user interactions with our dashboard.',
  },
  {
    icon: <Layers className="h-6 w-6" />,
    title: 'Seamless Integration',
    description: 'Connect with your favorite tools via our robust API, webhooks, and pre-built SDKs for React, Python, and Node.',
  },
];

export const Features: React.FC = () => {
  return (
    <section id="features" className="py-24 bg-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-brand-400 font-semibold tracking-wide uppercase text-sm mb-2">Features</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Everything you need to build intelligent apps
          </h3>
          <p className="text-slate-400 text-lg">
            Our platform provides the foundational blocks to create, deploy, and scale next-generation AI solutions effortlessly.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group p-8 rounded-2xl bg-slate-800/50 border border-slate-700/50 hover:border-brand-500/50 hover:bg-slate-800 transition-all duration-300"
            >
              <div className="h-12 w-12 rounded-lg bg-brand-500/10 flex items-center justify-center text-brand-400 group-hover:text-white group-hover:bg-brand-500 transition-colors mb-6">
                {feature.icon}
              </div>
              <h4 className="text-xl font-semibold text-white mb-3">{feature.title}</h4>
              <p className="text-slate-400 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};