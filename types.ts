
export interface Participant {
  id: string;
  name: string;
  status: 'active' | 'muted' | 'on-hold' | 'connecting';
  avatar: string;
}

export interface TranscriptionEntry {
  id: string;
  speaker: string;
  text: string;
  timestamp: string;
  isAI?: boolean;
  type: 'regular' | 'insight' | 'action-item';
}

export type CallState = 'SOLO' | 'CONFERENCE';
