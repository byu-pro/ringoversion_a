
import React from 'react';
import { TranscriptionEntry } from '../types';

export const SplitStream: React.FC<{ entries: TranscriptionEntry[] }> = ({ entries }) => {
  return (
    <div className="flex-1 flex px-4 pt-32 pb-40 overflow-hidden">
      {/* Left: Literal Transcription */}
      <div className="w-1/2 pr-3 flex flex-col space-y-8 overflow-y-auto no-scrollbar">
        {entries.filter(e => e.type === 'regular').map(entry => (
          <div key={entry.id} className="animate-in slide-in-from-left duration-500">
            <span className="text-[9px] font-bold text-[#FF90E7]/60 block mb-1 uppercase tracking-tighter">{entry.speaker}</span>
            <p className="text-xs text-slate-300 leading-relaxed font-light">{entry.text}</p>
          </div>
        ))}
      </div>

      {/* Divider */}
      <div className="split-divider h-full opacity-30" />

      {/* Right: AI Intelligence & Actions */}
      <div className="w-1/2 pl-3 flex flex-col space-y-6 overflow-y-auto no-scrollbar pt-8">
        {entries.filter(e => e.type !== 'regular').map(entry => (
          <div key={entry.id} className="p-3 rounded-xl bg-[#FF90E7]/5 border border-[#FF90E7]/20 animate-in slide-in-from-right duration-700">
            <div className="flex items-center space-x-2 mb-2">
              <div className="w-1.5 h-1.5 rounded-full bg-[#FF90E7] shadow-[0_0_8px_#FF90E7]" />
              <span className="text-[9px] font-black text-[#FF90E7] uppercase tracking-widest">
                {entry.type === 'action-item' ? 'Action' : 'Insight'}
              </span>
            </div>
            <p className="text-[11px] text-white/90 leading-snug font-medium italic">
              {entry.text}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};
