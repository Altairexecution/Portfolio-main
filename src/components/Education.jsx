import React from 'react';
import { education } from '../data/portfolioData';

const Education = () => {
  return (
    <section id="education" className="bg-white pt-24 pb-32 px-6 md:px-12 w-full relative overflow-hidden font-sans bg-[linear-gradient(to_right,#80808006_1px,transparent_1px),linear-gradient(to_bottom,#80808006_1px,transparent_1px)] bg-[size:60px_60px]">
      <div className="absolute top-0 left-0 w-full pointer-events-none z-10 transform -translate-y-[1px] rotate-180">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-12 md:h-20 fill-[#0a0a0a]"><path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,119.62,189.5,99.8,242.79,81.82,282.88,63.6,321.39,56.44Z"></path></svg>
      </div>
      <div className="max-w-6xl mx-auto relative z-20">
        <div data-aos="fade-up" className="mb-16 text-center">
          <div className="inline-block border border-gray-300 rounded-full px-5 py-1.5 text-sm text-gray-600 font-bold mb-6 shadow-sm bg-white">Education</div>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tight mb-4 uppercase">Academic Background</h2>
          <p className="text-gray-500 text-base md:text-lg max-w-xl mx-auto leading-relaxed">The formal foundation behind my software engineering journey.</p>
        </div>
        <div data-aos="fade-up" data-aos-delay="150" className="bg-[#f8f8f8] border border-gray-200 rounded-3xl p-8 md:p-10 hover:bg-white hover:border-[#ff2a2a]/30 hover:shadow-[0_20px_45px_rgba(255,42,42,0.08)] transition-all duration-500">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
            <div><p className="text-[#ff2a2a] text-xs font-black tracking-widest uppercase mb-3">{education.duration}</p><h3 className="text-gray-900 text-2xl md:text-4xl font-black tracking-tight mb-3">{education.degree}</h3><p className="text-gray-600 text-base md:text-lg font-semibold">{education.institution}</p></div>
            <div className="text-left md:text-right"><p className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-1">Graduation</p><p className="text-gray-900 text-3xl font-black">{education.graduation}</p></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
