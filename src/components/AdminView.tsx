import React, { useState } from 'react';
import { Send, Users, ShieldAlert } from 'lucide-react';

const MEMBERS = [
  { id: 1, name: 'Alice Smith', email: 'alice@example.com', role: 'Moderator', status: 'Active' },
  { id: 2, name: 'Bob Jones', email: 'bob@example.com', role: 'Member', status: 'Pending' },
  { id: 3, name: 'Charlie Davis', email: 'charlie@example.com', role: 'Member', status: 'Active' },
  { id: 4, name: 'Diana Prince', email: 'diana@example.com', role: 'Admin', status: 'Active' },
];

export default function AdminView() {
  const [broadcastSubject, setBroadcastSubject] = useState('');
  const [broadcastBody, setBroadcastBody] = useState('');
  const [sent, setSent] = useState(false);

  const handleBroadcast = (e: React.FormEvent) => {
    e.preventDefault();
    if (!broadcastSubject || !broadcastBody) return;
    setSent(true);
    setTimeout(() => {
      setSent(false);
      setBroadcastSubject('');
      setBroadcastBody('');
    }, 3000);
  };

  return (
    <div className="p-6 md:p-12 w-full max-w-5xl mx-auto animation-fade-in">
      <div className="mb-10 flex items-center gap-3">
        <ShieldAlert className="w-8 h-8 text-blue-600" />
        <div>
          <h2 className="text-3xl font-bold text-slate-900 tracking-tight mb-1">Admin Panel</h2>
          <p className="text-slate-600">Manage members and broadcast announcements.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Email Broadcast */}
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm flex flex-col">
          <div className="px-6 py-4 border-b border-slate-200 bg-slate-50">
            <h3 className="font-semibold text-slate-900 flex items-center gap-2">
              <Send className="w-4 h-4 text-slate-500" />
              Email Broadcast
            </h3>
          </div>
          
          <form onSubmit={handleBroadcast} className="flex-1 flex flex-col">
            <div className="px-6 py-3 border-b border-slate-200 flex items-center gap-4">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider w-16">To</label>
              <select className="flex-1 bg-transparent border-none text-sm focus:outline-none text-slate-700 font-medium">
                <option>All Active Members (3)</option>
                <option>Moderators Only (1)</option>
                <option>Pending Members (1)</option>
              </select>
            </div>
            
            <div className="px-6 py-3 border-b border-slate-200 flex items-center gap-4">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider w-16">Subject</label>
              <input 
                required
                type="text" 
                value={broadcastSubject}
                onChange={(e) => setBroadcastSubject(e.target.value)}
                className="flex-1 bg-transparent border-none text-sm focus:outline-none placeholder-slate-400"
                placeholder="Announcement Title"
              />
            </div>
            
            <div className="flex-1 p-6">
              <textarea 
                required
                value={broadcastBody}
                onChange={(e) => setBroadcastBody(e.target.value)}
                className="w-full h-full min-h-[200px] bg-transparent border-none text-sm focus:outline-none placeholder-slate-400 resize-none leading-relaxed"
                placeholder="Write your message here..."
              />
            </div>
            
            <div className="px-6 py-4 border-t border-slate-200 bg-slate-50 flex items-center justify-between">
              <span className="text-xs text-slate-500">HTML formatting is supported.</span>
              <button 
                type="submit"
                disabled={sent || !broadcastSubject || !broadcastBody}
                className="px-6 py-2 bg-slate-900 hover:bg-slate-800 disabled:bg-green-600 text-white rounded-md text-sm font-medium transition-colors"
              >
                {sent ? 'Sent Successfully' : 'Send Broadcast'}
              </button>
            </div>
          </form>
        </div>

        {/* Members Table */}
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm flex flex-col">
          <div className="px-6 py-4 border-b border-slate-200 bg-slate-50">
            <h3 className="font-semibold text-slate-900 flex items-center gap-2">
              <Users className="w-4 h-4 text-slate-500" />
              Member Directory
            </h3>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr>
                  <th className="px-6 py-3 border-b border-slate-200 text-xs font-bold text-slate-500 uppercase tracking-wider bg-slate-50/50">Name</th>
                  <th className="px-6 py-3 border-b border-slate-200 text-xs font-bold text-slate-500 uppercase tracking-wider bg-slate-50/50">Role</th>
                  <th className="px-6 py-3 border-b border-slate-200 text-xs font-bold text-slate-500 uppercase tracking-wider bg-slate-50/50">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {MEMBERS.map((member) => (
                  <tr key={member.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-medium text-slate-900 text-sm">{member.name}</div>
                      <div className="text-xs text-slate-500 mt-0.5">{member.email}</div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-slate-700">{member.role}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                        member.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {member.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
