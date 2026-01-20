
import React from 'react';

const Hero: React.FC = () => {
  return (
    <div className="relative overflow-hidden bg-blue-900 text-white pt-16 pb-32">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-yellow-500 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-400 rounded-full translate-x-1/2 translate-y-1/2 blur-3xl"></div>
      </div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-yellow-500 font-bold tracking-widest text-lg mb-2 uppercase">Your Journey, Our Wheels</h2>
        <h1 className="text-4xl md:text-6xl font-bold mb-6 brand-font">MORYA SELF DRIVE CAR</h1>
        <p className="text-xl md:text-2xl text-blue-100 mb-10 max-w-3xl mx-auto">
          AVAILABLE FOR RENT ALL CARS. PREMIUM FLEET STARTING AT JUST <span className="text-yellow-500 font-bold underline">₹1500/-</span>
        </p>
        <div className="flex justify-center">
          <a href="#fleet" className="bg-yellow-500 text-blue-900 px-10 py-4 rounded-full font-bold text-lg hover:bg-yellow-400 transition-all shadow-lg transform hover:-translate-y-1">
            Browse Our Fleet
          </a>
        </div>
      </div>

      {/* Decorative Wave */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0]">
        <svg className="relative block w-full h-12" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className="fill-slate-50"></path>
        </svg>
      </div>
    </div>
  );
};

export default Hero;