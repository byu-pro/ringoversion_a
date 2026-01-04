
import React, { useEffect, useRef } from 'react';
import { TranscriptionEntry } from '../types';

export const TranscriptionFeed: React.FC<{ entries: TranscriptionEntry[] }> = ({ entries }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, [entries]);

  return (
    <div 
      ref={scrollRef}
      className="flex-1 overflow-y-auto px-8 pt-6 pb-48 no-scrollbar space-y-8"
    >
      {entries.map((entry, i) => (
        <div 
          key={entry.id} 
          className="animate-slide-up"
          style={{ animationDelay: `${i * 100}ms` }}
        >
          <div className="flex items-center space-x-2 mb-2">
            <span className={`text-[10px] font-bold tracking-widest uppercase ${entry.isAI ? 'text-[#FF90E7]' : 'text-white/40'}`}>
              {entry.speaker}
            </span>
            <span className="text-[9px] font-medium text-white/20 tabular-nums tracking-wider">{entry.timestamp}</span>
          </div>
          
          <div className={`
            relative transition-all duration-500
            ${entry.type === 'action-item' ? 'pl-4' : ''}
          `}>
            {entry.type === 'action-item' && (
              <div className="absolute left-0 top-1 bottom-1 w-0.5 bg-[#FF90E7] ai-glow rounded-full" />
            )}
            
            <p className={`
              text-[15px] leading-[1.6] tracking-normal font-normal
              ${entry.isAI ? 'text-[#FF90E7]/90 italic font-medium' : 'text-white/80'}
              ${entry.type === 'action-item' ? 'font-medium text-white' : ''}
            `}>
              {entry.text}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};
