import React, { useState } from 'react';
import { Mail, MessageCircle, MapPin, Globe, ExternalLink } from 'lucide-react';

export default function ConnectView() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => {
      setSent(false);
      setFormData({ name: '', email: '', message: '' });
    }, 3000);
  };

  return (
    <div className="p-6 md:p-12 w-full max-w-5xl mx-auto animation-fade-in">
      <div className="mb-10">
        <h2 className="text-3xl font-bold text-slate-900 tracking-tight mb-2">Connect</h2>
        <p className="text-slate-600">Reach out to the community managers or find our physical locations.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Contact Form */}
        <div className="bg-white rounded-xl border border-slate-200 p-8 shadow-sm">
          <h3 className="text-xl font-semibold text-slate-900 mb-6 flex items-center gap-2">
            <Mail className="w-5 h-5 text-blue-600" />
            Send a Message
          </h3>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Your Name</label>
              <input 
                required
                type="text" 
                value={formData.name}
                onChange={e => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                placeholder="John Doe"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
              <input 
                required
                type="email" 
                value={formData.email}
                onChange={e => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                placeholder="john@example.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Message</label>
              <textarea 
                required
                rows={4}
                value={formData.message}
                onChange={e => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
                placeholder="How can we help you?"
              />
            </div>
            <button 
              type="submit"
              disabled={sent}
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors disabled:bg-green-600"
            >
              {sent ? 'Message Sent Successfully!' : 'Send Message'}
            </button>
          </form>
        </div>

        {/* Info & Links */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center flex-shrink-0">
              <MessageCircle className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <h4 className="font-semibold text-slate-900 text-lg mb-1">WhatsApp Support</h4>
              <p className="text-slate-600 text-sm mb-3">Get instant replies from our automated assistant or live agents.</p>
              <a 
                href="https://chat.whatsapp.com/BpyGJB49IHh3qjNdXhqRCU" 
                target="_blank" 
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-green-600 font-medium hover:text-green-700"
              >
                Chat on WhatsApp <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center flex-shrink-0">
              <Globe className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h4 className="font-semibold text-slate-900 text-lg mb-1">Global Community Hub</h4>
              <p className="text-slate-600 text-sm mb-3">Check out our main website for the latest news and updates.</p>
              <a 
                href="#"
                className="inline-flex items-center gap-1.5 text-blue-600 font-medium hover:text-blue-700"
              >
                Visit Website <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center flex-shrink-0">
              <MapPin className="w-6 h-6 text-slate-600" />
            </div>
            <div>
              <h4 className="font-semibold text-slate-900 text-lg mb-1">HQ Office</h4>
              <p className="text-slate-600 text-sm leading-relaxed">
                123 Community Drive<br/>
                Suite 400<br/>
                San Francisco, CA 94107
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
