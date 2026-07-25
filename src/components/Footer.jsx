import React from 'react';
import { Mountain, ArrowUpRight, Globe, Mail, ShieldCheck } from 'lucide-react';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-purple-950 pt-16 pb-12 relative overflow-hidden">
      
      {/* Glow Effect */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-purple-900/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-purple-900/20">
          
          {/* Column 1: Brand */}
          <div className="lg:col-span-2 space-y-4">
            <a href="#" className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 rounded-lg w-fit">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-purple-600 to-indigo-600 p-[1px] flex items-center justify-center shadow-lg shadow-purple-600/30">
                <div className="w-full h-full bg-slate-950 rounded-[11px] flex items-center justify-center">
                  <Mountain className="w-4 h-4 text-purple-400" />
                </div>
              </div>
              <span className="font-extrabold text-xl tracking-tight text-white">
                NorthPeak <span className="text-purple-400 font-medium text-xs px-2 py-0.5 rounded-full bg-purple-950 border border-purple-800/50">Digital</span>
              </span>
            </a>
            
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              Crafting scalable React web applications, high-converting Shopify stores, and enterprise digital solutions designed to accelerate brand growth.
            </p>

            {/* Social Icons SVG */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter X"
                className="w-9 h-9 rounded-xl bg-slate-900 border border-purple-900/40 flex items-center justify-center text-slate-400 hover:text-purple-300 hover:bg-purple-950 hover:border-purple-600 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>

              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-9 h-9 rounded-xl bg-slate-900 border border-purple-900/40 flex items-center justify-center text-slate-400 hover:text-purple-300 hover:bg-purple-950 hover:border-purple-600 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
              </a>

              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-xl bg-slate-900 border border-purple-900/40 flex items-center justify-center text-slate-400 hover:text-purple-300 hover:bg-purple-950 hover:border-purple-600 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.25V10.9H6.46M7.86 6.75a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88z"/></svg>
              </a>

              <a
                href="https://dribbble.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Dribbble"
                className="w-9 h-9 rounded-xl bg-slate-900 border border-purple-900/40 flex items-center justify-center text-slate-400 hover:text-purple-300 hover:bg-purple-950 hover:border-purple-600 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 0 10 10A10.011 10.011 0 0 0 12 2zm6.657 5.568a8.318 8.318 0 0 1 1.71 4.545c-.328-.066-2.585-.494-5.187-.221a22.25 22.25 0 0 0 1.258-3.053 8.375 8.375 0 0 1 2.219-1.271zM12 3.659a8.324 8.324 0 0 1 4.887 1.57 9.878 9.878 0 0 0-2.126 1.213 22.146 22.146 0 0 0-3.844-3.064A8.487 8.487 0 0 1 12 3.659zM8.887 4.576a20.485 20.485 0 0 1 3.737 3.018c-3.528 1.054-7.234 1.077-7.63 1.077a8.337 8.337 0 0 1 3.893-4.095zm-5.228 5.736c.433 0 4.545-.024 8.375-1.202a24.28 24.28 0 0 1 1.073 4.237c-4.482 1.347-8.232 1.328-8.625 1.328a8.347 8.347 0 0 1-.823-4.363zm1.666 5.867c.434 0 4.532.023 9.3-1.455a20.8 20.8 0 0 1 2.274 5.378 8.36 8.36 0 0 1-11.574-3.923zm13.12 2.766a22.562 22.562 0 0 0-2.316-5.467c2.479-.247 4.603.176 4.908.243a8.36 8.36 0 0 1-2.592 5.224z"/></svg>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-white mb-4">
              Quick Navigation
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li><a href="#services" className="hover:text-purple-300 transition-colors">Services</a></li>
              <li><a href="#about" className="hover:text-purple-300 transition-colors">About Us</a></li>
              <li><a href="#testimonials" className="hover:text-purple-300 transition-colors">Testimonials</a></li>
              <li><a href="#pricing" className="hover:text-purple-300 transition-colors">Pricing Plans</a></li>
              <li><a href="#contact" className="hover:text-purple-300 transition-colors">Contact Form</a></li>
            </ul>
          </div>

          {/* Column 3: Services */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-white mb-4">
              Core Services
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li><a href="#services" className="hover:text-purple-300 transition-colors">Website Development</a></li>
              <li><a href="#services" className="hover:text-purple-300 transition-colors">Shopify Stores</a></li>
              <li><a href="#services" className="hover:text-purple-300 transition-colors">SEO Optimization</a></li>
              <li><a href="#services" className="hover:text-purple-300 transition-colors">Performance Audit</a></li>
              <li><a href="#services" className="hover:text-purple-300 transition-colors">UI/UX Design</a></li>
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-white mb-4">
              Legal &amp; Office
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li className="text-slate-400">San Francisco, CA &amp; Remote</li>
              <li className="text-purple-300 font-mono">hello@northpeakdigital.com</li>
              <li><a href="#" className="hover:text-purple-300 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-purple-300 transition-colors">Terms of Service</a></li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar with Mandatory Assignment Credit */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          
          <p className="text-slate-500">
            © {currentYear} NorthPeak Digital Inc. All rights reserved.
          </p>

          {/* MANDATORY FOOTER CREDIT REQUIRED BY DIGITAL HEROES TASK */}
          <div className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-purple-950/60 border border-purple-800/40 text-purple-200">
            <span>Built for</span>
            <a
              href="https://digitalheroesco.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-purple-300 hover:text-white underline decoration-purple-500 hover:decoration-purple-300 underline-offset-2 transition-all flex items-center gap-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 rounded px-1"
            >
              Digital Heroes Training Task
              <ArrowUpRight className="w-3 h-3 text-purple-400" />
            </a>
          </div>

        </div>

      </div>
    </footer>
  );
};
