import React from 'react';
import { motion } from 'framer-motion';
import { pricingData } from '../data/pricingData';
import { Check, Sparkles, ArrowRight } from 'lucide-react';

export const Pricing = () => {
  return (
    <section id="pricing" className="py-24 bg-slate-950 relative overflow-hidden">
      
      {/* Glow Backdrop */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-purple-900/15 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-950/80 border border-purple-800/40 text-purple-300 text-xs font-semibold uppercase tracking-wider mb-4">
            <span className="text-purple-400 font-bold">&gt;</span> Transparent Investment
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-6">
            Predictable Pricing Plans <br className="hidden sm:inline" />
            <span className="text-gradient">Designed For Every Scale</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-400">
            Choose the plan that fits your growth ambitions. No hidden fees, clear milestones.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {pricingData.map((plan, index) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className={`relative rounded-3xl p-8 sm:p-10 flex flex-col justify-between transition-all duration-300 ${
                plan.popular
                  ? 'bg-gradient-to-b from-purple-900/40 via-slate-900 to-slate-950 border-2 border-purple-500 shadow-2xl shadow-purple-900/50 lg:-translate-y-4'
                  : 'bg-slate-900/50 border border-purple-900/30 hover:border-purple-500/30 shadow-xl'
              }`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white text-xs font-bold uppercase tracking-wider shadow-lg shadow-purple-600/40">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{plan.badge}</span>
                </div>
              )}

              <div>
                {/* Plan Header */}
                <div className="mb-6">
                  <span className="text-xs font-bold uppercase tracking-widest text-purple-400">
                    {plan.badge}
                  </span>
                  <h3 className="text-2xl font-bold text-white mt-1 mb-2">
                    {plan.name}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed min-h-[36px]">
                    {plan.description}
                  </p>
                </div>

                {/* Price Display */}
                <div className="mb-8 pb-8 border-b border-purple-950">
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl sm:text-5xl font-black text-white tracking-tight">
                      {plan.price}
                    </span>
                    <span className="text-xs text-purple-300 font-medium">
                      / {plan.billing}
                    </span>
                  </div>
                </div>

                {/* Feature List */}
                <div className="space-y-4 mb-10">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    What's included:
                  </p>
                  <ul className="space-y-3">
                    {plan.features.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-3 text-sm text-slate-300">
                        <div className="w-5 h-5 rounded-full bg-purple-950 border border-purple-700/50 flex items-center justify-center text-purple-400 flex-shrink-0 mt-0.5">
                          <Check className="w-3.5 h-3.5" />
                        </div>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Call to Action Button */}
              <div>
                <a
                  href="#contact"
                  className={`w-full inline-flex items-center justify-center gap-2 py-4 px-6 rounded-full font-bold text-sm transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 ${
                    plan.popular
                      ? 'bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-500 text-white shadow-xl shadow-purple-600/35 hover:shadow-purple-600/50 hover:scale-[1.02]'
                      : 'bg-slate-800 hover:bg-slate-700 border border-purple-800/40 text-slate-200 hover:text-white'
                  }`}
                >
                  <span>{plan.ctaText}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
