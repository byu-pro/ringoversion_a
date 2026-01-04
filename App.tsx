
import React, { useState, useEffect } from 'react';
import { Participant, TranscriptionEntry, CallState } from './types';
import { PremiumHeader } from './components/PremiumHeader';
import { TranscriptionFeed } from './components/TranscriptionFeed';
import { PremiumControls } from './components/PremiumControls';
import { ParticipantScroller } from './components/ParticipantScroller';

const MOCK_TRANSCRIPTION: TranscriptionEntry[] = [
  { id: '1', speaker: 'MICHAEL FOSTER', text: "Actually, I think we should double down on the Q4 growth targets. The market velocity is shifting in our favor.", timestamp: '04:12', type: 'regular' },
  { id: '2', speaker: 'RINGO AI', text: "Analysis: Michael is showing high confidence in the current market conditions. Flagged as a key project pivot.", timestamp: '04:13', isAI: true, type: 'insight' },
  { id: '3', speaker: 'SARAH CHEN', text: "Agreed, but we need engineering capacity to back it. Elena, what's the load looking like for the next sprint?", timestamp: '04:15', type: 'regular' },
  { id: '4', speaker: 'RINGO AI', text: "Identify engineering capacity for the next sprint.", timestamp: '04:15', isAI: true, type: 'action-item' },
  { id: '5', speaker: 'ELENA KOST', text: "We're currently at 85% utilization. If we drop the legacy support tickets, we can pivot by Monday.", timestamp: '04:17', type: 'regular' },
];

const MOCK_PARTICIPANTS: Participant[] = [
  { id: 'p1', name: 'Michael Foster', status: 'active', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80' },
  { id: 'p2', name: 'Sarah Chen', status: 'active', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80' },
  { id: 'p3', name: 'Elena Kost', status: 'active', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80' },
  { id: 'p4', name: 'Marcus Vane', status: 'on-hold', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80' },
];

const App: React.FC = () => {
  const [callState, setCallState] = useState<CallState>('CONFERENCE');
  const [isMuted, setIsMuted] = useState(false);
  const [duration, setDuration] = useState(254);
  const [selectedParticipantId, setSelectedParticipantId] = useState<string | null>(null);

  useEffect(() => {
    const timer = setInterval(() => setDuration(d => d + 1), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const rs = s % 60;
    return `${m.toString().padStart(2, '0')}:${rs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="iphone-frame flex flex-col relative text-white select-none">
      <div className="dynamic-island" />
      
      {/* Background Decorative Ambient Glow */}
      <div className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-[#1c2a5a] to-transparent pointer-events-none opacity-40" />

      {/* State Switcher for Demo Purposes */}
      <div className="absolute top-[52px] right-8 z-[1001]">
        <button 
          onClick={() => setCallState(callState === 'SOLO' ? 'CONFERENCE' : 'SOLO')}
          className="text-[9px] font-black tracking-widest uppercase text-white/30 hover:text-[#FF90E7] transition-colors"
        >
          {callState === 'SOLO' ? 'Show Conf' : 'Show Solo'}
        </button>
      </div>

      <PremiumHeader 
        title={callState === 'SOLO' ? 'Michael Foster' : 'Q4 Strategy Sync'}
        subtitle={callState === 'SOLO' ? '+1 (555) 012-3456' : 'Engineering & Product'}
        duration={formatTime(duration)}
        isRecording={true}
      />

      {callState === 'CONFERENCE' && (
        <ParticipantScroller 
          participants={MOCK_PARTICIPANTS}
          activeId={selectedParticipantId}
          onSelect={(id) => setSelectedParticipantId(id === selectedParticipantId ? null : id)}
        />
      )}

      {/* Hero Transcription Flow */}
      <main className="flex-1 relative flex flex-col min-h-0">
        <div className="absolute top-0 left-8 right-8 h-12 bg-gradient-to-b from-[#172451] to-transparent z-10 pointer-events-none" />
        <TranscriptionFeed entries={MOCK_TRANSCRIPTION} />
      </main>

      {/* Contextual Management Overlay (Progressive Disclosure) */}
      {selectedParticipantId && (
        <div className="absolute bottom-[110px] left-8 right-8 animate-slide-up z-[60]">
          <div className="p-4 rounded-3xl glass ai-glow flex items-center justify-around">
            <button className="flex flex-col items-center space-y-1 group">
               <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-[#FF90E7]/20 transition-all">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7" /></svg>
               </div>
               <span className="text-[8px] font-bold uppercase tracking-widest text-white/40">Mute</span>
            </button>
            <button className="flex flex-col items-center space-y-1 group">
               <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-[#FF90E7]/20 transition-all">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 9v6m4-6v6" /></svg>
               </div>
               <span className="text-[8px] font-bold uppercase tracking-widest text-white/40">Hold</span>
            </button>
            <button className="flex flex-col items-center space-y-1 group">
               <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-red-500/20 transition-all">
                  <svg className="w-4 h-4 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" /></svg>
               </div>
               <span className="text-[8px] font-bold uppercase tracking-widest text-red-400/60">Remove</span>
            </button>
          </div>
        </div>
      )}

      <PremiumControls 
        isMuted={isMuted}
        onToggleMute={() => setIsMuted(!isMuted)}
        onEndCall={() => alert('Call Disconnected')}
        onMore={() => {}}
        isConference={callState === 'CONFERENCE'}
      />

      {/* Aesthetic Overlay: Subtle Noise/Texture could be added here */}
      <div className="absolute inset-0 pointer-events-none border-[1px] border-white/5 rounded-[54px]" />
    </div>
  );
};

export default App;
