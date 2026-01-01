import React from 'react';

interface TrashCardProps {
  label: string;
  icon: React.ReactNode;
  color: string;
  onClick: () => void;
}

export const TrashCard: React.FC<TrashCardProps> = ({ label, icon, color, onClick }) => {
  return (
    <button
      onClick={onClick}
      className={`
        group
        relative flex flex-col items-center justify-center
        w-full aspect-square
        rounded-[2rem] shadow-lg
        bg-white
        transition-all duration-150 ease-out
        active:scale-95 touch-manipulation
        hover:shadow-xl hover:ring-2 hover:bg-blue-50 hover:ring-blue-400
        ring-1 ring-slate-100
      `}
    >
      <div className={`
        mb-2 p-3 sm:mb-3 sm:p-4 rounded-full bg-opacity-10
        ${color.replace('bg-', 'text-').replace('100', '500')}
        ${color}
      `}>
        {icon}
      </div>
      
      <span className="text-xs sm:text-sm font-bold text-slate-700 tracking-wide transition-colors duration-150">
        {label}
      </span>
    </button>
  );
};