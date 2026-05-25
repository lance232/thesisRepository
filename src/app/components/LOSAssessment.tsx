import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';
import { Filter } from 'lucide-react';
import { useState } from 'react';

export default function LOSAssessment() {
  const [selectedDate, setSelectedDate] = useState<string>('2026-04-29');
  const [selectedTimeFrame, setSelectedTimeFrame] = useState<string>('all');
  const timeFrames = [
    { id: 'all', label: 'All Time Frames', time: '' },
    { id: 'morning_peak', label: 'Morning Peak', time: '8:00 AM - 9:00 AM' },
    { id: 'morning_offpeak', label: 'Morning Off-Peak', time: '10:00 AM - 11:00 AM' },
    { id: 'afternoon_offpeak', label: 'Afternoon Off-Peak', time: '2:00 PM - 3:00 PM' },
    { id: 'afternoon_peak', label: 'Afternoon Peak', time: '4:00 PM - 5:00 PM' }
  ];

  const allLosData = [
    { time: '08:00 AM', label: 'Morning Peak', camera1: 'D', camera2: 'C', camera3: 'D', avgDelay: 32.1, volume: 1580 },
    { time: '10:00 AM', label: 'Morning Off-Peak', camera1: 'C', camera2: 'B', camera3: 'C', avgDelay: 20.3, volume: 1120 },
    { time: '02:00 PM', label: 'Afternoon Off-Peak', camera1: 'C', camera2: 'C', camera3: 'C', avgDelay: 24.5, volume: 1220 },
    { time: '04:00 PM', label: 'Afternoon Peak', camera1: 'E', camera2: 'D', camera3: 'E', avgDelay: 44.5, volume: 1780 }
  ];

  const losData = selectedTimeFrame === 'all'
    ? allLosData
    : allLosData.filter(d => d.label.toLowerCase().replace(/[- ]/g, '_') === selectedTimeFrame);

  const losToNumeric = (los: string) => {
    const mapping: { [key: string]: number } = { 'A': 1, 'B': 2, 'C': 3, 'D': 4, 'E': 5, 'F': 6 };
    return mapping[los] || 0;
  };

  const chartData = losData.map(d => ({
    time: d.time,
    'Camera 1': losToNumeric(d.camera1),
    'Camera 2': losToNumeric(d.camera2),
    'Camera 3': losToNumeric(d.camera3),
    avgDelay: d.avgDelay,
    volume: d.volume
  }));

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

  const currentLOS = {
    camera1: { label: 'Camera 1 - F. Vestil Street', los: 'D', vcr: 0.91, delay: 36.2, volume: 1365, capacity: 1500 },
    camera2: { label: 'Camera 2 - Southbound', los: 'B', vcr: 0.65, delay: 16.5, volume: 980, capacity: 1508 },
    camera3: { label: 'Camera 3 - Northbound', los: 'C', vcr: 0.82, delay: 24.8, volume: 1240, capacity: 1512 }
  };

  const losDefinitions = [
    { level: 'A', desc: 'Free Flow', delay: '≤10s', vcr: '≤0.60', color: 'bg-green-500' },
    { level: 'B', desc: 'Stable Flow', delay: '10-20s', vcr: '0.60-0.70', color: 'bg-green-400' },
    { level: 'C', desc: 'Stable Flow', delay: '20-35s', vcr: '0.70-0.80', color: 'bg-yellow-500' },
    { level: 'D', desc: 'Approaching Unstable', delay: '35-55s', vcr: '0.80-0.90', color: 'bg-orange-500' },
    { level: 'E', desc: 'Unstable Flow', delay: '55-80s', vcr: '0.90-1.00', color: 'bg-red-500' },
    { level: 'F', desc: 'Forced Flow', delay: '>80s', vcr: '>1.00', color: 'bg-red-700' }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl mb-2">Level of Service (LOS) Assessment</h1>
        <p className="text-gray-600">Analyze traffic flow quality and performance metrics</p>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
        <div className="flex items-center gap-3 mb-4">
          <Filter className="w-5 h-5 text-gray-600" />
          <h2 className="text-lg">Filters</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm text-gray-700 mb-2">Select Date</label>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm text-gray-700 mb-2">Filter by Time Frame (Basis for Analysis)</label>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            {timeFrames.map((frame) => (
              <button
                key={frame.id}
                onClick={() => setSelectedTimeFrame(frame.id)}
                className={`p-3 rounded-lg border-2 transition-all text-left ${
                  selectedTimeFrame === frame.id
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-blue-300'
                }`}
              >
                <p className="text-sm mb-1">{frame.label}</p>
                {frame.time && <p className="text-xs text-gray-500">{frame.time}</p>}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {Object.values(currentLOS).map((camera, idx) => (
          <div key={idx} className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-sm text-gray-600 mb-3">{camera.label}</h3>
            <div className="flex items-center gap-4 mb-4">
              <div className={`w-16 h-16 rounded-full ${getLosColor(camera.los)} flex items-center justify-center text-white text-2xl`}>
                {camera.los}
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-600">Current LOS</p>
                <p className="text-xl">Level {camera.los}</p>
              </div>
            </div>
            <div className="space-y-3 border-t border-gray-200 pt-4">
              <div className="bg-yellow-50 rounded p-3 border border-yellow-200">
                <p className="text-xs text-yellow-700 mb-2">VCR Calculation</p>
                <div className="text-sm space-y-1">
                  <p className="text-gray-700">VCR = Volume ÷ Capacity</p>
                  <p className="text-blue-700">VCR = {camera.volume} ÷ {camera.capacity}</p>
                  <p className="text-lg">{camera.vcr}</p>
                </div>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Avg Delay:</span>
                <span className="">{camera.delay}s</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Volume:</span>
                <span className="">{camera.volume} veh/hr</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Capacity:</span>
                <span className="">{camera.capacity} veh/hr</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl">LOS Trend by Standard Time Frames</h2>
          {selectedTimeFrame !== 'all' && (
            <span className="px-3 py-1 bg-blue-100 text-blue-700 text-sm rounded-full">
              {timeFrames.find(t => t.id === selectedTimeFrame)?.label}
            </span>
          )}
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="time" />
            <YAxis domain={[0, 6]} ticks={[1, 2, 3, 4, 5, 6]} />
            <Tooltip
              formatter={(value: number) => {
                const losMap = ['', 'A', 'B', 'C', 'D', 'E', 'F'];
                return losMap[value];
              }}
            />
            <Legend />
            <Line type="monotone" dataKey="Camera 1" stroke="#3b82f6" strokeWidth={2} />
            <Line type="monotone" dataKey="Camera 2" stroke="#10b981" strokeWidth={2} />
            <Line type="monotone" dataKey="Camera 3" stroke="#f59e0b" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
        <p className="text-xs text-gray-500 mt-2 text-center">Y-axis: 1=A, 2=B, 3=C, 4=D, 5=E, 6=F</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h2 className="text-xl mb-4">Average Delay Trend</h2>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="time" />
              <YAxis label={{ value: 'Delay (seconds)', angle: -90, position: 'insideLeft' }} />
              <Tooltip />
              <Bar dataKey="avgDelay" fill="#8b5cf6" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h2 className="text-xl mb-4">Traffic Volume Trend</h2>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="time" />
              <YAxis label={{ value: 'Volume (veh/hr)', angle: -90, position: 'insideLeft' }} />
              <Tooltip />
              <Bar dataKey="volume" fill="#06b6d4" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h2 className="text-xl mb-4">LOS Definitions & Criteria</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-sm text-gray-600">Level</th>
                <th className="text-left py-3 px-4 text-sm text-gray-600">Description</th>
                <th className="text-left py-3 px-4 text-sm text-gray-600">Control Delay</th>
                <th className="text-left py-3 px-4 text-sm text-gray-600">V/C Ratio</th>
                <th className="text-left py-3 px-4 text-sm text-gray-600">Indicator</th>
              </tr>
            </thead>
            <tbody>
              {losDefinitions.map((los) => (
                <tr key={los.level} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4">
                    <span className={`inline-flex items-center justify-center w-10 h-10 rounded-full text-white ${los.color}`}>
                      {los.level}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-sm">{los.desc}</td>
                  <td className="py-3 px-4 text-sm">{los.delay}</td>
                  <td className="py-3 px-4 text-sm">{los.vcr}</td>
                  <td className="py-3 px-4">
                    <div className={`w-full h-3 rounded ${los.color}`}></div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
