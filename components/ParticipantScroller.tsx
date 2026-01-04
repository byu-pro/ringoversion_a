
import React from 'react';
import { Participant } from '../types';

interface ParticipantScrollerProps {
  participants: Participant[];
  activeId: string | null;
  onSelect: (id: string) => void;
}

export const ParticipantScroller: React.FC<ParticipantScrollerProps> = ({ participants, activeId, onSelect }) => {
  return (
    <div className="w-full pt-4 pb-6 px-8 flex items-center space-x-5 overflow-x-auto no-scrollbar z-50">
      {participants.map((p) => (
        <button 
          key={p.id}
          onClick={() => onSelect(p.id)}
          className="flex flex-col items-center flex-shrink-0 transition-all duration-300"
        >
          <div className={`
            relative p-0.5 rounded-full transition-all duration-300
            ${activeId === p.id ? 'ring-2 ring-[#FF90E7] ring-offset-4 ring-offset-[#172451]' : 'ring-0'}
          `}>
            <img 
              src={p.avatar} 
              alt={p.name}
              className={`w-14 h-14 rounded-full object-cover transition-all ${p.status === 'active' ? 'opacity-100' : 'opacity-40 grayscale'}`}
            />
            {p.status === 'active' && (
              <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full border-2 border-[#172451] bg-[#FF90E7]" />
            )}
          </div>
          <span className={`text-[10px] mt-2 font-semibold tracking-tight ${activeId === p.id ? 'text-[#FF90E7]' : 'text-white/40'}`}>
            {p.name.split(' ')[0]}
          </span>
        </button>
      ))}
      
      {/* Add Button */}
      <button className="flex flex-col items-center flex-shrink-0">
        <div className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center text-white/20 hover:text-white/50 hover:bg-white/5 transition-all">
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
        </div>
        <span className="text-[10px] mt-2 font-semibold tracking-tight text-white/20">Add</span>
      </button>
    </div>
  );
};
