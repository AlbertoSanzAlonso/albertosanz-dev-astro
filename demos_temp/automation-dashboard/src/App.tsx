import React from 'react';

const stats = [
  { label: 'Total Users', value: '12,345', change: '+12%', color: 'text-green-500', bg: 'bg-green-500/10' },
  { label: 'Revenue', value: '$45,678', change: '+8%', color: 'text-blue-500', bg: 'bg-blue-500/10' },
  { label: 'Active Sessions', value: '1,234', change: '-3%', color: 'text-yellow-500', bg: 'bg-yellow-500/10' },
  { label: 'Server Load', value: '45%', change: 'Normal', color: 'text-purple-500', bg: 'bg-purple-500/10' },
];

const activity = [
  { id: 1, user: 'Alice Smith', action: 'Created new project', time: '2 mins ago' },
  { id: 2, user: 'Bob Johnson', action: 'Updated subscription', time: '15 mins ago' },
  { id: 3, user: 'Charlie Brown', action: 'Deployed to production', time: '1 hour ago' },
  { id: 4, user: 'Diana Prince', action: 'Resolved ticket #456', time: '3 hours ago' },
];

const App: React.FC = () => {
  return (
    <div className="min-h-screen pt-12 pb-12 px-4 max-w-7xl mx-auto bg-gray-50 text-gray-900 font-sans">
      <div className="flex justify-between items-center mb-8 px-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-500">Automation & Analytics</p>
        </div>
        <div className="text-sm text-gray-400">Standalone Demo</div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8 px-4">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white border border-gray-200 p-6 rounded-xl hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <span className="text-gray-500 font-medium">{stat.label}</span>
              <span className={`text-xs px-2 py-1 rounded-full ${stat.bg} ${stat.color} font-bold`}>
                {stat.change}
              </span>
            </div>
            <h3 className="text-3xl font-bold text-gray-900">{stat.value}</h3>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 px-4">
        {/* Main Chart Area (Mock) */}
        <div className="lg:col-span-2 bg-white border border-gray-200 rounded-xl p-6 h-[400px] flex flex-col">
          <h3 className="text-xl font-bold text-gray-900 mb-6">Traffic Overview</h3>
          <div className="flex-1 flex items-end justify-between gap-4 px-4 pb-4">
            {[40, 60, 45, 70, 50, 80, 65, 85, 90, 75, 60, 100].map((h, i) => (
              <div key={i} className="w-full bg-blue-100 rounded-t-sm relative group h-full flex items-end">
                <div
                  style={{ height: `${h}%` }}
                  className="w-full bg-blue-600 rounded-t-sm transition-all duration-1000 group-hover:bg-blue-500"
                ></div>
              </div>
            ))}
          </div>
          <div className="flex justify-between text-gray-500 text-sm mt-4">
            <span>Jan</span><span>Apr</span><span>Aug</span><span>Dec</span>
          </div>
        </div>

        {/* Activity Log */}
        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-6">Recent Activity</h3>
          <div className="space-y-6">
            {activity.map((item) => (
              <div key={item.id} className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex-shrink-0 flex items-center justify-center text-white font-bold">
                  {item.user.charAt(0)}
                </div>
                <div>
                  <p className="text-gray-900 font-medium">{item.user}</p>
                  <p className="text-sm text-gray-500">{item.action}</p>
                  <p className="text-xs text-gray-400 mt-1">{item.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
