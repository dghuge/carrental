
import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import CarCard from './components/CarCard';
import AIAssistant from './components/AIAssistant';
import BookingModal from './components/BookingModal';
import { CARS, CONTACT_NUMBERS } from './constants';
import { Car } from './types';

const App: React.FC = () => {
  const [selectedCar, setSelectedCar] = useState<Car | null>(null);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Header />
      
      <main className="flex-grow">
        <Hero />
        
        {/* Fleet Section */}
        <section id="fleet" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <span className="text-blue-600 font-bold uppercase tracking-widest text-xs">Our Premium Selection</span>
              <h2 className="text-4xl font-bold text-slate-900 brand-font mt-2">Available For Rent</h2>
            </div>
            <div className="flex gap-4">
              <div className="bg-white px-4 py-2 rounded-lg shadow-sm border border-slate-100 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                <span className="text-sm font-semibold text-slate-600">All Cars Diesel</span>
              </div>
              <div className="bg-white px-4 py-2 rounded-lg shadow-sm border border-slate-100 flex items-center gap-2">
                <span className="text-sm font-semibold text-slate-600">Starts ₹1500/-</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {CARS.map(car => (
              <CarCard 
                key={car.id} 
                car={car} 
                onSelect={(c) => setSelectedCar(c)} 
              />
            ))}
          </div>
        </section>

        {/* AI Section */}
        <section className="bg-slate-100 py-20 px-4">
          <AIAssistant />
        </section>

        {/* Contact/Info Section */}
        <section id="contact" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="bg-blue-900 rounded-3xl p-8 md:p-12 text-white overflow-hidden relative">
              <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-500 opacity-20 -translate-y-1/2 translate-x-1/2 rotate-45"></div>
              <h2 className="text-3xl font-bold mb-6 brand-font">Contact Details</h2>
              <div className="space-y-6 relative">
                <div className="flex items-start gap-4">
                  <div className="bg-blue-800 p-3 rounded-xl">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-yellow-500">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-blue-300 text-sm">Mobile Numbers</p>
                    <p className="text-xl font-bold">{CONTACT_NUMBERS.join(' / ')}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-blue-800 p-3 rounded-xl">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-yellow-500">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-blue-300 text-sm">Service Areas</p>
                    <p className="text-xl font-bold">Maharashtra & Surrounding Regions</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <h2 className="text-3xl font-bold text-slate-900 brand-font">Why Morya?</h2>
              <ul className="space-y-4">
                {[
                  'Hassle-free self-drive experience',
                  'Well-maintained diesel fleet for efficiency',
                  'Transparent pricing with no hidden costs',
                  'Flexible 12hr and 24hr rental durations',
                  '24/7 Roadside assistance support'
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-600">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5 text-blue-600">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
              <button className="bg-yellow-500 text-blue-900 px-8 py-3 rounded-full font-bold hover:bg-yellow-400 transition-all shadow-md">
                Get Your Car Today
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 px-4 border-t border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left">
            <p className="text-white font-bold brand-font text-xl mb-2">MORYA SELF DRIVE CAR</p>
            <p className="text-sm">Providing premium freedom on wheels since 2020.</p>
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">FAQ</a>
          </div>
          <p className="text-sm">© {new Date().getFullYear()} Morya Car Rental. All rights reserved.</p>
        </div>
      </footer>

      {/* Booking Modal Overlay */}
      {selectedCar && (
        <BookingModal 
          car={selectedCar} 
          isOpen={!!selectedCar} 
          onClose={() => setSelectedCar(null)} 
        />
      )}
    </div>
  );
};

export default App;
