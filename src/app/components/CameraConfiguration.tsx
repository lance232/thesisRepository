import { Camera, MapPin, CheckCircle, XCircle, PlayCircle, Clock, AlertCircle, Calendar } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function CameraConfiguration() {
  const [selectedDate, setSelectedDate] = useState<string>('2026-05-05');
  const [cameras, setCameras] = useState([
    {
      cameraID: 1,
      label: 'Camera 1 - F. Vestil Street',
      location: 'F. Vestil Road Merging Approach',
      role: 'Monitors vehicles from F. Vestil street entering the T-intersection',
      coverage: 'Merging street approach lanes',
      status: 'verified',
      resolution: '1280x720',
      frameRate: 30,
      ssim: 0.85,
      angle: 45.0,
      distance: 25.5
    },
    {
      cameraID: 2,
      label: 'Camera 2 - Southbound',
      location: 'CSCR Southbound Approach',
      role: 'Captures southbound traffic flow from CSCR as it approaches the intersection',
      coverage: 'Southbound approach lanes',
      status: 'verified',
      resolution: '1280x720',
      frameRate: 30,
      ssim: 0.82,
      angle: 50.0,
      distance: 28.0
    },
    {
      cameraID: 3,
      label: 'Camera 3 - Northbound',
      location: 'CSCR Northbound Approach',
      role: 'Tracks vehicles approaching from northbound CSCR before entering intersection',
      coverage: 'Northbound approach lanes',
      status: 'verified',
      resolution: '1280x720',
      frameRate: 30,
      ssim: 0.88,
      angle: 60.0,
      distance: 30.0
    }
  ]);

  // Update camera status based on selected date
  useEffect(() => {
    if (selectedDate === '2026-05-10' || selectedDate === '2026-05-11') {
      // May 10 & May 11: Camera 2 offline, Cameras 1 & 3 active
      setCameras(prev => prev.map(cam => ({
        ...cam,
        status: cam.cameraID === 2 ? 'not connected' : 'verified',
        resolution: cam.cameraID === 2 ? 'Not Detected' : '1280x720',
        frameRate: cam.cameraID === 2 ? 0 : 30,
        ssim: cam.cameraID === 2 ? 0 : (cam.cameraID === 1 ? 0.85 : 0.88)
      })));
    } else {
      // All other dates: All cameras verified
      setCameras(prev => prev.map(cam => ({
        ...cam,
        status: 'verified',
        resolution: '1280x720',
        frameRate: 30,
        ssim: cam.cameraID === 1 ? 0.85 : cam.cameraID === 2 ? 0.82 : 0.88
      })));
    }
  }, [selectedDate]);

  const [isRecording, setIsRecording] = useState(false);
  const [recordingDuration, setRecordingDuration] = useState(0);
  const [currentTimePeriod] = useState({
    time: '4:00 PM - 5:00 PM',
    period: 'Afternoon Peak'
  });

  // Check if all cameras are verified
  const allCamerasVerified = cameras.every(cam => cam.status === 'verified');

  // Check if at least 2 cameras are active (can record with 2/3 cameras)
  const canRecord = cameras.filter(cam => cam.status === 'verified').length >= 2;

  // Automatically start recording when at least 2 cameras are verified
  useEffect(() => {
    if (canRecord && !isRecording) {
      setIsRecording(true);
      setRecordingDuration(0);
    } else if (!canRecord && isRecording) {
      setIsRecording(false);
      setRecordingDuration(0);
    }
  }, [canRecord]);

  // Recording timer
  useEffect(() => {
    if (!isRecording) return;

    const timer = setInterval(() => {
      setRecordingDuration(prev => {
        if (prev >= 3600) { // 1 hour = 3600 seconds
          clearInterval(timer);
          setIsRecording(false);
          return 0;
        }
        return prev + 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isRecording]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getStatusBadge = (status: string) => {
    if (status === 'verified') {
      return (
        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm bg-green-100 text-green-800 border-2 border-green-500">
          <CheckCircle className="w-5 h-5" />
          Verified
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm bg-red-100 text-red-800 border-2 border-red-500">
        <XCircle className="w-5 h-5" />
        Not Connected
      </span>
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl mb-2">Video Processing</h1>
        <p className="text-gray-600">Intake gateway for visual data validation and recording control</p>
      </div>

      {/* Date Filter */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center gap-3 mb-4">
          <Calendar className="w-5 h-5 text-gray-600" />
          <h2 className="text-lg">Filter by Date</h2>
        </div>
        <div>
          <label className="block text-sm text-gray-700 mb-2">Select Date (Timestamp)</label>
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <p className="text-xs text-gray-500 mt-2">
            Showing camera status for: {new Date(selectedDate).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>
      </div>

      {/* Camera Validation Grid */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center gap-3 mb-6">
          <Camera className="w-6 h-6 text-blue-600" />
          <h2 className="text-2xl">Camera Validation Grid</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cameras.map((camera) => (
            <div key={camera.cameraID} className={`rounded-lg border-2 p-6 ${
              camera.status === 'verified'
                ? 'border-green-500 bg-green-50'
                : 'border-red-500 bg-red-50'
            }`}>
              <div className="flex items-start justify-between mb-4">
                <div className="bg-blue-100 p-3 rounded-lg">
                  <Camera className="w-8 h-8 text-blue-600" />
                </div>
                {getStatusBadge(camera.status)}
              </div>

              <h3 className="text-lg mb-2">{camera.label}</h3>
              <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
                <MapPin className="w-4 h-4" />
                <span>{camera.location}</span>
              </div>

              {/* Camera Feed Placeholder */}
              <div className={`${camera.status === 'verified' ? 'bg-gray-900' : 'bg-gray-500'} rounded-lg aspect-video mb-4 flex items-center justify-center ${camera.status !== 'verified' ? 'opacity-50' : ''}`}>
                <div className="text-center text-white">
                  <Camera className="w-12 h-12 mx-auto mb-2 opacity-50" />
                  <p className="text-sm opacity-75">{camera.status === 'verified' ? 'Live Feed Active' : 'No Feed Available'}</p>
                </div>
              </div>

              <div className="space-y-3">
                <div className={`${camera.status === 'verified' ? 'bg-gray-50' : 'bg-gray-200 opacity-75'} rounded p-3 border border-gray-300`}>
                  <p className="text-xs text-gray-700 mb-2">{camera.status === 'verified' ? 'PASS CRITERIA CHECK' : 'CAMERA STATUS'}</p>
                  <div className="space-y-1 text-xs">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Resolution:</span>
                      <span className={camera.resolution === '1280x720' ? 'text-green-700' : 'text-red-700'}>
                        {camera.resolution} {camera.resolution === '1280x720' ? '✓' : camera.status === 'verified' ? '✗' : ''}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">FPS:</span>
                      <span className={camera.frameRate >= 30 ? 'text-green-700' : 'text-red-700'}>
                        {camera.status === 'verified' ? `${camera.frameRate} fps` : 'N/A'} {camera.frameRate >= 30 ? '✓' : camera.status === 'verified' ? '✗' : ''}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Clarity (SSIM):</span>
                      <span className={camera.ssim >= 0.80 ? 'text-green-700' : 'text-red-700'}>
                        {camera.status === 'verified' ? camera.ssim.toFixed(2) : 'N/A'} {camera.ssim >= 0.80 ? '✓' : camera.status === 'verified' ? '✗' : ''}
                      </span>
                    </div>
                  </div>
                </div>
                <p className="text-xs text-gray-500 text-center">{camera.status === 'verified' ? '720p (HD) Quality' : 'Camera Offline'}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Camera Offline Warning */}
      {!allCamerasVerified && (
        <div className="bg-orange-50 border-2 border-orange-400 rounded-lg p-6">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-6 h-6 text-orange-600 flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-lg text-orange-900 mb-2">Partial Camera Coverage Detected</h3>
              {(selectedDate === '2026-05-10' || selectedDate === '2026-05-11') && (
                <p className="text-sm text-orange-800">
                  2 of 3 cameras active. Camera 2 (CSCR Southbound) offline. Partial traffic analysis will be generated.
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Verification Status Banner */}
      {allCamerasVerified && (
        <div className="bg-green-50 border-2 border-green-500 rounded-lg p-6 flex items-center gap-3">
          <CheckCircle className="w-8 h-8 text-green-600" />
          <p className="text-lg text-green-800">
            ✓ All cameras verified. Total T-intersection coverage confirmed. Recording automatically initiated.
          </p>
        </div>
      )}

      {/* Partial Coverage Recording Banner */}
      {!allCamerasVerified && canRecord && (
        <div className="bg-blue-50 border-2 border-blue-500 rounded-lg p-6 flex items-center gap-3">
          <CheckCircle className="w-8 h-8 text-blue-600" />
          <p className="text-lg text-blue-800">
            ✓ Sufficient cameras active (2/3). Partial T-intersection coverage. Recording automatically initiated.
          </p>
        </div>
      )}

      {/* Recording Control Section */}
      <div className={`rounded-lg border-2 p-6 ${
        canRecord
          ? 'bg-white border-blue-500'
          : 'bg-gray-100 border-gray-300'
      }`}>
        <div className="flex items-center gap-3 mb-6">
          <PlayCircle className={`w-8 h-8 ${canRecord ? 'text-blue-600' : 'text-gray-400'}`} />
          <div>
            <h2 className="text-2xl">Recording Control</h2>
            <p className="text-sm text-gray-600">Standardized 1-hour recording block for traffic analysis</p>
          </div>
        </div>

        {!canRecord && (
          <div className="bg-yellow-50 border border-yellow-300 rounded-lg p-4 mb-6 flex items-center gap-3">
            <AlertCircle className="w-6 h-6 text-yellow-600" />
            <p className="text-yellow-800">
              Recording controls disabled. At least 2 cameras must be verified before starting data collection.
            </p>
          </div>
        )}

        {canRecord && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                <p className="text-sm text-blue-700 mb-2">Recording Duration</p>
                <div className="flex items-center gap-2">
                  <Clock className="w-6 h-6 text-blue-600" />
                  <p className="text-3xl text-blue-900">1 Hour</p>
                </div>
                <p className="text-xs text-blue-600 mt-2">Fixed timeframe for consistency</p>
              </div>

              <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
                <p className="text-sm text-purple-700 mb-2">Data Output</p>
                <p className="text-2xl text-purple-900">Hourly Volumes</p>
                <p className="text-xs text-purple-600 mt-2">Baseline for LOS metrics</p>
              </div>

              <div className="bg-green-50 rounded-lg p-4 border border-green-200">
                <p className="text-sm text-green-700 mb-2">Active Cameras</p>
                <p className="text-3xl text-green-900">{cameras.length}/{cameras.length}</p>
                <p className="text-xs text-green-600 mt-2">All feeds operational</p>
              </div>
            </div>

            <div className="bg-red-50 border-2 border-red-500 rounded-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 bg-red-500 rounded-full animate-pulse"></div>
                  <div>
                    <span className="text-xl text-red-900 block">Recording in Progress (Auto-Started)</span>
                    <span className="text-sm text-red-700">
                      {currentTimePeriod.time} • {currentTimePeriod.period}
                    </span>
                  </div>
                </div>
                <div className="text-3xl text-red-900 font-mono">
                  {formatTime(recordingDuration)} / 60:00
                </div>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                <div
                  className="bg-red-500 h-full transition-all"
                  style={{ width: `${(recordingDuration / 3600) * 100}%` }}
                ></div>
              </div>
              <p className="text-sm text-red-700 mt-3 text-center">
                Recording automatically initiated upon camera verification
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Status Notification */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-blue-300 rounded-lg p-6">
        <div className="flex items-start gap-4">
          <AlertCircle className="w-8 h-8 text-blue-600 mt-1" />
          <div>
            <h3 className="text-lg mb-2 text-blue-900">Automated Pipeline Status</h3>
            <p className="text-blue-800 mb-3">
              Once the 1-hour recording concludes, the system automatically transitions the captured data to the next stages:
            </p>
            <ul className="space-y-2 text-sm text-blue-700">
              <li className="flex items-center gap-2">
                <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                <span><strong>Processing Status:</strong> Real-time video analysis using OpenCV for vehicle tracking and delay computation</span>
              </li>
              <li className="flex items-center gap-2">
                <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                <span><strong>History Logs:</strong> Long-term archiving and retrieval for traffic pattern analysis</span>
              </li>
              <li className="flex items-center gap-2">
                <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                <span><strong>Results Overview:</strong> Automatic generation of LOS metrics and traffic performance reports</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
