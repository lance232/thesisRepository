import { Clock, Download, Activity, FileText, Calendar } from 'lucide-react';
import { useState } from 'react';

export default function HistoryLog() {
  const [filterStreet, setFilterStreet] = useState<string>('all');
  const [filterPeriod, setFilterPeriod] = useState<string>('all');
  const [filterDate, setFilterDate] = useState<string>('');

  const trafficRecords = [
    {
      id: 1,
      dateTime: '2026-05-05 (4:00 PM - 5:00 PM)',
      date: '2026-05-05',
      street: 'F. Vestil Road',
      intersectionLeg: 'Merging Street',
      period: 'Afternoon Peak',
      los: 'E',
      volume: 1850,
      delay: 68,
      vcr: 1.02,
      status: 'Critical',
      partialData: false
    },
    {
      id: 13,
      dateTime: '2026-05-11 (8:00 AM - 9:00 AM)',
      date: '2026-05-11',
      street: 'F. Vestil Road',
      intersectionLeg: 'Merging Street',
      period: 'Morning Peak',
      los: 'C',
      volume: 1420,
      delay: 38,
      vcr: 0.82,
      status: 'Normal',
      partialData: true,
      note: '2/3 Cameras - Camera 2 Offline'
    },
    {
      id: 14,
      dateTime: '2026-05-11 (10:00 AM - 11:00 AM)',
      date: '2026-05-11',
      street: 'CSCR - Northbound',
      intersectionLeg: 'Northbound',
      period: 'Morning Off-Peak',
      los: 'B',
      volume: 1080,
      delay: 20,
      vcr: 0.68,
      status: 'Good',
      partialData: true,
      note: '2/3 Cameras - Camera 2 Offline'
    },
    {
      id: 15,
      dateTime: '2026-05-10 (8:00 AM - 9:00 AM)',
      date: '2026-05-10',
      street: 'F. Vestil Road',
      intersectionLeg: 'Merging Street',
      period: 'Morning Peak',
      los: 'B',
      volume: 1180,
      delay: 22,
      vcr: 0.70,
      status: 'Good',
      partialData: true,
      note: '2/3 Cameras - Camera 2 Offline'
    },
    {
      id: 2,
      dateTime: '2026-05-05 (10:00 AM - 11:00 AM)',
      date: '2026-05-05',
      street: 'CSCR - Northbound',
      intersectionLeg: 'Northbound',
      period: 'Morning Off-Peak',
      los: 'C',
      volume: 1120,
      delay: 28,
      vcr: 0.72,
      status: 'Normal',
      partialData: false
    },
    {
      id: 3,
      dateTime: '2026-05-05 (8:00 AM - 9:00 AM)',
      date: '2026-05-05',
      street: 'F. Vestil Road',
      intersectionLeg: 'Merging Street',
      period: 'Morning Peak',
      los: 'D',
      volume: 1620,
      delay: 52,
      vcr: 0.91,
      status: 'Warning',
      partialData: false
    },
    {
      id: 4,
      dateTime: '2026-05-04 (4:00 PM - 5:00 PM)',
      date: '2026-05-04',
      street: 'CSCR - Southbound',
      intersectionLeg: 'Southbound',
      period: 'Afternoon Peak',
      los: 'E',
      volume: 1780,
      delay: 61,
      vcr: 0.98,
      status: 'Critical',
      partialData: false
    },
    {
      id: 5,
      dateTime: '2026-05-04 (2:00 PM - 3:00 PM)',
      date: '2026-05-04',
      street: 'CSCR - Southbound',
      intersectionLeg: 'Southbound',
      period: 'Afternoon Off-Peak',
      los: 'C',
      volume: 1240,
      delay: 32,
      vcr: 0.78,
      status: 'Normal'
    },
    {
      id: 6,
      dateTime: '2026-05-04 (10:00 AM - 11:00 AM)',
      date: '2026-05-04',
      street: 'F. Vestil Road',
      intersectionLeg: 'Merging Street',
      period: 'Morning Off-Peak',
      los: 'B',
      volume: 980,
      delay: 18,
      vcr: 0.64,
      status: 'Good',
      partialData: false
    },
    {
      id: 7,
      dateTime: '2026-05-03 (4:00 PM - 5:00 PM)',
      date: '2026-05-03',
      street: 'CSCR - Northbound',
      intersectionLeg: 'Northbound',
      period: 'Afternoon Peak',
      los: 'D',
      volume: 1650,
      delay: 48,
      vcr: 0.89,
      status: 'Warning',
      partialData: false
    },
    {
      id: 8,
      dateTime: '2026-05-03 (8:00 AM - 9:00 AM)',
      date: '2026-05-03',
      street: 'CSCR - Northbound',
      intersectionLeg: 'Northbound',
      period: 'Morning Peak',
      los: 'C',
      volume: 1420,
      delay: 38,
      vcr: 0.82,
      status: 'Normal'
    },
    {
      id: 9,
      dateTime: '2026-05-02 (4:00 PM - 5:00 PM)',
      date: '2026-05-02',
      street: 'F. Vestil Road',
      intersectionLeg: 'Merging Street',
      period: 'Afternoon Peak',
      los: 'F',
      volume: 2010,
      delay: 92,
      vcr: 1.15,
      status: 'Critical',
      partialData: false
    },
    {
      id: 10,
      dateTime: '2026-05-02 (10:00 AM - 11:00 AM)',
      date: '2026-05-02',
      street: 'CSCR - Southbound',
      intersectionLeg: 'Southbound',
      period: 'Morning Off-Peak',
      los: 'B',
      volume: 1050,
      delay: 22,
      vcr: 0.68,
      status: 'Good',
      partialData: false
    },
    {
      id: 11,
      dateTime: '2026-05-01 (2:00 PM - 3:00 PM)',
      date: '2026-05-01',
      street: 'F. Vestil Road',
      intersectionLeg: 'Merging Street',
      period: 'Afternoon Off-Peak',
      los: 'C',
      volume: 1180,
      delay: 29,
      vcr: 0.75,
      status: 'Normal'
    },
    {
      id: 12,
      dateTime: '2026-05-01 (8:00 AM - 9:00 AM)',
      date: '2026-05-01',
      street: 'CSCR - Northbound',
      intersectionLeg: 'Northbound',
      period: 'Morning Peak',
      los: 'D',
      volume: 1580,
      delay: 45,
      vcr: 0.87,
      status: 'Warning',
      partialData: false
    }
  ];

  const recentActivities = [
    { action: 'Filtered by F. Vestil Road', time: '2 minutes ago', user: 'System' },
    { action: 'Exported logs to CSV', time: '15 minutes ago', user: 'Admin' },
    { action: 'Applied Morning Peak filter', time: '1 hour ago', user: 'System' },
    { action: 'Auto-saved filtered records', time: '2 hours ago', user: 'System' }
  ];

  const filteredRecords = trafficRecords.filter(record => {
    if (filterStreet !== 'all' && record.street !== filterStreet) return false;
    if (filterPeriod !== 'all' && record.period !== filterPeriod) return false;
    if (filterDate && record.date !== filterDate) return false;
    return true;
  });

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

  const handleExport = () => {
    // Simulate export functionality
    alert('Exporting filtered records to CSV...');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl mb-2">History Logs</h1>
        <p className="text-gray-600">Centralized repository for permanent traffic performance records</p>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center gap-3 mb-4">
          <Activity className="w-6 h-6 text-blue-600" />
          <h2 className="text-xl">Recent Activity</h2>
        </div>
        <div className="space-y-3">
          {recentActivities.map((activity, idx) => (
            <div key={idx} className="flex items-start justify-between border-b border-gray-100 pb-3">
              <div>
                <p className="text-sm">{activity.action}</p>
                <p className="text-xs text-gray-500 mt-1">{activity.user} • {activity.time}</p>
              </div>
              <Clock className="w-4 h-4 text-gray-400 mt-1" />
            </div>
          ))}
        </div>
      </div>

      {/* Traffic Records Section */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl">Traffic Records</h2>
          <button
            onClick={handleExport}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
          >
            <Download className="w-5 h-5" />
            Export
          </button>
        </div>

        {/* Filters */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div>
            <label className="block text-sm text-gray-700 mb-2">Filter by Date</label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="date"
                value={filterDate}
                onChange={(e) => setFilterDate(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm text-gray-700 mb-2">Filter by Street</label>
            <select
              value={filterStreet}
              onChange={(e) => setFilterStreet(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Streets</option>
              <option value="F. Vestil Road">F. Vestil Road</option>
              <option value="CSCR - Northbound">CSCR - Northbound</option>
              <option value="CSCR - Southbound">CSCR - Southbound</option>
            </select>
          </div>
          <div>
            <label className="block text-sm text-gray-700 mb-2">Filter by Period</label>
            <select
              value={filterPeriod}
              onChange={(e) => setFilterPeriod(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Periods</option>
              <option value="Morning Peak">Morning Peak</option>
              <option value="Morning Off-Peak">Morning Off-Peak</option>
              <option value="Afternoon Off-Peak">Afternoon Off-Peak</option>
              <option value="Afternoon Peak">Afternoon Peak</option>
            </select>
          </div>
        </div>

        {/* Records Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-100 border-b-2 border-gray-300">
                <th className="text-left py-3 px-4 text-sm">Date & Time</th>
                <th className="text-left py-3 px-4 text-sm">Street</th>
                <th className="text-left py-3 px-4 text-sm">Intersection Leg</th>
                <th className="text-left py-3 px-4 text-sm">Period</th>
                <th className="text-left py-3 px-4 text-sm">LOS</th>
                <th className="text-left py-3 px-4 text-sm">Volume</th>
                <th className="text-left py-3 px-4 text-sm">Delay</th>
                <th className="text-left py-3 px-4 text-sm">VCR</th>
              </tr>
            </thead>
            <tbody>
              {filteredRecords.map((record) => (
                <tr key={record.id} className={`border-b border-gray-100 hover:bg-gray-50 ${
                  record.status === 'Critical' ? 'bg-red-50' : record.partialData ? 'bg-orange-50' : ''
                }`}>
                  <td className="py-3 px-4 text-sm">
                    {record.dateTime}
                    {record.note && <div className="text-xs text-orange-600 mt-1">{record.note}</div>}
                  </td>
                  <td className="py-3 px-4 text-sm">{record.street}</td>
                  <td className="py-3 px-4 text-sm">{record.intersectionLeg}</td>
                  <td className="py-3 px-4 text-sm">{record.period}</td>
                  <td className="py-3 px-4">
                    <span className={`inline-flex items-center justify-center w-10 h-10 rounded-full text-white text-sm ${getLosColor(record.los)}`}>
                      {record.los}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-sm">{record.volume} veh/hr</td>
                  <td className="py-3 px-4">
                    <span className={`text-sm ${record.delay > 60 ? 'text-red-600 font-semibold' : 'text-gray-900'}`}>
                      {Math.floor(record.delay / 60)}m {record.delay % 60}s
                    </span>
                  </td>
                  <td className="py-3 px-4 text-sm">{record.vcr}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-4 text-sm text-gray-600">
          Showing {filteredRecords.length} of {trafficRecords.length} records
        </div>
      </div>

      {/* Info Footer */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
        <div className="flex items-start gap-4">
          <FileText className="w-8 h-8 text-blue-600 mt-1" />
          <div>
            <h3 className="text-lg mb-2 text-blue-900">Historical Data Usage</h3>
            <p className="text-sm text-blue-800 mb-3">
              Critical historical insights can be exported for official government documentation, infrastructure funding requests, and long-term urban planning studies.
            </p>
            <ul className="space-y-1 text-sm text-blue-700">
              <li>• Use filters to isolate specific variables (e.g., F. Vestil Road during Morning Peak)</li>
              <li>• Color-coded LOS badges prioritize attention to performance failures</li>
              <li>• Export function enables transition to external formats for official documentation</li>
              <li>• Audit trail tracks every user action for reporting purposes</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
