
import React from 'react';

interface ControlHubProps {
  isMuted: boolean;
  onToggleMute: () => void;
  onEndCall: () => void;
  onOpenKeypad: () => void;
  onToggleHold: () => void;
  onAddRingo: () => void;
  isConference: boolean;
}

export const ControlHub: React.FC<ControlHubProps> = ({ 
  isMuted, onToggleMute, onEndCall, onOpenKeypad, onToggleHold, onAddRingo, isConference 
}) => {
  return (
    <div className="absolute bottom-0 left-0 right-0 p-8 pt-20 bg-gradient-to-t from-[#172451] via-[#172451] to-transparent pointer-events-none">
      <div className="flex flex-col items-center pointer-events-auto">
        
        {/* Secondary Orbit */}
        <div className="flex items-center justify-between w-full px-4 mb-8">
          <button 
            onClick={onToggleHold}
            className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white active:scale-90 transition-transform"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 9v6m4-6v6m7-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </button>

          <button 
            onClick={onAddRingo}
            className="group relative"
          >
            <div className="absolute inset-0 bg-[#FF90E7] rounded-full blur-md opacity-20 group-hover:opacity-40 transition-opacity" />
            <div className="relative w-16 h-16 rounded-full bg-[#172451] border-2 border-[#FF90E7] flex items-center justify-center overflow-hidden">
               <span className="text-[10px] font-black text-[#FF90E7]">RINGO AI</span>
            </div>
          </button>

          <button 
            onClick={onOpenKeypad}
            className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white active:scale-90 transition-transform"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </button>
        </div>

        {/* Primary Command Bar */}
        <div className="w-full h-20 bg-white/5 backdrop-blur-xl rounded-[32px] border border-white/10 flex items-center justify-around px-2">
          <button 
            onClick={onToggleMute}
            className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all ${isMuted ? 'bg-[#FF90E7] text-[#172451]' : 'text-white hover:bg-white/10'}`}
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
            </svg>
          </button>

          <button 
            onClick={onEndCall}
            className="w-32 h-14 rounded-2xl bg-red-500/90 flex items-center justify-center text-white font-bold active:scale-95 transition-all"
          >
            <span>END CALL</span>
          </button>

          <button className="w-14 h-14 rounded-2xl flex items-center justify-center text-white hover:bg-white/10 transition-all">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
            </svg>
          </button>
        </div>

        {/* Home Indicator Spacer */}
        <div className="h-6" />
      </div>
    </div>
  );
};
