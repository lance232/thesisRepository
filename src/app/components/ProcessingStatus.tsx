import { Cpu, Camera, Video, GitBranch, Database, CheckCircle, Loader, AlertTriangle, Calendar } from 'lucide-react';
import { useState } from 'react';

export default function ProcessingStatus() {
  const [selectedDate, setSelectedDate] = useState<string>('2026-05-05');
  const [selectedTimePeriod, setSelectedTimePeriod] = useState<string>('all');

  const timePeriods = [
    { id: 'all', label: 'All Time Periods' },
    { id: '8am-9am', label: '8:00 AM - 9:00 AM', time: 'Morning Peak' },
    { id: '10am-11am', label: '10:00 AM - 11:00 AM', time: 'Morning Off-Peak' },
    { id: '2pm-3pm', label: '2:00 PM - 3:00 PM', time: 'Afternoon Off-Peak' },
    { id: '4pm-5pm', label: '4:00 PM - 5:00 PM', time: 'Afternoon Peak' }
  ];

  const allProcessing = [
    {
      videoID: 145,
      camera: 'Camera 3 - Northbound',
      timeFrame: 'Morning Off-Peak',
      currentStep: 'Vehicle Detection',
      progress: 45,
      vehiclesDetected: 32,
      framesProcessed: 810,
      totalFrames: 1800,
      date: '2026-05-05',
      timestamp: '10:00 AM - 11:00 AM',
      partialData: false
    },
    {
      videoID: 144,
      camera: 'Camera 1 - F. Vestil Street',
      timeFrame: 'Morning Off-Peak',
      currentStep: 'Vehicle Tracking',
      progress: 65,
      vehiclesDetected: 38,
      framesProcessed: 1170,
      totalFrames: 1800,
      date: '2026-05-05',
      timestamp: '10:00 AM - 11:00 AM',
      partialData: false
    },
    {
      videoID: 143,
      camera: 'Camera 2 - Southbound',
      timeFrame: 'Morning Off-Peak',
      currentStep: 'Frame Extraction',
      progress: 30,
      vehiclesDetected: 15,
      framesProcessed: 540,
      totalFrames: 1800,
      date: '2026-05-05',
      timestamp: '10:00 AM - 11:00 AM',
      partialData: false
    },
    {
      videoID: 152,
      camera: 'Camera 1 - F. Vestil Street',
      timeFrame: 'Morning Peak',
      currentStep: 'Completed',
      progress: 100,
      vehiclesDetected: 48,
      framesProcessed: 1800,
      totalFrames: 1800,
      date: '2026-05-11',
      timestamp: '8:00 AM - 9:00 AM',
      partialData: true,
      note: '2/3 Cameras - Camera 2 Offline'
    },
    {
      videoID: 151,
      camera: 'Camera 3 - Northbound',
      timeFrame: 'Morning Peak',
      currentStep: 'Completed',
      progress: 100,
      vehiclesDetected: 46,
      framesProcessed: 1800,
      totalFrames: 1800,
      date: '2026-05-11',
      timestamp: '8:00 AM - 9:00 AM',
      partialData: true,
      note: '2/3 Cameras - Camera 2 Offline'
    },
    {
      videoID: 150,
      camera: 'Camera 1 - F. Vestil Street',
      timeFrame: 'Morning Peak',
      currentStep: 'Completed',
      progress: 100,
      vehiclesDetected: 39,
      framesProcessed: 1800,
      totalFrames: 1800,
      date: '2026-05-10',
      timestamp: '8:00 AM - 9:00 AM',
      partialData: true,
      note: '2/3 Cameras - Camera 2 Offline'
    },
    {
      videoID: 142,
      camera: 'Camera 1 - F. Vestil Street',
      timeFrame: 'Morning Peak',
      currentStep: 'Completed',
      progress: 100,
      vehiclesDetected: 58,
      framesProcessed: 1800,
      totalFrames: 1800,
      date: '2026-05-05',
      timestamp: '8:00 AM - 9:00 AM',
      partialData: false
    },
    {
      videoID: 141,
      camera: 'Camera 2 - Southbound',
      timeFrame: 'Morning Peak',
      currentStep: 'Completed',
      progress: 100,
      vehiclesDetected: 52,
      framesProcessed: 1800,
      totalFrames: 1800,
      date: '2026-05-05',
      timestamp: '8:00 AM - 9:00 AM',
      partialData: false
    },
    {
      videoID: 140,
      camera: 'Camera 3 - Northbound',
      timeFrame: 'Morning Peak',
      currentStep: 'Completed',
      progress: 100,
      vehiclesDetected: 62,
      framesProcessed: 1800,
      totalFrames: 1800,
      date: '2026-05-05',
      timestamp: '8:00 AM - 9:00 AM',
      partialData: false
    },
    {
      videoID: 139,
      camera: 'Camera 1 - F. Vestil Street',
      timeFrame: 'Morning Peak',
      currentStep: 'Completed',
      progress: 100,
      vehiclesDetected: 55,
      framesProcessed: 1800,
      totalFrames: 1800,
      date: '2026-05-11',
      timestamp: '8:00 AM - 9:00 AM',
      partialData: true,
      note: 'Partial Analysis - Camera 2 Offline'
    },
    {
      videoID: 138,
      camera: 'Camera 3 - Northbound',
      timeFrame: 'Morning Peak',
      currentStep: 'Completed',
      progress: 100,
      vehiclesDetected: 48,
      framesProcessed: 1800,
      totalFrames: 1800,
      date: '2026-05-11',
      timestamp: '8:00 AM - 9:00 AM',
      partialData: true,
      note: 'Partial Analysis - Camera 2 Offline'
    },
    {
      videoID: 137,
      camera: 'Camera 1 - F. Vestil Street',
      timeFrame: 'Morning Peak',
      currentStep: 'Completed',
      progress: 100,
      vehiclesDetected: 42,
      framesProcessed: 1800,
      totalFrames: 1800,
      date: '2026-05-10',
      timestamp: '8:00 AM - 9:00 AM',
      partialData: true,
      note: '2/3 Cameras - Camera 2 Offline'
    }
  ];

  const activeProcessing = allProcessing.filter(p => {
    if (p.date !== selectedDate) return false;
    if (selectedTimePeriod !== 'all') {
      const periodMap: { [key: string]: string } = {
        '8am-9am': 'Morning Peak',
        '10am-11am': 'Morning Off-Peak',
        '2pm-3pm': 'Afternoon Off-Peak',
        '4pm-5pm': 'Afternoon Peak'
      };
      if (p.timeFrame !== periodMap[selectedTimePeriod]) return false;
    }
    return true;
  });


  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl mb-2">Processing Status</h1>
        <p className="text-gray-600">Monitor OpenCV video analysis pipeline and processing progress</p>
      </div>

      {/* Date and Time Period Filter */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center gap-3 mb-4">
          <Calendar className="w-5 h-5 text-gray-600" />
          <h2 className="text-lg">Filters</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-gray-700 mb-2">Select Date (Timestamp)</label>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <p className="text-xs text-gray-500 mt-2">
              {new Date(selectedDate).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </div>
          <div>
            <label className="block text-sm text-gray-700 mb-2">Filter by Time Period</label>
            <select
              value={selectedTimePeriod}
              onChange={(e) => setSelectedTimePeriod(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {timePeriods.map((period) => (
                <option key={period.id} value={period.id}>
                  {period.label}
                </option>
              ))}
            </select>
            <p className="text-xs text-gray-500 mt-2">
              {timePeriods.find(t => t.id === selectedTimePeriod)?.time || 'All periods'}
            </p>
          </div>
        </div>
      </div>

      {activeProcessing.length > 0 ? (
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h2 className="text-xl mb-4">Currently Processing Videos</h2>
          <div className="space-y-4">
            {activeProcessing.map((process) => (
              <div key={process.videoID} className={`border ${process.partialData ? 'border-orange-300 bg-orange-50' : 'border-blue-200 bg-blue-50'} rounded-lg p-4`}>
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h3 className="text-lg mb-1">Video #{process.videoID} - {process.camera}</h3>
                    <p className="text-sm text-gray-600">{process.timeFrame} • {process.timestamp}</p>
                    {process.note && <p className="text-xs text-orange-600 mt-1">{process.note}</p>}
                  </div>
                  <div className="text-right">
                    <p className={`text-2xl ${process.partialData ? 'text-orange-600' : 'text-blue-600'}`}>{process.progress}%</p>
                    <p className="text-xs text-gray-600">Complete</p>
                  </div>
                </div>

                <div className="mb-3">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-700">{process.currentStep}</span>
                    <span className="text-gray-600">{process.framesProcessed} / {process.totalFrames} frames</span>
                  </div>
                  <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${process.partialData ? 'bg-orange-500' : 'bg-blue-500'} transition-all`}
                      style={{ width: `${process.progress}%` }}
                    ></div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div className="bg-white rounded p-2">
                    <p className="text-xs text-gray-600">Vehicles Detected</p>
                    <p className="text-lg">{process.vehiclesDetected}</p>
                  </div>
                  <div className="bg-white rounded p-2">
                    <p className="text-xs text-gray-600">Frames Processed</p>
                    <p className="text-lg">{process.framesProcessed}</p>
                  </div>
                  <div className="bg-white rounded p-2">
                    <p className="text-xs text-gray-600">Total Frames</p>
                    <p className="text-lg">{process.totalFrames}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="bg-gray-50 rounded-lg border-2 border-dashed border-gray-300 p-12 text-center">
          <Cpu className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl text-gray-600 mb-2">No Processing Activity</h3>
          <p className="text-sm text-gray-500">No videos are being processed on this date</p>
        </div>
      )}

      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
        <h3 className="text-sm mb-2 text-yellow-800">Processing Notes</h3>
        <ul className="list-disc list-inside space-y-1 text-sm text-yellow-700">
          <li>Video processing requires both Camera 1 (arrival) and Camera 2 (exit) data for delay computation</li>
          <li>OpenCV tracks vehicles across frames using computer vision algorithms</li>
          <li>Average processing time: ~60 seconds per 60-minute video</li>
          <li>VCR and LOS are calculated after all vehicle data is processed</li>
        </ul>
      </div>
    </div>
  );
}
