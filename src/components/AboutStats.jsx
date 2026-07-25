import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Award, Users, Layers, ShieldCheck } from 'lucide-react';

export const AboutStats = () => {
  return (
    <section id="about" className="py-24 bg-slate-900/40 relative overflow-hidden border-y border-purple-900/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Vision & Story */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-950/80 border border-purple-800/40 text-purple-300 text-xs font-semibold uppercase tracking-wider mb-4">
              <span className="text-purple-400 font-bold">&gt;</span> About NorthPeak
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight mb-6">
              Our Journey, Vision, <br />
              <span className="text-gradient">And High Standards</span>
            </h2>

            <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-8">
              At NorthPeak Digital, we believe digital solutions should be both visually arresting and technically flawless. We combine modern front-end engineering with strategic product design to help forward-thinking companies dominate their space.
            </p>

            {/* Core Values Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
              <div className="p-4 rounded-2xl bg-purple-950/40 border border-purple-800/30">
                <div className="flex items-center gap-3 mb-2">
                  <Award className="w-5 h-5 text-purple-400" />
                  <h3 className="font-bold text-white text-base">High Standards</h3>
                </div>
                <p className="text-xs text-slate-400 leading-normal">
                  Guaranteed sub-second loading speeds and 95+ Lighthouse scores across every device.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-indigo-950/40 border border-indigo-800/30">
                <div className="flex items-center gap-3 mb-2">
                  <Users className="w-5 h-5 text-indigo-400" />
                  <h3 className="font-bold text-white text-base">Focus On People</h3>
                </div>
                <p className="text-xs text-slate-400 leading-normal">
                  User-centered UI/UX design that turns casual site visitors into loyal brand advocates.
                </p>
              </div>
            </div>

            {/* Key Checkmarks */}
            <div className="space-y-3">
              {[
                'Full WCAG AA Accessibility Compliance',
                'Production-ready React & Vite Architecture',
                'SEO-Optimized Semantic Markup'
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-3 text-sm text-slate-200">
                  <CheckCircle2 className="w-5 h-5 text-purple-400 flex-shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Visual Feature Grid (Inspired by screenshot "Clients Adore Our Support Staff") */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative rounded-3xl p-3 bg-gradient-to-tr from-purple-900/40 via-indigo-900/20 to-purple-500/30 border border-purple-500/30 shadow-2xl">
              <div className="rounded-2xl overflow-hidden bg-slate-950 p-6 sm:p-8 space-y-6">
                
                {/* Highlight Badge Card */}
                <div className="flex items-center justify-between p-4 rounded-xl bg-purple-950/60 border border-purple-800/40">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-purple-600/30 flex items-center justify-center text-purple-300">
                      <ShieldCheck className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-white font-bold text-base">Guaranteed Delivery</h4>
                      <p className="text-xs text-purple-300">Fast 2-3 week launch timelines</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-emerald-400 bg-emerald-950 px-3 py-1 rounded-full border border-emerald-800/40">Active</span>
                </div>

                {/* Team Avatar Stack */}
                <div className="p-6 rounded-2xl bg-slate-900 border border-purple-900/40 space-y-4">
                  <h4 className="text-white font-extrabold text-lg">
                    Clients Adore Our Dedicated Support Staff &amp; Engineers
                  </h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    We maintain direct communication channels with our clients, providing real-time updates and ongoing optimization post-launch.
                  </p>
                  
                  <div className="flex items-center justify-between pt-2">
                    <div className="flex -space-x-3">
                      <img className="inline-block h-10 w-10 rounded-full ring-2 ring-purple-600 object-cover" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80" alt="Team member" />
                      <img className="inline-block h-10 w-10 rounded-full ring-2 ring-purple-600 object-cover" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80" alt="Team member" />
                      <img className="inline-block h-10 w-10 rounded-full ring-2 ring-purple-600 object-cover" src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=120&q=80" alt="Team member" />
                    </div>
                    <div className="text-xs text-purple-300 font-semibold">
                      98% Repeat Clients
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};
