import { Activity, TrendingUp, Car, AlertTriangle, ChevronRight, ArrowRight, AlertCircle } from 'lucide-react';

type TabType = 'dashboard' | 'processing' | 'camera' | 'results' | 'history';

interface DashboardProps {
  onNavigate: (tab: TabType) => void;
}

export default function Dashboard({ onNavigate }: DashboardProps) {
  const criticalAlerts = [
    {
      camera: 'Camera 1 - F. Vestil Street',
      los: 'E',
      condition: 'Unstable Flow - Near Capacity',
      volume: 1680,
      delay: 72,
      time: '08:00 AM'
    }
  ];

  const stats = [
    {
      label: 'Total Recorded Videos',
      value: '156',
      unit: 'videos',
      icon: Car,
      trend: '+12',
      color: 'text-purple-500',
      navigateTo: 'processing' as TabType,
      description: 'View processing'
    },
    {
      label: 'Processing Queue',
      value: '3',
      unit: 'active videos',
      icon: AlertTriangle,
      trend: 'Processing',
      color: 'text-blue-500',
      navigateTo: 'processing' as TabType,
      description: 'Check processing'
    },
    {
      label: 'Active Cameras',
      value: '3 of 3',
      unit: 'online',
      icon: TrendingUp,
      trend: 'All Online',
      color: 'text-green-500',
      navigateTo: 'camera' as TabType,
      description: 'Manage cameras'
    }
  ];

  const recentActivity = [
    { date: '2026-05-05', time: '4:00 PM - 5:00 PM', period: 'Afternoon Peak', camera: 'F. Vestil Street', los: 'D', volume: 1620, delay: 52, note: '' },
    { date: '2026-05-05', time: '2:00 PM - 3:00 PM', period: 'Afternoon Off-Peak', camera: 'CSCR - Northbound', los: 'B', volume: 980, delay: 18, note: '' },
    { date: '2026-05-11', time: '8:00 AM - 9:00 AM', period: 'Morning Peak', camera: 'F. Vestil Street', los: 'C', volume: 1420, delay: 38, note: 'Partial Data Available - Camera Offline' },
    { date: '2026-05-10', time: '8:00 AM - 9:00 AM', period: 'Morning Peak', camera: 'F. Vestil Street', los: 'B', volume: 1180, delay: 22, note: 'Partial Data Available - Camera Offline' },
    { date: '2026-05-04', time: '4:00 PM - 5:00 PM', period: 'Afternoon Peak', camera: 'CSCR - Northbound', los: 'D', volume: 1580, delay: 45, note: '' }
  ];

  const getLosColor = (los: string) => {
    const colors = {
      'A': 'bg-green-500',
      'B': 'bg-green-400',
      'C': 'bg-yellow-500',
      'D': 'bg-orange-500',
      'E': 'bg-red-500',
      'F': 'bg-red-700'
    };
    return colors[los as keyof typeof colors] || 'bg-gray-500';
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl mb-2">Home Dashboard</h1>
        <p className="text-gray-600">Primary operational hub for T-Intersection Monitor - SM Seaside, Cebu City</p>
      </div>

      {/* Critical Alerts Section */}
      {criticalAlerts.length > 0 && (
        <div className="bg-gradient-to-r from-red-50 to-orange-50 border-2 border-red-300 rounded-lg p-5">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-6 h-6 text-red-600 mt-1 flex-shrink-0" />
            <div className="flex-1">
              <h3 className="text-lg text-red-900 mb-3">Critical Traffic Conditions Detected</h3>
              <div className="space-y-3">
                {criticalAlerts.map((alert, idx) => (
                  <div key={idx} className="bg-white rounded-lg p-4 border border-red-200">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <span className={`inline-flex items-center justify-center w-10 h-10 rounded-full text-white ${getLosColor(alert.los)}`}>
                          {alert.los}
                        </span>
                        <div>
                          <p className="text-sm">{alert.camera}</p>
                          <p className="text-xs text-gray-500">{alert.time}</p>
                        </div>
                      </div>
                      <button
                        onClick={() => onNavigate('results')}
                        className="flex items-center gap-1 px-3 py-2 bg-red-100 hover:bg-red-200 text-red-700 rounded-lg text-sm transition-all"
                      >
                        <span>View Details</span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <p className="text-xs text-gray-600">Condition</p>
                        <p className="">{alert.condition}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-600">Volume</p>
                        <p className="">{alert.volume} veh/hr</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-600">Avg Delay</p>
                        <p className="">{alert.delay}s</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <button
              key={idx}
              onClick={() => onNavigate(stat.navigateTo)}
              className="bg-white rounded-lg border border-gray-200 p-6 text-left hover:border-blue-500 hover:shadow-lg transition-all cursor-pointer group"
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`p-3 rounded-lg bg-gray-50 ${stat.color} group-hover:scale-110 transition-transform`}>
                  <Icon className="w-6 h-6" />
                </div>
                <span className="text-sm text-gray-500">{stat.trend}</span>
              </div>
              <div className="space-y-1 mb-6">
                <p className="text-3xl">{stat.value}</p>
                <p className="text-sm text-gray-500">{stat.unit}</p>
                <p className="text-xs text-gray-400">{stat.label}</p>
              </div>

              <div className="flex items-center gap-1 text-xs text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity">
                <span>{stat.description}</span>
                <ChevronRight className="w-3 h-3" />
              </div>
            </button>
          );
        })}
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl">Recent Traffic Activity</h2>
          <button
            onClick={() => onNavigate('history')}
            className="flex items-center gap-2 text-sm text-blue-600 hover:text-blue-700 hover:gap-3 transition-all"
          >
            <span>View Full History</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-sm text-gray-600">Date</th>
                <th className="text-left py-3 px-4 text-sm text-gray-600">Time</th>
                <th className="text-left py-3 px-4 text-sm text-gray-600">Camera</th>
                <th className="text-left py-3 px-4 text-sm text-gray-600">LOS</th>
                <th className="text-left py-3 px-4 text-sm text-gray-600">Volume</th>
                <th className="text-left py-3 px-4 text-sm text-gray-600">Avg Delay (sec)</th>
                <th className="text-left py-3 px-4 text-sm text-gray-600"></th>
              </tr>
            </thead>
            <tbody>
              {recentActivity.map((activity, idx) => (
                <tr
                  key={idx}
                  onClick={() => onNavigate('history')}
                  className={`border-b border-gray-100 hover:bg-blue-50 cursor-pointer transition-colors group ${activity.note ? 'bg-orange-50' : ''}`}
                >
                  <td className="py-3 px-4 text-sm">{activity.date}</td>
                  <td className="py-3 px-4 text-sm">
                    {activity.time}
                    {activity.note && <div className="text-xs text-orange-600 mt-1">{activity.note}</div>}
                  </td>
                  <td className="py-3 px-4 text-sm">{activity.camera}</td>
                  <td className="py-3 px-4">
                    <span className={`inline-flex items-center justify-center w-8 h-8 rounded-full text-white text-sm ${getLosColor(activity.los)}`}>
                      {activity.los}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-sm">{activity.volume} veh/hr</td>
                  <td className="py-3 px-4 text-sm">{activity.delay}</td>
                  <td className="py-3 px-4">
                    <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* LOS Color Legend - Bottom Left */}
        <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
          <h3 className="text-lg mb-4">LOS Color Legend</h3>
          <div className="space-y-3">
            {[
              { level: 'A', desc: 'Free Flow', color: 'bg-green-500' },
              { level: 'B', desc: 'Stable Flow', color: 'bg-green-400' },
              { level: 'C', desc: 'Approaching Unstable', color: 'bg-yellow-500' },
              { level: 'D', desc: 'Unstable Flow', color: 'bg-orange-500' },
              { level: 'E', desc: 'At Capacity', color: 'bg-red-500' },
              { level: 'F', desc: 'Breakdown Flow', color: 'bg-red-700' }
            ].map(item => (
              <div key={item.level} className="flex items-center gap-3">
                <span className={`w-10 h-10 rounded-full ${item.color} flex items-center justify-center text-white`}>
                  {item.level}
                </span>
                <div>
                  <p className="text-sm">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions - Bottom Right */}
        <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
          <h3 className="text-lg mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <button
              onClick={() => onNavigate('camera')}
              className="w-full flex items-center justify-between px-4 py-3 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-lg transition-all group"
            >
              <span className="text-sm">Camera Configuration</span>
              <ChevronRight className="w-5 h-5 text-blue-600 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => onNavigate('processing')}
              className="w-full flex items-center justify-between px-4 py-3 bg-purple-50 hover:bg-purple-100 border border-purple-200 rounded-lg transition-all group"
            >
              <span className="text-sm">Video Processing Status</span>
              <ChevronRight className="w-5 h-5 text-purple-600 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => onNavigate('results')}
              className="w-full flex items-center justify-between px-4 py-3 bg-green-50 hover:bg-green-100 border border-green-200 rounded-lg transition-all group"
            >
              <span className="text-sm">Results Overview</span>
              <ChevronRight className="w-5 h-5 text-green-600 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => onNavigate('history')}
              className="w-full flex items-center justify-between px-4 py-3 bg-orange-50 hover:bg-orange-100 border border-orange-200 rounded-lg transition-all group"
            >
              <span className="text-sm">History Log</span>
              <ChevronRight className="w-5 h-5 text-orange-600 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
