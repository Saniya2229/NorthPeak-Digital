import React from 'react';
import { motion } from 'framer-motion';
import { testimonialsData } from '../data/testimonialsData';
import { Star, Quote } from 'lucide-react';

export const Testimonials = () => {
  return (
    <section id="testimonials" className="py-24 bg-slate-950 relative overflow-hidden">
      
      {/* Background Orbs */}
      <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-purple-600/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-950/80 border border-purple-800/40 text-purple-300 text-xs font-semibold uppercase tracking-wider mb-4">
            <span className="text-purple-400 font-bold">&gt;</span> Customer Feedback
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-6">
            Loved By Growing Brands <br className="hidden sm:inline" />
            <span className="text-gradient">&amp; Industry Innovators</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-400">
            See what founders and marketing heads have to say about partnering with NorthPeak Digital.
          </p>
        </div>

        {/* Testimonials 3-Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonialsData.map((item, index) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="relative rounded-3xl p-8 bg-slate-900/60 border border-purple-900/30 hover:border-purple-500/40 transition-all duration-300 hover:-translate-y-1.5 shadow-xl flex flex-col justify-between"
            >
              <div>
                {/* Top Quote Icon & Rating */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(item.rating)].map((_, rIdx) => (
                      <Star key={rIdx} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <Quote className="w-8 h-8 text-purple-500/20" />
                </div>

                {/* Review Text */}
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed italic mb-8">
                  "{item.review}"
                </p>
              </div>

              {/* Client Info */}
              <div className="pt-6 border-t border-purple-950 flex items-center gap-4">
                <img
                  src={item.avatar}
                  alt={`${item.name} profile picture`}
                  className="w-12 h-12 rounded-full object-cover border-2 border-purple-500/40"
                  loading="lazy"
                  width="48"
                  height="48"
                />
                <div>
                  <h3 className="font-bold text-white text-sm sm:text-base">
                    {item.name}
                  </h3>
                  <p className="text-xs text-purple-300">
                    {item.role} · <span className="text-slate-400">{item.company}</span>
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

      </div>
    </section>
  );
};
