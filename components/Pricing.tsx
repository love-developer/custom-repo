import React from 'react';
import { Check } from 'lucide-react';

const plans = [
  {
    name: 'Starter',
    price: '$0',
    description: 'Perfect for hobbyists and side projects.',
    features: ['5,000 tokens / month', '2 Team Members', 'Community Support', 'Basic Analytics'],
    cta: 'Start Free',
    popular: false,
  },
  {
    name: 'Pro',
    price: '$49',
    description: 'For growing teams needing more power.',
    features: ['1M tokens / month', '10 Team Members', 'Priority Email Support', 'Advanced Analytics', 'Fine-tuning access'],
    cta: 'Get Started',
    popular: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    description: 'Unlimited scale and dedicated support.',
    features: ['Unlimited tokens', 'Unlimited Seats', '24/7 Dedicated Support', 'Custom SLAs', 'On-premise deployment'],
    cta: 'Contact Sales',
    popular: false,
  },
];

export const Pricing: React.FC = () => {
  return (
    <section id="pricing" className="py-24 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-brand-400 font-semibold tracking-wide uppercase text-sm mb-2">Pricing</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">Simple, transparent pricing</h3>
          <p className="text-slate-400 text-lg">
            Choose the plan that fits your needs. No hidden fees. Upgrade or downgrade anytime.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative flex flex-col p-8 rounded-2xl border transition-all duration-300 ${
                plan.popular
                  ? 'bg-slate-800 border-brand-500 shadow-2xl shadow-brand-500/10 scale-105 z-10'
                  : 'bg-slate-800/30 border-slate-700 hover:border-slate-600'
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-brand-500 text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wide">
                  Most Popular
                </div>
              )}

              <div className="mb-8">
                <h3 className="text-xl font-semibold text-white mb-2">{plan.name}</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-white">{plan.price}</span>
                  {plan.price !== 'Custom' && <span className="text-slate-400">/mo</span>}
                </div>
                <p className="text-slate-400 text-sm mt-4">{plan.description}</p>
              </div>

              <ul className="space-y-4 mb-8 flex-1">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-slate-300 text-sm">
                    <Check className="h-5 w-5 text-brand-400 shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-3 px-4 rounded-lg font-semibold transition-colors ${
                  plan.popular
                    ? 'bg-brand-600 hover:bg-brand-500 text-white'
                    : 'bg-slate-700 hover:bg-slate-600 text-white'
                }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};