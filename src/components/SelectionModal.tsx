import React from 'react';
import { X, ChevronRight } from 'lucide-react';
import type { TrashCategory, SubItem } from '../types';

interface SelectionModalProps {
  category: TrashCategory;
  onClose: () => void;
  onSelectSubItem: (item: SubItem) => void;
}

export const SelectionModal: React.FC<SelectionModalProps> = ({ category, onClose, onSelectSubItem }) => {
  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center px-4 animate-in fade-in duration-200">
      <div 
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative w-full max-w-sm bg-white rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
        <div className={`p-6 ${category.color} flex items-center justify-between`}>
          <div className="flex items-center gap-3">
             <div className="p-2 bg-white/50 rounded-full">
               {category.icon}
             </div>
             <h2 className="text-xl font-bold text-slate-800">{category.label}</h2>
          </div>
          <button 
            onClick={onClose}
            className="p-2 bg-white/50 rounded-full hover:bg-white/80 transition-colors"
          >
            <X size={20} className="text-slate-700" />
          </button>
        </div>
        <div className="p-6 flex flex-col gap-3 max-h-[60vh] overflow-y-auto">
          <p className="text-slate-500 text-sm mb-2 font-medium">상세 항목을 선택하세요</p>
          {category.subItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onSelectSubItem(item)}
              className="group flex items-center justify-between w-full p-4 bg-slate-50 border border-slate-100 rounded-xl hover:bg-slate-100 hover:border-slate-200 transition-all active:scale-[0.98]"
            >
              <span className="font-semibold text-slate-700">{item.title}</span>
              <ChevronRight size={18} className="text-slate-400 group-hover:text-slate-600 group-hover:translate-x-1 transition-all" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};