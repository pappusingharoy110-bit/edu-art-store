import React, { useState } from 'react';
import { Building, Menu, X, MessageSquare, Video, Link as LinkIcon, ShieldAlert, Home, MessageCircle } from 'lucide-react';
import type { Page } from './types';
import HomeView from './components/HomeView';
import ChatView from './components/ChatView';
import VideoView from './components/VideoView';
import ConnectView from './components/ConnectView';
import AdminView from './components/AdminView';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navigate = (page: Page) => {
    setCurrentPage(page);
    setSidebarOpen(false);
  };

  const navItems = [
    { id: 'home', label: 'Home', icon: <Home className="w-4 h-4" /> },
    { id: 'chat', label: 'Community Chat', icon: <MessageSquare className="w-4 h-4" /> },
    { id: 'video', label: 'Video Meetings', icon: <Video className="w-4 h-4" /> },
    { id: 'connect', label: 'Connect', icon: <LinkIcon className="w-4 h-4" /> },
  ];

  return (
    <div className="min-h-screen bg-stone-50 text-slate-900 flex flex-col font-sans">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 h-16 bg-white border-b border-slate-200 z-50 flex items-center px-4 md:px-6">
        <button 
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="md:hidden mr-4 p-2 -ml-2 text-slate-600 hover:bg-slate-100 rounded-md"
        >
          {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>

        <div 
          onClick={() => navigate('home')}
          className="flex items-center gap-2 cursor-pointer mr-8"
        >
          <div className="w-9 h-9 bg-blue-700 text-white rounded-lg flex items-center justify-center">
            <Building className="w-5 h-5" />
          </div>
          <span className="font-bold text-lg tracking-tight">Community Hub</span>
        </div>

        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => navigate(item.id as Page)}
              className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                currentPage === item.id 
                  ? 'bg-slate-100 text-slate-900' 
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              {item.label}
            </button>
          ))}
          <button
            onClick={() => navigate('admin')}
            className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ml-2 ${
              currentPage === 'admin' 
                ? 'bg-slate-100 text-slate-900' 
                : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            Admin Panel
          </button>
        </nav>

        <div className="ml-auto flex items-center gap-3">
          <button 
            onClick={() => window.open('https://chat.whatsapp.com/BpyGJB49IHh3qjNdXhqRCU', '_blank')}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 bg-[#25d366] hover:bg-[#1ebe5a] text-white text-sm font-medium rounded-md transition-colors shadow-sm"
          >
            <MessageCircle className="w-4 h-4" />
            WhatsApp
          </button>
          <button 
            onClick={() => navigate('chat')}
            className="inline-flex items-center px-4 py-2 bg-blue-700 hover:bg-blue-800 text-white text-sm font-medium rounded-md transition-colors shadow-sm"
          >
            Join Community
          </button>
        </div>
      </header>

      {/* Main Layout */}
      <div className="flex-1 flex mt-16 overflow-hidden h-[calc(100vh-4rem)]">
        {/* Mobile Sidebar Overlay */}
        {sidebarOpen && (
          <div 
            className="fixed inset-0 bg-slate-900/50 z-40 md:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Sidebar */}
        <aside className={`fixed md:static inset-y-0 left-0 mt-16 md:mt-0 w-64 bg-white border-r border-slate-200 z-40 transform transition-transform duration-200 ease-in-out flex flex-col flex-shrink-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}>
          <div className="p-4 overflow-y-auto flex-1">
            <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 px-3">Navigate</div>
            <div className="space-y-1 mb-8">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => navigate(item.id as Page)}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    currentPage === item.id 
                      ? 'bg-slate-100 text-slate-900' 
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {item.icon}
                  {item.label}
                </button>
              ))}
            </div>

            <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 px-3">Admin</div>
            <button
              onClick={() => navigate('admin')}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                currentPage === 'admin' 
                  ? 'bg-slate-100 text-slate-900' 
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <ShieldAlert className="w-4 h-4" />
              Email Broadcast
            </button>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto bg-stone-50 relative">
          {currentPage === 'home' && <HomeView navigate={navigate} />}
          {currentPage === 'chat' && <ChatView />}
          {currentPage === 'video' && <VideoView />}
          {currentPage === 'connect' && <ConnectView />}
          {currentPage === 'admin' && <AdminView />}
        </main>
      </div>

      {/* Floating WhatsApp Button */}
      <a 
        href="https://chat.whatsapp.com/BpyGJB49IHh3qjNdXhqRCU" 
        target="_blank" 
        rel="noreferrer"
        className="fixed bottom-6 left-6 w-14 h-14 bg-[#25d366] text-white rounded-full flex items-center justify-center shadow-[0_4px_16px_rgba(37,211,102,0.4)] hover:scale-110 hover:shadow-[0_6px_24px_rgba(37,211,102,0.5)] transition-all z-50 group"
        title="Chat on WhatsApp"
      >
        <MessageCircle className="w-7 h-7" />
        {/* Optional tooltip */}
        <span className="absolute left-full ml-4 px-3 py-1.5 bg-slate-900 text-white text-sm font-medium rounded-md opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap shadow-xl">
          Chat with us
        </span>
      </a>
    </div>
  );
}
