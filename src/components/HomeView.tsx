import React from 'react';
import { Page } from '../types';
import { MessageSquare, Video, MessageCircle } from 'lucide-react';

interface HomeViewProps {
  navigate: (page: Page) => void;
}

export default function HomeView({ navigate }: HomeViewProps) {
  return (
    <div className="w-full animation-fade-in pb-12">
      {/* Hero Section */}
      <div className="px-6 py-12 md:px-12 md:py-20 border-b border-slate-200 bg-white">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 mb-4 max-w-3xl leading-tight">
          Where professionals connect and grow together
        </h1>
        <p className="text-lg text-slate-600 max-w-2xl mb-8 leading-relaxed">
          Chat in real time, meet face-to-face over video, and stay in the loop with community broadcasts.
        </p>
        <div className="flex flex-wrap gap-4">
          <button 
            onClick={() => navigate('chat')}
            className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-blue-700 text-white font-medium hover:bg-blue-800 transition-colors"
          >
            Enter Community Chat &rarr;
          </button>
          <button 
            onClick={() => navigate('video')}
            className="inline-flex items-center justify-center px-6 py-3 rounded-lg border border-slate-300 text-slate-700 font-medium hover:bg-slate-50 transition-colors"
          >
            Start a Video Meeting
          </button>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-200 border-b border-slate-200 bg-white">
        <div className="p-8">
          <div className="text-4xl font-extrabold tracking-tight text-slate-900">15K+</div>
          <div className="text-sm font-medium text-slate-500 mt-1">Active Members</div>
        </div>
        <div className="p-8">
          <div className="text-4xl font-extrabold tracking-tight text-slate-900">500+</div>
          <div className="text-sm font-medium text-slate-500 mt-1">Daily Messages</div>
        </div>
        <div className="p-8">
          <div className="text-4xl font-extrabold tracking-tight text-slate-900">50+</div>
          <div className="text-sm font-medium text-slate-500 mt-1">Groups</div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-slate-200 border-b border-slate-200">
        <div 
          onClick={() => navigate('chat')}
          className="bg-white p-8 cursor-pointer hover:bg-slate-50 transition-colors group"
        >
          <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center border border-slate-200 mb-6 group-hover:scale-105 transition-transform">
            <MessageSquare className="w-6 h-6 text-slate-700" />
          </div>
          <h3 className="text-lg font-semibold text-slate-900 mb-2">Community Chat</h3>
          <p className="text-slate-600 leading-relaxed text-sm">
            Real-time messaging across community channels. Connect with peers instantly.
          </p>
        </div>
        
        <div 
          onClick={() => navigate('video')}
          className="bg-white p-8 cursor-pointer hover:bg-slate-50 transition-colors group"
        >
          <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center border border-slate-200 mb-6 group-hover:scale-105 transition-transform">
            <Video className="w-6 h-6 text-slate-700" />
          </div>
          <h3 className="text-lg font-semibold text-slate-900 mb-2">Video Meetings</h3>
          <p className="text-slate-600 leading-relaxed text-sm">
            One-click fully functional video calls. No external links required.
          </p>
        </div>

        <div 
          onClick={() => window.open('https://chat.whatsapp.com/BpyGJB49IHh3qjNdXhqRCU', '_blank')}
          className="bg-white p-8 cursor-pointer hover:bg-slate-50 transition-colors group"
        >
          <div className="w-12 h-12 rounded-xl bg-green-50 flex items-center justify-center border border-green-200 mb-6 group-hover:scale-105 transition-transform">
            <MessageCircle className="w-6 h-6 text-green-600" />
          </div>
          <h3 className="text-lg font-semibold text-slate-900 mb-2">WhatsApp Connect</h3>
          <p className="text-slate-600 leading-relaxed text-sm">
            Slide straight into direct messaging paths with the support team.
          </p>
        </div>
      </div>
    </div>
  );
}
