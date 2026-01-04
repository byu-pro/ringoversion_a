
import React from 'react';

interface PremiumHeaderProps {
  title: string;
  subtitle: string;
  duration: string;
  isRecording: boolean;
}

export const PremiumHeader: React.FC<PremiumHeaderProps> = ({ title, subtitle, duration, isRecording }) => {
  return (
    <header className="pt-16 px-8 flex flex-col items-center text-center z-50">
      <div className="flex items-center space-x-2 mb-1">
        {isRecording && (
          <div className="flex items-center space-x-1.5 px-2 py-0.5 rounded-full bg-[#FF90E7]/10 border border-[#FF90E7]/20">
            <div className="w-1.5 h-1.5 rounded-full bg-[#FF90E7] animate-pulse" />
            <span className="text-[9px] font-bold text-[#FF90E7] tracking-wider uppercase">Live AI Rec</span>
          </div>
        )}
      </div>
      
      <h1 className="text-2xl font-semibold tracking-tight text-white mb-0.5">{title}</h1>
      <p className="text-[13px] text-white/50 font-medium mb-3">{subtitle}</p>
      
      <div className="flex items-center space-x-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
        <span className="text-[11px] font-mono text-white/80 tracking-widest">{duration}</span>
        <div className="w-1 h-1 rounded-full bg-white/20" />
        <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Audio HD</span>
      </div>
    </header>
  );
};
