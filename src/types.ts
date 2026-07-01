export type Page = 'home' | 'chat' | 'video' | 'connect' | 'admin';

export interface ChatMessage {
  id: string;
  user: string;
  avatar: string;
  text: string;
  timestamp: string;
  isOwn: boolean;
}
