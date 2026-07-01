import React, { useState, useRef, useEffect } from 'react';
import { Send, Hash, Users } from 'lucide-react';
import type { ChatMessage } from '../types';

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: '1',
    user: 'Sarah Jenkins',
    avatar: 'SJ',
    text: 'Hey everyone! Has anyone checked out the new project guidelines?',
    timestamp: '10:42 AM',
    isOwn: false,
  },
  {
    id: '2',
    user: 'Mike Chen',
    avatar: 'MC',
    text: 'Yes, they look solid. Especially the section on design tokens.',
    timestamp: '10:45 AM',
    isOwn: false,
  },
];

export default function ChatView() {
  const [activeChannel, setActiveChannel] = useState('general-chat');
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      user: 'You',
      avatar: 'ME',
      text: inputValue.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isOwn: true,
    };

    setMessages([...messages, newMessage]);
    setInputValue('');
  };

  return (
    <div className="flex w-full h-full bg-white animation-fade-in">
      {/* Channels Sidebar */}
      <div className="w-64 border-r border-slate-200 bg-slate-50 flex flex-col hidden md:flex flex-shrink-0">
        <div className="p-4 border-b border-slate-200 font-semibold text-slate-800 text-sm flex items-center justify-between">
          <span>Channels</span>
        </div>
        <div className="p-3 flex-1 overflow-y-auto space-y-1">
          {['announcements', 'general-chat', 'help-desk', 'random'].map((channel) => (
            <button
              key={channel}
              onClick={() => setActiveChannel(channel)}
              className={`w-full flex items-center gap-2 px-3 py-2 rounded-md text-sm transition-colors text-left ${
                activeChannel === channel 
                  ? 'bg-blue-100/50 text-blue-700 font-medium' 
                  : 'text-slate-600 hover:bg-slate-200/50'
              }`}
            >
              <Hash className="w-4 h-4 opacity-70" />
              {channel}
            </button>
          ))}
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col min-w-0 bg-white">
        <div className="h-16 px-6 border-b border-slate-200 flex items-center gap-3 bg-white">
          <Hash className="w-5 h-5 text-slate-400" />
          <h2 className="font-semibold text-slate-900">{activeChannel}</h2>
          <div className="w-2 h-2 rounded-full bg-green-500 ml-2" title="Online" />
          <div className="ml-auto flex items-center gap-2 text-slate-500 text-sm">
            <Users className="w-4 h-4" />
            <span>24</span>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex gap-4 max-w-3xl ${msg.isOwn ? 'ml-auto flex-row-reverse' : ''}`}>
              <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 font-semibold text-sm text-white ${msg.isOwn ? 'bg-blue-600' : 'bg-slate-700'}`}>
                {msg.avatar}
              </div>
              <div className={`flex flex-col gap-1 ${msg.isOwn ? 'items-end' : 'items-start'}`}>
                <div className="flex items-baseline gap-2">
                  <span className="font-semibold text-slate-900 text-sm">{msg.user}</span>
                  <span className="text-xs text-slate-500">{msg.timestamp}</span>
                </div>
                <div className={`px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                  msg.isOwn 
                    ? 'bg-blue-600 text-white rounded-tr-sm' 
                    : 'bg-slate-100 text-slate-800 rounded-tl-sm border border-slate-200'
                }`}>
                  {msg.text}
                </div>
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        <div className="p-4 bg-white border-t border-slate-200">
          <div className="flex items-center gap-3 bg-slate-50 border border-slate-300 rounded-lg p-2 focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500 transition-all">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder={`Message #${activeChannel}...`}
              className="flex-1 bg-transparent border-none focus:outline-none px-2 text-sm text-slate-900"
            />
            <button
              onClick={handleSend}
              disabled={!inputValue.trim()}
              className="p-2 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white rounded-md transition-colors"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
