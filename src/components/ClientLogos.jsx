import React from 'react';

export const ClientLogos = () => {
  const logos = [
    { name: 'HubSpot', font: 'font-semibold tracking-tight' },
    { name: 'auping', font: 'font-light tracking-widest lowercase' },
    { name: '★ Heineken', font: 'font-bold tracking-wider' },
    { name: 'EXPOMARK', font: 'font-black tracking-widest uppercase' },
    { name: '▲ ASTRA-NET', font: 'font-semibold tracking-widest' },
  ];

  return (
    <section className="py-12 bg-slate-950/80 border-y border-purple-900/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-semibold uppercase tracking-widest text-slate-500 mb-8">
          Trusted By Industry Leaders &amp; Fast-Growing Brands
        </p>
        
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16 opacity-75 grayscale hover:grayscale-0 transition-all duration-500">
          {logos.map((logo, index) => (
            <div
              key={index}
              className={`text-xl sm:text-2xl text-slate-400 hover:text-purple-300 transition-colors ${logo.font}`}
            >
              {logo.name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
