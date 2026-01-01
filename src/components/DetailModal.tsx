import React from 'react';
import { X, ArrowLeft } from 'lucide-react';
import { TrashCategory, SubItem } from '../types';

interface DetailModalProps {
  category: TrashCategory;
  item: SubItem;
  onBack: () => void;
  onClose: () => void;
}

export const DetailModal: React.FC<DetailModalProps> = ({ category, item, onBack, onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4 animate-in fade-in duration-200">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-md"
        onClick={onClose}
      />
      
      {/* Modal Content */}
      <div className="relative w-full max-w-sm bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh] animate-in slide-in-from-bottom-4 duration-300">
        
        {/* Navigation Header (Absolute) */}
        <div className="absolute top-0 left-0 right-0 p-4 flex justify-between z-10">
          <button 
            onClick={onBack}
            className="p-2 bg-black/10 backdrop-blur-md rounded-full text-white hover:bg-black/20 transition-colors"
          >
            <ArrowLeft size={20} />
          </button>
          <button 
            onClick={onClose}
            className="p-2 bg-black/10 backdrop-blur-md rounded-full text-white hover:bg-black/20 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Top Half: Visual Area (Simulating Image) */}
        <div className={`h-64 ${category.color} flex items-center justify-center relative`}>
          {/* Abstract Pattern Background */}
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
          
          {/* Large Icon acting as the main image */}
          <div className="transform scale-[2.5] text-slate-800 opacity-80 drop-shadow-lg">
            {category.icon}
          </div>
        </div>

        {/* Bottom Half: Text Area */}
        <div className="p-8 bg-white flex-1 overflow-y-auto">
          <div className="mb-2">
            <span className={`text-xs font-bold uppercase tracking-wider px-2 py-1 rounded bg-slate-100 text-slate-500`}>
              {category.label}
            </span>
          </div>
          <h2 className="text-2xl font-bold text-slate-800 mb-4">{item.title}</h2>
          
          <div className="prose prose-slate">
            <p className="text-slate-600 leading-relaxed whitespace-pre-line">
              {item.description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};