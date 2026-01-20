
import React from 'react';
import { Car } from '../types';

interface CarCardProps {
  car: Car;
  onSelect: (car: Car) => void;
}

const CarCard: React.FC<CarCardProps> = ({ car, onSelect }) => {
  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 border border-slate-100 flex flex-col">
      <div className="relative h-48 overflow-hidden bg-slate-200">
        <img 
          src={car.image} 
          alt={car.name} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
        />
        <div className="absolute top-4 right-4 bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-bold uppercase">
          {car.fuel}
        </div>
        <div className="absolute bottom-0 left-0 w-full h-2/3 bg-gradient-to-t from-black/60 to-transparent"></div>
        <div className="absolute bottom-4 left-4 text-white">
          <h3 className="text-xl font-bold tracking-tight">{car.name}</h3>
          <p className="text-xs text-blue-100">{car.type} • {car.seats} Seater</p>
        </div>
      </div>
      
      <div className="p-6 flex-grow">
        <p className="text-slate-600 text-sm mb-6 line-clamp-2">
          {car.description}
        </p>
        
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-slate-50 p-3 rounded-lg border border-slate-100 text-center">
            <span className="block text-[10px] uppercase font-bold text-slate-400">12 Hours</span>
            <span className="text-lg font-bold text-blue-900">₹{car.price12hr}</span>
          </div>
          <div className="bg-slate-50 p-3 rounded-lg border border-slate-100 text-center">
            <span className="block text-[10px] uppercase font-bold text-slate-400">24 Hours</span>
            <span className="text-lg font-bold text-blue-900">₹{car.price24hr}</span>
          </div>
        </div>
        
        <button 
          onClick={() => onSelect(car)}
          className="w-full bg-blue-900 text-white py-3 rounded-xl font-bold hover:bg-yellow-500 hover:text-blue-900 transition-colors shadow-md active:scale-95"
        >
          Rent Now
        </button>
      </div>
    </div>
  );
};

export default CarCard;
