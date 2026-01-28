import React, { useState, useEffect } from 'react';

// Mock data for the scheduler
const SCHEDULED_POSTS = [
  {
    id: 1,
    platform: 'Instagram',
    content: 'Summer collection teaser 📸',
    time: 'Today, 4:00 PM',
    status: 'Scheduled',
    workflow: 'n8n_insta_auto_v2'
  },
  {
    id: 2,
    platform: 'LinkedIn',
    content: 'Why AI is changing SaaS in 2026 🚀',
    time: 'Today, 2:30 PM',
    status: 'Running',
    workflow: 'n8n_linkedin_pro_v1'
  },
  {
    id: 3,
    platform: 'Twitter',
    content: 'Just launched our new API! 🛠️',
    time: 'Today, 1:15 PM',
    status: 'Failed',
    workflow: 'n8n_twitter_push_v4'
  },
  {
    id: 4,
    platform: 'Instagram',
    content: 'Weekly giveaway announcement 🎁',
    time: 'Tomorrow, 10:00 AM',
    status: 'Scheduled',
    workflow: 'n8n_insta_auto_v2'
  }
];

const platformIcons: Record<string, string> = {
  Instagram: '📸',
  Twitter: '🐦',
  LinkedIn: '💼'
};

const statusColors: Record<string, string> = {
  Scheduled: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  Running: 'bg-green-100 text-green-800 border-green-200 animate-pulse',
  Failed: 'bg-red-100 text-red-800 border-red-200',
};

const App: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState('02:15:45');

  // Simple countdown effect simulation
  useEffect(() => {
    const timer = setInterval(() => {
      // Just a mock countdown that resets for the demo
      setTimeLeft(prev => {
        const parts = prev.split(':').map(Number);
        let [h, m, s] = parts;
        if (s > 0) s--;
        else if (m > 0) { m--; s = 59; }
        else if (h > 0) { h--; m = 59; s = 59; }
        return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans pb-20">
      {/* Header */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold">n</div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">
              Social Scheduler
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1 text-xs font-medium text-slate-500 bg-slate-100 px-2 py-1 rounded-full">
              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
              n8n Connected
            </span>
            <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-xs font-bold text-slate-600">AS</div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">

        {/* Hero Section / Countdown */}
        <div className="bg-indigo-600 rounded-2xl p-8 mb-8 text-white relative overflow-hidden shadow-xl shadow-indigo-100">
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl font-bold mb-2">Next Automation Trigger</h2>
              <p className="text-indigo-100 opacity-90">Executing "Multi-channel Bulk Post" workflow soon.</p>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-4xl md:text-5xl font-mono font-bold tracking-widest bg-white/10 px-6 py-3 rounded-xl backdrop-blur-sm border border-white/20">
                {timeLeft}
              </span>
              <span className="text-xs mt-2 uppercase tracking-widest text-indigo-200 font-medium">h : m : s</span>
            </div>
          </div>
          {/* Abstract background shapes */}
          <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-48 h-48 bg-indigo-400/20 rounded-full blur-2xl"></div>
        </div>

        {/* Local Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {[
            { label: 'Posts Pending', value: '14', change: '+2 since yesterday', color: 'text-amber-600' },
            { label: 'Published Today', value: '28', change: 'On track with goals', color: 'text-indigo-600' },
            { label: 'Avg Engagement', value: '4.8%', change: '+0.5% this week', color: 'text-emerald-600' },
          ].map((stat, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 hover:shadow-lg transition-all">
              <p className="text-sm font-medium text-slate-500 mb-1">{stat.label}</p>
              <h3 className={`text-3xl font-bold ${stat.color} mb-2`}>{stat.value}</h3>
              <p className="text-xs text-slate-400">{stat.change}</p>
            </div>
          ))}
        </div>

        {/* Scheduler Table */}
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
          <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
            <h3 className="font-bold text-slate-800">Upcoming Automations</h3>
            <button className="text-sm font-medium text-indigo-600 hover:text-indigo-700">View all in n8n</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-xs uppercase tracking-wider text-slate-400 font-bold">
                  <th className="px-6 py-4">Platform</th>
                  <th className="px-6 py-4">Content Preview</th>
                  <th className="px-6 py-4">Schedule Time</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">n8n Node</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {SCHEDULED_POSTS.map((post) => (
                  <tr key={post.id} className="hover:bg-slate-50/80 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{platformIcons[post.platform]}</span>
                        <span className="font-semibold text-slate-700">{post.platform}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm text-slate-600 max-w-xs truncate font-medium">{post.content}</p>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-slate-500 italic">{post.time}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`text-xs px-2.5 py-1 rounded-full border ${statusColors[post.status]} font-bold`}>
                        {post.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <code className="text-xs bg-slate-100 text-slate-500 p-1.5 rounded border border-slate-200">
                        {post.workflow}
                      </code>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {/* Footer / Credits */}
      <footer className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 text-center pb-8 border-t border-slate-100 pt-8">
        <p className="text-slate-400 text-sm">
          Built with <span className="text-red-400">❤</span> for the Automation Dashboard Demo.
          Powered by React & Tailwind.
        </p>
      </footer>
    </div>
  );
};

export default App;
