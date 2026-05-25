import { Video, Clock, Calendar, Play, Download, CheckCircle, AlertCircle, Filter } from 'lucide-react';
import { useState } from 'react';

export default function VideoManagement() {
  const [selectedTimeFrame, setSelectedTimeFrame] = useState<string>('all');
  const [selectedDate, setSelectedDate] = useState<string>('2026-04-29');

  const videos = [
    {
      videoID: 145,
      cameraID: 1,
      cameraLabel: 'Camera 1 - North',
      filePath: '/videos/cam1_morning_peak_20260429.mp4',
      startTime: '2026-04-29 08:00:00',
      endTime: '2026-04-29 09:00:00',
      uploadDate: '2026-04-29 09:05:23',
      timeFrame: 'Morning Peak',
      duration: '60:00',
      status: 'processed',
      recordsGenerated: 52
    },
    {
      videoID: 144,
      cameraID: 2,
      cameraLabel: 'Camera 2 - South',
      filePath: '/videos/cam2_morning_peak_20260429.mp4',
      startTime: '2026-04-29 08:00:00',
      endTime: '2026-04-29 09:00:00',
      uploadDate: '2026-04-29 09:04:18',
      timeFrame: 'Morning Peak',
      duration: '60:00',
      status: 'processed',
      recordsGenerated: 41
    },
    {
      videoID: 143,
      cameraID: 3,
      cameraLabel: 'Camera 3 - West',
      filePath: '/videos/cam3_morning_offpeak_20260429.mp4',
      startTime: '2026-04-29 10:00:00',
      endTime: '2026-04-29 11:00:00',
      uploadDate: '2026-04-29 11:03:45',
      timeFrame: 'Morning Off-Peak',
      duration: '60:00',
      status: 'processed',
      recordsGenerated: 38
    },
    {
      videoID: 142,
      cameraID: 1,
      cameraLabel: 'Camera 1 - North',
      filePath: '/videos/cam1_afternoon_peak_20260429.mp4',
      startTime: '2026-04-29 16:00:00',
      endTime: '2026-04-29 17:00:00',
      uploadDate: '2026-04-29 17:06:12',
      timeFrame: 'Afternoon Peak',
      duration: '60:00',
      status: 'processing',
      recordsGenerated: 0
    },
    {
      videoID: 141,
      cameraID: 2,
      cameraLabel: 'Camera 2 - South',
      filePath: '/videos/cam2_afternoon_peak_20260429.mp4',
      startTime: '2026-04-29 16:00:00',
      endTime: '2026-04-29 17:00:00',
      uploadDate: '2026-04-29 17:05:33',
      timeFrame: 'Afternoon Peak',
      duration: '60:00',
      status: 'processing',
      recordsGenerated: 0
    },
    {
      videoID: 140,
      cameraID: 3,
      cameraLabel: 'Camera 3 - West',
      filePath: '/videos/cam3_evening_offpeak_20260429.mp4',
      startTime: '2026-04-29 20:00:00',
      endTime: '2026-04-29 21:00:00',
      uploadDate: '2026-04-29 21:02:55',
      timeFrame: 'Evening Off-Peak',
      duration: '60:00',
      status: 'queued',
      recordsGenerated: 0
    }
  ];

  const timeFrames = [
    { id: 'all', label: 'All Time Frames', time: '' },
    { id: 'morning_peak', label: 'Morning Peak', time: '8:00 AM - 9:00 AM' },
    { id: 'morning_offpeak', label: 'Morning Off-Peak', time: '10:00 AM - 11:00 AM' },
    { id: 'afternoon_offpeak', label: 'Afternoon Off-Peak', time: '2:00 PM - 3:00 PM' },
    { id: 'afternoon_peak', label: 'Afternoon Peak', time: '4:00 PM - 5:00 PM' }
  ];

  const filteredVideos = selectedTimeFrame === 'all'
    ? videos
    : videos.filter(v => v.timeFrame.toLowerCase().replace(/[- ]/g, '_') === selectedTimeFrame);

  const getStatusBadge = (status: string) => {
    const styles = {
      processed: { bg: 'bg-green-100', text: 'text-green-800', icon: CheckCircle },
      processing: { bg: 'bg-blue-100', text: 'text-blue-800', icon: AlertCircle },
      queued: { bg: 'bg-gray-100', text: 'text-gray-800', icon: Clock }
    };
    const style = styles[status as keyof typeof styles];
    const Icon = style.icon;

    return (
      <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm ${style.bg} ${style.text}`}>
        <Icon className="w-4 h-4" />
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  const stats = {
    total: videos.length,
    processed: videos.filter(v => v.status === 'processed').length,
    processing: videos.filter(v => v.status === 'processing').length,
    queued: videos.filter(v => v.status === 'queued').length
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl mb-2">Video Management</h1>
        <p className="text-gray-600">Manage and monitor recorded traffic videos from all cameras</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <p className="text-sm text-gray-600 mb-1">Total Videos</p>
          <p className="text-3xl">{stats.total}</p>
        </div>
        <div className="bg-green-50 rounded-lg border border-green-200 p-4">
          <p className="text-sm text-green-700 mb-1">Processed</p>
          <p className="text-3xl text-green-700">{stats.processed}</p>
        </div>
        <div className="bg-blue-50 rounded-lg border border-blue-200 p-4">
          <p className="text-sm text-blue-700 mb-1">Processing</p>
          <p className="text-3xl text-blue-700">{stats.processing}</p>
        </div>
        <div className="bg-gray-50 rounded-lg border border-gray-200 p-4">
          <p className="text-sm text-gray-700 mb-1">Queued</p>
          <p className="text-3xl text-gray-700">{stats.queued}</p>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center gap-3 mb-4">
          <Filter className="w-5 h-5 text-gray-600" />
          <h2 className="text-lg">Filters</h2>
        </div>

        <div className="mb-6">
          <label className="block text-sm text-gray-700 mb-2">Select Date</label>
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="w-full md:w-64 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm text-gray-700 mb-2">Filter by Time Frame</label>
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

      <div className="space-y-4">
        {filteredVideos.map((video) => (
          <div key={video.videoID} className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-start gap-4">
                <div className="bg-purple-100 p-3 rounded-lg">
                  <Video className="w-8 h-8 text-purple-600" />
                </div>
                <div>
                  <h3 className="text-lg mb-1">Video #{video.videoID} - {video.cameraLabel}</h3>
                  <p className="text-sm text-gray-600 mb-2">{video.filePath}</p>
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      Duration: {video.duration}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      Uploaded: {video.uploadDate}
                    </span>
                  </div>
                </div>
              </div>
              {getStatusBadge(video.status)}
            </div>

            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 bg-gray-50 rounded-lg p-4">
              <div>
                <p className="text-xs text-gray-600 mb-1">Time Frame</p>
                <p className="text-sm">{video.timeFrame}</p>
              </div>
              <div>
                <p className="text-xs text-gray-600 mb-1">Start Time</p>
                <p className="text-sm">{video.startTime.split(' ')[1]}</p>
              </div>
              <div>
                <p className="text-xs text-gray-600 mb-1">End Time</p>
                <p className="text-sm">{video.endTime.split(' ')[1]}</p>
              </div>
              <div>
                <p className="text-xs text-gray-600 mb-1">Records Generated</p>
                <p className="text-sm">{video.recordsGenerated}</p>
              </div>
              <div>
                <p className="text-xs text-gray-600 mb-1">Camera ID</p>
                <p className="text-sm">{video.cameraID}</p>
              </div>
            </div>

            {video.status === 'processed' && (
              <div className="flex gap-2 mt-4">
                <button className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors">
                  <Play className="w-4 h-4" />
                  <span className="text-sm">View Video</span>
                </button>
                <button className="flex items-center gap-2 px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors">
                  <Download className="w-4 h-4" />
                  <span className="text-sm">Download</span>
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h3 className="text-sm mb-2 text-blue-800">Standard Recording Time Frames</h3>
        <ul className="list-disc list-inside space-y-1 text-sm text-blue-700">
          <li><strong>Morning Peak:</strong> 8:00 AM - 9:00 AM (High traffic volume expected)</li>
          <li><strong>Morning Off-Peak:</strong> 10:00 AM - 11:00 AM (Moderate traffic volume)</li>
          <li><strong>Afternoon Off-Peak:</strong> 2:00 PM - 3:00 PM (Moderate traffic volume)</li>
          <li><strong>Afternoon Peak:</strong> 4:00 PM - 5:00 PM (Highest traffic volume expected)</li>
        </ul>
        <p className="text-xs text-blue-600 mt-3">These time frames are the basis for all traffic analysis graphs and reports.</p>
      </div>
    </div>
  );
}
