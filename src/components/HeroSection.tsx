import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const HeroSection = () => {
  return (
    <section className="relative pt-24 pb-40 md:pt-32 md:pb-48 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-slate-900">
        <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/2832382/pexels-photo-2832382.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1')] bg-cover bg-center opacity-30"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/70 to-red-900/50"></div>
      </div>

      {/* Animated Dragons (as divs with scale effects) */}
      <div className="absolute top-1/4 left-10 w-8 h-8 rounded-full bg-amber-500 opacity-60 animate-pulse"></div>
      <div className="absolute top-1/3 right-16 w-12 h-12 rounded-full bg-red-500 opacity-40 animate-pulse delay-1000"></div>
      <div className="absolute bottom-1/4 left-1/4 w-10 h-10 rounded-full bg-amber-400 opacity-50 animate-pulse delay-500"></div>
      <div className="absolute bottom-1/3 right-1/3 w-6 h-6 rounded-full bg-red-400 opacity-30 animate-pulse delay-1500"></div>

      {/* Content */}
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            Welcome to the Realm of
            <span className="text-red-500 block">The Father of Dragons</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto">
            Transforming physics education with the Daily Physics Encyclopedia
            and a structured 280-day learning program.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/encyclopedia"
              className="px-8 py-4 bg-red-600 text-white font-bold rounded-md hover:bg-red-700 transition-colors group"
            >
              Explore Encyclopedia
              <ArrowRight className="ml-2 inline-block h-5 w-5 transform group-hover:translate-x-1 transition-transform" />
            </Link>
            <a
              href="https://eatschools.com/eat"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-amber-500 text-white font-bold rounded-md hover:bg-amber-600 transition-colors"
            >
              Access LMS Portal
            </a>
          </div>
        </div>

        {/* Dragon Scales Pattern (simulated with circles) */}
        <div className="absolute -bottom-16 left-0 right-0 h-32 overflow-hidden">
          <div className="flex justify-center">
            {[...Array(20)].map((_, i) => (
              <div
                key={i}
                className="w-32 h-32 rounded-full bg-red-800 opacity-30 -mb-16 mx-[-8px]"
              ></div>
            ))}
          </div>
          <div className="flex justify-center mt-[-8px]">
            {[...Array(19)].map((_, i) => (
              <div
                key={i}
                className="w-32 h-32 rounded-full bg-red-900 opacity-30 -mb-16 mx-[-8px] ml-2"
              ></div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;