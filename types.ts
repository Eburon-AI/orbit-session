
export type ViewMode = 'JOIN' | 'MEETING';
export type OrbitRole = 'SOURCE' | 'RECEIVER';

export interface User {
  id: string;
  name: string;
  isMe?: boolean;
  isTeacher?: boolean;
  hasRaisedHand?: boolean;
  isSpeaking?: boolean;
  isMuted?: boolean;
  videoOn?: boolean;
}

export interface ChatMessage {
  id: string;
  sender: string;
  text: string;
  timestamp: string;
}
