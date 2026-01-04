
import React from 'react';
import { Participant } from '../types';

interface ParticipantBarProps {
  participants: Participant[];
  onManage: (id: string) => void;
}

export const ParticipantBar: React.FC<ParticipantBarProps> = ({ participants, onManage }) => {
  return (
    <div className="absolute top-[100px] left-0 right-0 z-20">
      <div className="flex items-center space-x-4 px-6 overflow-x-auto pb-4 scroll-smooth no-scrollbar">
        {participants.map((p) => (
          <div 
            key={p.id} 
            className="flex flex-col items-center flex-shrink-0 animate-in fade-in zoom-in duration-300"
            onClick={() => onManage(p.id)}
          >
            <div className={`relative p-1 rounded-full border-2 transition-all ${p.status === 'active' ? 'border-[#FF90E7]' : 'border-white/10 opacity-50'}`}>
              <img 
                src={p.avatar} 
                alt={p.name}
                className="w-14 h-14 rounded-full object-cover grayscale-[0.2]"
              />
              {p.status === 'active' && (
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-[#FF90E7] rounded-full border-2 border-[#172451] animate-pulse" />
              )}
            </div>
            <span className="text-[10px] text-white mt-1 font-medium max-w-[64px] truncate">{p.name}</span>
          </div>
        ))}
        
        {/* Add Participant Trigger */}
        <button className="flex flex-col items-center flex-shrink-0">
          <div className="w-16 h-16 rounded-full border-2 border-dashed border-white/20 flex items-center justify-center text-white/40 active:bg-white/5 transition-colors">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
          </div>
          <span className="text-[10px] text-white/40 mt-1 font-medium">Add</span>
        </button>
      </div>
    </div>
  );
};
