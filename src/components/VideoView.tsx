import React, { useState } from 'react';
import { Video as VideoIcon, Mic, MicOff, VideoOff, PhoneOff, Maximize, Users, Smile, Plus, X } from 'lucide-react';

interface Room {
  id: string;
  name: string;
  members: number;
  status: string;
}

const INITIAL_ROOMS: Room[] = [
  { id: 'dev-sync', name: 'Developer Sync', members: 4, status: 'Active Now' },
  { id: 'design-crit', name: 'Design Critique', members: 2, status: 'Active Now' },
  { id: 'all-hands', name: 'Weekly All Hands', members: 0, status: 'Scheduled for 2:00 PM' },
];

export default function VideoView() {
  const [rooms, setRooms] = useState<Room[]>(INITIAL_ROOMS);
  const [activeRoom, setActiveRoom] = useState<string | null>(null);
  
  // Call states
  const [isMicOn, setIsMicOn] = useState(true);
  const [isCamOn, setIsCamOn] = useState(true);
  const [showEmojiMenu, setShowEmojiMenu] = useState(false);
  const [flyingEmoji, setFlyingEmoji] = useState<string | null>(null);
  
  // New Meeting states
  const [showNewMeetingModal, setShowNewMeetingModal] = useState(false);
  const [newMeetingName, setNewMeetingName] = useState('');

  const handleCreateMeeting = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMeetingName.trim()) return;
    
    const newRoom: Room = {
      id: Date.now().toString(),
      name: newMeetingName,
      members: 1, // You joining immediately
      status: 'Active Now'
    };
    
    setRooms([newRoom, ...rooms]);
    setNewMeetingName('');
    setShowNewMeetingModal(false);
    setActiveRoom(newRoom.id);
  };

  const handleReaction = (emoji: string) => {
    setFlyingEmoji(emoji);
    setShowEmojiMenu(false);
    setTimeout(() => {
      setFlyingEmoji(null);
    }, 2000);
  };

  if (activeRoom) {
    const room = rooms.find((r) => r.id === activeRoom);
    return (
      <div className="flex flex-col h-full bg-slate-900 animation-fade-in text-white relative">
        {/* Flying Emoji Animation layer */}
        {flyingEmoji && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-50 overflow-hidden">
            <div className="text-9xl animate-bounce drop-shadow-2xl filter transform -translate-y-20 opacity-0 transition-all duration-1000 ease-out"
                 style={{ animation: 'float-up 2s ease-out forwards' }}>
              {flyingEmoji}
            </div>
            <style>{`
              @keyframes float-up {
                0% { transform: translateY(100px) scale(0.5); opacity: 0; }
                20% { transform: translateY(0) scale(1.2); opacity: 1; }
                80% { transform: translateY(-100px) scale(1); opacity: 1; }
                100% { transform: translateY(-200px) scale(0.8); opacity: 0; }
              }
            `}</style>
          </div>
        )}

        <div className="h-16 px-6 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            <h2 className="font-semibold">{room?.name}</h2>
            <span className="text-slate-400 text-sm">| 04:12</span>
          </div>
          <button 
            onClick={() => setActiveRoom(null)}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-sm font-medium rounded-md transition-colors"
          >
            Leave Room
          </button>
        </div>

        <div className="flex-1 p-6 flex flex-col relative">
          {/* Simulated Video Grid */}
          <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div className="bg-slate-800 rounded-xl flex items-center justify-center relative overflow-hidden border border-slate-700 shadow-inner">
              {!isCamOn ? (
                <div className="w-24 h-24 rounded-full bg-slate-700 flex items-center justify-center text-slate-400 text-3xl font-bold mb-4 z-20">
                  <VideoOff className="w-8 h-8" />
                </div>
              ) : (
                <div className="w-24 h-24 rounded-full bg-blue-600 flex items-center justify-center text-3xl font-bold mb-4 z-20">
                  ME
                </div>
              )}
              
              <div className="absolute bottom-4 left-4 z-20 font-medium flex items-center gap-2 bg-black/40 px-3 py-1.5 rounded-md backdrop-blur-sm">
                {!isMicOn && <MicOff className="w-4 h-4 text-red-400" />}
                You
              </div>
            </div>
            
            <div className="bg-slate-800 rounded-xl flex items-center justify-center relative overflow-hidden border border-slate-700">
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent z-10" />
              <div className="w-24 h-24 rounded-full bg-indigo-600 flex items-center justify-center text-3xl font-bold mb-4 z-20">
                SJ
              </div>
              <div className="absolute bottom-4 left-4 z-20 font-medium flex items-center gap-2 bg-black/40 px-3 py-1.5 rounded-md backdrop-blur-sm">
                Sarah Jenkins
              </div>
            </div>
          </div>

          {/* Controls Bar */}
          <div className="flex items-center justify-center gap-4 relative">
            <button 
              onClick={() => setIsMicOn(!isMicOn)}
              className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${
                isMicOn ? 'bg-slate-700 hover:bg-slate-600' : 'bg-red-600 hover:bg-red-700'
              }`}
            >
              {isMicOn ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5 text-white" />}
            </button>
            <button 
              onClick={() => setIsCamOn(!isCamOn)}
              className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${
                isCamOn ? 'bg-slate-700 hover:bg-slate-600' : 'bg-red-600 hover:bg-red-700'
              }`}
            >
              {isCamOn ? <VideoIcon className="w-5 h-5" /> : <VideoOff className="w-5 h-5 text-white" />}
            </button>
            
            <div className="relative">
              <button 
                onClick={() => setShowEmojiMenu(!showEmojiMenu)}
                className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${
                  showEmojiMenu ? 'bg-blue-600' : 'bg-slate-700 hover:bg-slate-600'
                }`}
              >
                <Smile className="w-5 h-5" />
              </button>
              
              {showEmojiMenu && (
                <div className="absolute bottom-full mb-3 left-1/2 transform -translate-x-1/2 bg-slate-800 border border-slate-700 rounded-lg p-2 flex gap-2 shadow-xl backdrop-blur-md">
                  {['👍', '❤️', '👏', '😂', '🎉'].map(emoji => (
                    <button 
                      key={emoji}
                      onClick={() => handleReaction(emoji)}
                      className="w-10 h-10 hover:bg-slate-700 rounded-md flex items-center justify-center text-xl transition-transform hover:scale-110"
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button className="w-12 h-12 rounded-full bg-slate-700 hover:bg-slate-600 flex items-center justify-center transition-colors">
              <Maximize className="w-5 h-5" />
            </button>
            <button 
              onClick={() => setActiveRoom(null)}
              className="w-14 h-12 rounded-full bg-red-600 hover:bg-red-700 flex items-center justify-center transition-colors px-4 ml-2"
            >
              <PhoneOff className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 md:p-12 w-full max-w-6xl mx-auto animation-fade-in relative">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-10 gap-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 tracking-tight mb-2">Video Meetings</h2>
          <p className="text-slate-600">Launch live video rooms directly inside your workspace.</p>
        </div>
        <button 
          onClick={() => setShowNewMeetingModal(true)}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors shadow-sm whitespace-nowrap"
        >
          <Plus className="w-5 h-5" />
          Add Meeting
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {rooms.map((room) => (
          <div key={room.id} className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wide ${
                room.status === 'Active Now' ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-600'
              }`}>
                {room.status === 'Active Now' && <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />}
                {room.status}
              </div>
              {room.members > 0 && (
                <div className="flex items-center gap-1.5 text-sm text-slate-500 font-medium">
                  <Users className="w-4 h-4" />
                  {room.members}
                </div>
              )}
            </div>
            
            <h3 className="text-xl font-semibold text-slate-900 mb-2">{room.name}</h3>
            <p className="text-slate-500 text-sm mb-6">Join the ongoing discussion or wait for scheduled participants.</p>
            
            <button 
              onClick={() => setActiveRoom(room.id)}
              className="w-full flex items-center justify-center gap-2 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
            >
              <VideoIcon className="w-4 h-4" />
              Join Room
            </button>
          </div>
        ))}
      </div>

      {/* New Meeting Modal */}
      {showNewMeetingModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden animation-fade-in">
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-900">Create New Meeting</h3>
              <button onClick={() => setShowNewMeetingModal(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleCreateMeeting} className="p-6">
              <div className="mb-6">
                <label className="block text-sm font-medium text-slate-700 mb-2">Meeting Name</label>
                <input 
                  type="text" 
                  autoFocus
                  required
                  placeholder="e.g. Brainstorming Session"
                  value={newMeetingName}
                  onChange={(e) => setNewMeetingName(e.target.value)}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div className="flex justify-end gap-3">
                <button 
                  type="button"
                  onClick={() => setShowNewMeetingModal(false)}
                  className="px-4 py-2 text-slate-600 hover:bg-slate-100 font-medium rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  disabled={!newMeetingName.trim()}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white font-medium rounded-lg transition-colors"
                >
                  Start Meeting
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
