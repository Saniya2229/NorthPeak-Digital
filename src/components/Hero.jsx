import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Sparkles, ChevronRight, Zap, Star, ShieldCheck, Play } from 'lucide-react';

export const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 hero-gradient-bg hero-curve-mask overflow-hidden">
      
      {/* Animated Glowing Background Orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-600/20 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-10 right-10 w-96 h-96 bg-indigo-600/15 rounded-full blur-[120px] pointer-events-none" />
      
      {/* Decorative Sparkle Icons */}
      <div className="absolute top-36 left-12 md:left-24 text-purple-400/40 animate-pulse pointer-events-none">
        <Sparkles className="w-8 h-8" />
      </div>
      <div className="absolute top-48 right-12 md:right-28 text-indigo-400/40 animate-bounce pointer-events-none duration-1000">
        <Zap className="w-8 h-8" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Badge Pill (Inspired by screenshot "> Services") */}
        <div className="flex justify-center mb-6">
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-900/40 border border-purple-500/40 backdrop-blur-md shadow-inner"
          >
            <span className="text-purple-400 font-bold text-base">&gt;</span>
            <span className="text-xs sm:text-sm font-semibold tracking-wide text-purple-200 uppercase">
              Premier Web &amp; E-Commerce Agency
            </span>
          </motion.div>
        </div>

        {/* Hero Headline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-center max-w-4xl mx-auto"
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.1] mb-6">
            Scale Your Business <br className="hidden sm:inline" />
            <span className="text-gradient">With Modern Digital Solutions</span>
          </h1>
          
          <p className="text-lg sm:text-xl md:text-2xl text-slate-300 font-normal max-w-2xl mx-auto leading-relaxed mb-10">
            We design websites, build Shopify stores, and help brands grow faster.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <a
              href="#contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-bold text-white bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-500 rounded-full hover:from-purple-500 hover:to-indigo-500 shadow-xl shadow-purple-600/35 hover:shadow-purple-600/50 hover:scale-[1.02] transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
            >
              <span>Book Free Consultation</span>
              <ArrowUpRight className="w-5 h-5" />
            </a>

            <a
              href="#services"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-bold text-slate-200 bg-slate-900/80 hover:bg-slate-800 border border-purple-800/40 rounded-full backdrop-blur-md hover:text-white transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
            >
              <span>View Services</span>
              <ChevronRight className="w-5 h-5 text-purple-400" />
            </a>
          </div>
        </motion.div>

        {/* Central Hero Showcase Frame (Screenshot style purple bordered container with app mock) */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative max-w-5xl mx-auto mt-4"
        >
          {/* Glowing Outline Container */}
          <div className="relative rounded-3xl p-2 md:p-4 bg-gradient-to-b from-purple-500/40 via-purple-900/30 to-indigo-900/20 border border-purple-500/40 shadow-2xl shadow-purple-900/40">
            <div className="relative rounded-2xl overflow-hidden bg-slate-950 border border-purple-800/30 aspect-[16/9] shadow-inner group">
              
              {/* Mock Web Dashboard / Presentation Canvas */}
              <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-950 to-purple-950 p-6 md:p-10 flex flex-col justify-between">
                
                {/* Mock Window Topbar */}
                <div className="flex items-center justify-between pb-4 border-b border-purple-900/30">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                    <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                    <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  </div>
                  <div className="px-4 py-1 rounded-full bg-purple-950/80 border border-purple-800/40 text-xs text-purple-300 font-mono">
                    https://northpeak-digital.com/case-study
                  </div>
                  <div className="hidden sm:flex items-center gap-2 text-xs text-purple-400">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    <span>Lighthouse 99</span>
                  </div>
                </div>

                {/* Main Interactive Showcase Graphic */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-auto py-4">
                  <div className="bg-purple-950/40 border border-purple-800/30 rounded-xl p-4 flex flex-col justify-between backdrop-blur-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-purple-300 font-medium">Conversion Lift</span>
                      <span className="text-xs font-bold text-emerald-400 bg-emerald-950/80 px-2 py-0.5 rounded">+142%</span>
                    </div>
                    <div className="my-4 text-2xl md:text-3xl font-bold text-white">$245.8K</div>
                    <div className="h-1.5 w-full bg-purple-900/50 rounded-full overflow-hidden">
                      <div className="h-full bg-purple-400 rounded-full w-[85%]" />
                    </div>
                  </div>

                  <div className="bg-indigo-950/40 border border-indigo-800/30 rounded-xl p-4 flex flex-col justify-between backdrop-blur-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-indigo-300 font-medium">Page Speed (FCP)</span>
                      <span className="text-xs font-bold text-purple-300 bg-purple-950/80 px-2 py-0.5 rounded">0.4s</span>
                    </div>
                    <div className="my-4 text-2xl md:text-3xl font-bold text-white">99/100</div>
                    <div className="h-1.5 w-full bg-indigo-900/50 rounded-full overflow-hidden">
                      <div className="h-full bg-indigo-400 rounded-full w-[99%]" />
                    </div>
                  </div>

                  <div className="bg-purple-900/30 border border-purple-700/30 rounded-xl p-4 flex flex-col justify-between backdrop-blur-sm hidden md:flex">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-purple-300 font-medium">Active Users</span>
                      <span className="text-xs font-bold text-emerald-400 bg-emerald-950/80 px-2 py-0.5 rounded">Live</span>
                    </div>
                    <div className="my-4 text-2xl md:text-3xl font-bold text-white">12,480</div>
                    <div className="h-1.5 w-full bg-purple-900/50 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-400 rounded-full w-[70%]" />
                    </div>
                  </div>
                </div>

                {/* Bottom Bar */}
                <div className="flex items-center justify-between pt-2 border-t border-purple-900/20 text-xs text-slate-400">
                  <span>Shopify &amp; Next.js Enterprise Architecture</span>
                  <span className="text-purple-300 font-semibold flex items-center gap-1">
                    Explore Case Study <ChevronRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>

              {/* Floating Pill Badges (Inspired by screenshot 5 Star review badge) */}
              <div className="absolute bottom-6 left-6 bg-slate-900/90 border border-purple-500/40 px-4 py-2 rounded-2xl shadow-xl flex items-center gap-3 backdrop-blur-md hidden sm:flex">
                <div className="w-8 h-8 rounded-full bg-purple-600/30 flex items-center justify-center">
                  <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                </div>
                <div>
                  <div className="text-xs font-bold text-white">5 Star Review</div>
                  <div className="text-[10px] text-purple-300">Verified Client Rating</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Required Statistics Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto mt-16 text-center"
        >
          <div className="p-6 rounded-2xl bg-purple-950/30 border border-purple-800/30 backdrop-blur-md">
            <div className="text-4xl sm:text-5xl font-extrabold text-white mb-2">120+</div>
            <div className="text-sm font-medium text-purple-300">Projects Completed</div>
          </div>

          <div className="p-6 rounded-2xl bg-purple-950/30 border border-purple-800/30 backdrop-blur-md">
            <div className="text-4xl sm:text-5xl font-extrabold text-purple-300 mb-2">98%</div>
            <div className="text-sm font-medium text-purple-300">Client Satisfaction</div>
          </div>

          <div className="p-6 rounded-2xl bg-purple-950/30 border border-purple-800/30 backdrop-blur-md">
            <div className="text-4xl sm:text-5xl font-extrabold text-indigo-300 mb-2">15+</div>
            <div className="text-sm font-medium text-purple-300">Digital Experts</div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};
