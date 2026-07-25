import React from 'react';
import { motion } from 'framer-motion';
import { servicesData } from '../data/servicesData';
import { Code2, ShoppingBag, TrendingUp, Zap, Compass, Layout, ArrowUpRight } from 'lucide-react';

const iconMap = {
  Code2,
  ShoppingBag,
  TrendingUp,
  Zap,
  Compass,
  Layout,
};

export const Services = () => {
  return (
    <section id="services" className="py-24 bg-slate-950 relative overflow-hidden">
      
      {/* Background Accent Gradients */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-purple-900/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-900/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-950/80 border border-purple-800/40 text-purple-300 text-xs font-semibold uppercase tracking-wider mb-4">
            <span className="text-purple-400 font-bold">&gt;</span> Our Capabilities
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-6">
            We Offer A Wide Range Of <br className="hidden sm:inline" />
            <span className="text-gradient">Digital Design &amp; Engineering Services</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-400 leading-relaxed">
            From modern React web applications to high-converting Shopify stores, we craft performant digital products engineered to scale.
          </p>
        </div>

        {/* Services 6-Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((service, index) => {
            const IconComponent = iconMap[service.iconName] || Code2;
            
            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative rounded-3xl p-8 bg-slate-900/50 border border-purple-900/30 hover:border-purple-500/50 transition-all duration-300 hover:-translate-y-1.5 shadow-xl hover:shadow-2xl hover:shadow-purple-950/40 flex flex-col justify-between"
              >
                {/* Glow Overlay */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-b from-purple-600/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

                <div>
                  {/* Top Bar with Icon & Badge */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-purple-950/80 border border-purple-800/50 p-3.5 flex items-center justify-center text-purple-400 group-hover:scale-110 group-hover:bg-purple-600 group-hover:text-white transition-all duration-300 shadow-md">
                      <IconComponent className="w-7 h-7" />
                    </div>
                    <span className="text-xs font-semibold text-purple-300 bg-purple-950/60 border border-purple-800/30 px-3 py-1 rounded-full">
                      {service.badge}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-purple-300 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {/* Bullet Features */}
                  <ul className="space-y-2 mb-8">
                    {service.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-center text-xs text-slate-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-purple-400 mr-2.5" />
                        {feat}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bottom CTA Link */}
                <div className="pt-4 border-t border-purple-950">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-purple-400 hover:text-purple-200 transition-colors group/btn focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 rounded"
                    aria-label={`Get started with ${service.title}`}
                  >
                    <span>Get Started</span>
                    <ArrowUpRight className="w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>

      </div>
    </section>
  );
};
