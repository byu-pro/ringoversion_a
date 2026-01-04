
import React, { useState } from 'react';

interface RadialControlProps {
  onToggleMute: () => void;
  isMuted: boolean;
  onEndCall: () => void;
}

export const RadialControl: React.FC<RadialControlProps> = ({ onToggleMute, isMuted, onEndCall }) => {
  const [rotation, setRotation] = useState(0);

  return (
    <div className="absolute bottom-[-100px] left-1/2 -translate-x-1/2 w-[500px] h-[500px] pointer-events-none">
      <div 
        className="w-full h-full rounded-full border-[1.5px] border-[#FF90E7]/40 relative transition-transform duration-700 ease-out pointer-events-auto shadow-[0_0_50px_rgba(255,144,231,0.1)]"
        style={{ transform: `rotate(${rotation}deg)` }}
      >
        {/* Control Nodes on the Ring */}
        <button 
          onClick={onToggleMute}
          className={`absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full flex items-center justify-center backdrop-blur-xl border transition-all ${isMuted ? 'bg-[#FF90E7] text-[#172451] border-[#FF90E7]' : 'bg-[#172451]/80 border-white/20 text-white'}`}
          style={{ transform: `rotate(${-rotation}deg)` }}
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
          </svg>
        </button>

        <button 
          onClick={() => setRotation(r => r - 45)}
          className="absolute top-[15%] right-[15%] w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white"
          style={{ transform: `rotate(${-rotation}deg)` }}
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
        </button>

        <button 
          onClick={() => setRotation(r => r + 45)}
          className="absolute top-[15%] left-[15%] w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white"
          style={{ transform: `rotate(${-rotation}deg)` }}
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l-2 2" />
          </svg>
        </button>
      </div>

      {/* Hero End Call / Ringo Trigger */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 flex flex-col items-center justify-center pointer-events-auto">
        <button 
          onLongPress={onEndCall}
          className="w-24 h-24 rounded-full bg-[#172451] border-4 border-red-500/50 flex items-center justify-center group active:scale-90 transition-all shadow-[0_0_30px_rgba(239,68,68,0.2)]"
        >
          <div className="text-[10px] font-black text-red-500 group-active:scale-110 transition-transform">HOLD TO<br/>END</div>
        </button>
      </div>
    </div>
  );
};
