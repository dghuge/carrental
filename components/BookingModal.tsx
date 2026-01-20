
import React, { useState, useRef } from 'react';
import { Car, BookingDetails } from '../types';
import { CONTACT_NUMBERS } from '../constants';

interface BookingModalProps {
  car: Car;
  isOpen: boolean;
  onClose: () => void;
}

const BookingModal: React.FC<BookingModalProps> = ({ car, isOpen, onClose }) => {
  const dateInputRef = useRef<HTMLInputElement>(null);
  const [details, setDetails] = useState<Partial<BookingDetails>>({
    carId: car.id,
    duration: '12hr',
    date: new Date().toISOString().split('T')[0]
  });
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!details.customerName || !details.date) return;
    setSubmitted(true);
    const message = `Hello Morya Car Rental, I want to book ${car.name} for ${details.duration} on ${details.date}. My name is ${details.customerName}.`;
    const whatsappUrl = `https://wa.me/91${CONTACT_NUMBERS[0]}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleTriggerPicker = () => {
    const input = dateInputRef.current;
    if (input) {
      try {
        if (typeof (input as any).showPicker === 'function') {
          (input as any).showPicker();
        } else {
          input.focus();
        }
      } catch (err) {
        input.focus();
      }
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-300">
      <div className="bg-white rounded-[2rem] w-full max-w-lg flex flex-col max-h-[95vh] shadow-2xl overflow-hidden border border-white/20">
        
        {/* Header Image Area */}
        <div className="relative h-44 sm:h-56 flex-shrink-0 bg-slate-200">
          <img 
            src={car.image} 
            alt={car.name} 
            className="w-full h-full object-cover" 
          />
          <button 
            onClick={onClose} 
            className="absolute top-4 right-4 bg-black/40 backdrop-blur-md text-white hover:bg-white hover:text-black rounded-full p-2.5 transition-all z-10 shadow-lg"
            aria-label="Close modal"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent">
            <h3 className="text-3xl font-bold text-white brand-font tracking-tight">{car.name}</h3>
            <p className="text-blue-200 text-sm font-semibold uppercase tracking-wider">Diesel Performance • {car.seats} Seats</p>
          </div>
        </div>

        {/* Scrollable Form Body */}
        <div className="p-6 md:p-10 overflow-y-auto bg-white flex-grow">
          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Duration Selection */}
              <div>
                <label className="block text-[10px] font-black text-slate-400 mb-4 uppercase tracking-[0.25em]">1. Choose Your Plan</label>
                <div className="grid grid-cols-2 gap-4">
                  <button 
                    type="button"
                    onClick={() => setDetails(prev => ({ ...prev, duration: '12hr' }))}
                    className={`py-5 rounded-2xl border-2 font-bold transition-all flex flex-col items-center justify-center gap-1.5 ${details.duration === '12hr' ? 'border-blue-900 bg-blue-50 text-blue-900 ring-4 ring-blue-100' : 'border-slate-100 text-slate-400 hover:border-blue-200'}`}
                  >
                    <span className="text-[10px] opacity-60">12 HOURS</span>
                    <span className="text-2xl">₹{car.price12hr}</span>
                  </button>
                  <button 
                    type="button"
                    onClick={() => setDetails(prev => ({ ...prev, duration: '24hr' }))}
                    className={`py-5 rounded-2xl border-2 font-bold transition-all flex flex-col items-center justify-center gap-1.5 ${details.duration === '24hr' ? 'border-blue-900 bg-blue-50 text-blue-900 ring-4 ring-blue-100' : 'border-slate-100 text-slate-400 hover:border-blue-200'}`}
                  >
                    <span className="text-[10px] opacity-60">24 HOURS</span>
                    <span className="text-2xl">₹{car.price24hr}</span>
                  </button>
                </div>
              </div>

              {/* Personal Details */}
              <div className="space-y-1">
                <label className="block text-[10px] font-black text-slate-400 mb-2 uppercase tracking-[0.25em]">2. Your Full Name</label>
                <input 
                  required
                  type="text" 
                  placeholder="e.g. Rahul Sharma"
                  className="w-full p-4.5 bg-slate-50 border-2 border-slate-200 rounded-2xl outline-none transition-all focus:ring-4 focus:ring-blue-100 focus:border-blue-900 text-slate-900 placeholder:text-slate-300 font-bold text-lg"
                  onChange={(e) => setDetails(prev => ({ ...prev, customerName: e.target.value }))}
                />
              </div>

              {/* Date Picker */}
              <div className="space-y-1">
                <label className="block text-[10px] font-black text-slate-400 mb-2 uppercase tracking-[0.25em]">3. Pick-up Date</label>
                <div 
                  className="relative group cursor-pointer"
                  onClick={handleTriggerPicker}
                >
                  <input 
                    ref={dateInputRef}
                    required
                    type="date" 
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full p-4.5 pl-14 bg-slate-50 border-2 border-slate-200 rounded-2xl outline-none transition-all focus:ring-4 focus:ring-blue-100 focus:border-blue-900 text-slate-900 font-bold text-lg cursor-pointer hover:border-slate-300"
                    value={details.date}
                    onChange={(e) => setDetails(prev => ({ ...prev, date: e.target.value }))}
                  />
                  <div className="absolute left-5 top-1/2 -translate-y-1/2 text-blue-900 pointer-events-none group-hover:scale-110 transition-transform">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
                    </svg>
                  </div>
                </div>
                <p className="mt-3 text-[11px] text-slate-400 font-medium flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></span>
                  Click anywhere in the field to select date
                </p>
              </div>

              {/* Sticky Submit Button */}
              <div className="pt-6 sticky bottom-0 bg-white z-10 -mx-1 px-1 pb-2">
                <button type="submit" className="w-full bg-blue-900 text-white py-5 rounded-2xl font-black text-xl hover:bg-yellow-500 hover:text-blue-900 transition-all shadow-2xl shadow-blue-900/30 active:scale-[0.97] flex items-center justify-center gap-4">
                  <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.767 5.768 0 3.181 2.586 5.767 5.767 5.767 3.182 0 5.768-2.586 5.768-5.767 0-3.182-2.586-5.768-5.768-5.768zm0 9.44c-2.035 0-3.671-1.637-3.671-3.672s1.636-3.672 3.671-3.672 3.672 1.637 3.672 3.672-1.637 3.672-3.672 3.672zm10.155-12.34c-3.835-3.777-11.031-3.741-14.89 0-3.859 3.741-3.859 10.749 0 14.49s11.055 3.741 14.89 0c3.834-3.741 3.834-10.749 0-14.49zm-1.59 12.9c-2.966 2.903-8.748 2.875-11.71 0-2.962-2.875-2.962-8.025 0-10.9s8.744-2.875 11.71 0c2.966 2.875 2.966 8.025 0 10.9z"/>
                  </svg>
                  RENT VIA WHATSAPP
                </button>
              </div>
            </form>
          ) : (
            <div className="text-center py-16 space-y-8 animate-in zoom-in duration-500">
              <div className="w-24 h-24 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4 border-4 border-green-100">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3.5} stroke="currentColor" className="w-12 h-12">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
              </div>
              <div className="space-y-4">
                <h4 className="text-4xl font-black text-slate-900 brand-font">Success!</h4>
                <p className="text-slate-500 text-lg">We've opened WhatsApp to finalize your booking for the <strong>{car.name}</strong>. See you on the road!</p>
              </div>
              <button onClick={onClose} className="bg-slate-100 text-slate-600 px-10 py-4 rounded-2xl font-black hover:bg-slate-200 transition-colors uppercase tracking-widest text-sm">
                Return to Fleet
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookingModal;
