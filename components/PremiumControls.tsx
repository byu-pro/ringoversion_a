
import React from 'react';

interface PremiumControlsProps {
  isMuted: boolean;
  onToggleMute: () => void;
  onEndCall: () => void;
  onMore: () => void;
  isConference: boolean;
}

export const PremiumControls: React.FC<PremiumControlsProps> = ({ isMuted, onToggleMute, onEndCall, onMore, isConference }) => {
  return (
    <div className="absolute bottom-10 left-0 right-0 px-6 z-50 flex flex-col items-center">
      {/* Floating Pill Dock */}
      <div className="w-full max-w-[340px] h-[72px] rounded-[32px] glass flex items-center justify-between px-3 ai-glow transition-all duration-500">
        
        {/* Mute Toggle */}
        <button 
          onClick={onToggleMute}
          className={`w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 ${isMuted ? 'bg-[#FF90E7] text-[#172451]' : 'bg-white/5 text-white hover:bg-white/10'}`}
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
          </svg>
        </button>

        {/* Secondary Actions (Keypad/Audio) */}
        <div className="flex items-center space-x-1">
          <button className="w-12 h-12 rounded-full flex items-center justify-center text-white/80 hover:bg-white/10 transition-colors">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </button>
          <button className="w-12 h-12 rounded-full flex items-center justify-center text-white/80 hover:bg-white/10 transition-colors">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
            </svg>
          </button>
        </div>

        {/* Overflow / More */}
        <button 
          onClick={onMore}
          className="w-12 h-12 rounded-full flex items-center justify-center text-white/80 hover:bg-white/10 transition-colors"
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 12h.01M12 12h.01M19 12h.01M6 12a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0z" />
          </svg>
        </button>

        {/* End Call Button */}
        <button 
          onClick={onEndCall}
          className="w-14 h-14 rounded-full bg-[#ff3b30] flex items-center justify-center text-white shadow-lg active:scale-95 transition-all"
        >
          <svg className="w-7 h-7 rotate-[135deg]" fill="currentColor" viewBox="0 0 24 24">
            <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
          </svg>
        </button>
      </div>

      {/* Aesthetic Spacer */}
      <div className="mt-4 w-32 h-1.5 bg-white/10 rounded-full" />
    </div>
  );
};
