import { ArrowRight, MapPin, FileText, Video, BarChart, Clock, TrendingUp, AlertCircle, Target, Lightbulb } from 'lucide-react';

type TabType = 'dashboard' | 'video' | 'processing' | 'threshold' | 'camera' | 'los' | 'results' | 'history';

interface SystemOverviewProps {
  onNavigate: (tab: TabType) => void;
}

export default function SystemOverview({ onNavigate }: SystemOverviewProps) {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl mb-2">System Overview</h1>
        <p className="text-gray-600">Complete operational logic of the Traffic Performance Management System</p>
      </div>

      {/* Inputs Section */}
      <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg border-2 border-blue-300 p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-blue-500 text-white p-3 rounded-lg">
            <FileText className="w-6 h-6" />
          </div>
          <h2 className="text-2xl text-blue-900">Inputs</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button
            onClick={() => onNavigate('camera')}
            className="bg-white rounded-lg border-2 border-blue-200 p-4 hover:border-blue-500 hover:shadow-lg transition-all text-left group"
          >
            <div className="flex items-start justify-between mb-3">
              <MapPin className="w-8 h-8 text-blue-600" />
              <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
            </div>
            <h3 className="text-lg mb-2">T-Intersection</h3>
            <p className="text-sm text-gray-600">Focus on T-intersection road with minor merging road</p>
          </button>

          <button
            onClick={() => onNavigate('camera')}
            className="bg-white rounded-lg border-2 border-blue-200 p-4 hover:border-blue-500 hover:shadow-lg transition-all text-left group"
          >
            <div className="flex items-start justify-between mb-3">
              <FileText className="w-8 h-8 text-blue-600" />
              <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
            </div>
            <h3 className="text-lg mb-2">Street Name</h3>
            <p className="text-sm text-gray-600">Identifies the specific roadway or segment for data recording and reporting</p>
          </button>

          <button
            onClick={() => onNavigate('video')}
            className="bg-white rounded-lg border-2 border-blue-200 p-4 hover:border-blue-500 hover:shadow-lg transition-all text-left group"
          >
            <div className="flex items-start justify-between mb-3">
              <Video className="w-8 h-8 text-blue-600" />
              <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
            </div>
            <h3 className="text-lg mb-2">Traffic Video Recording</h3>
            <p className="text-sm text-gray-600">Captures video data for vehicle detection and traffic analysis</p>
          </button>
        </div>
      </div>

      {/* Operations Section */}
      <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border-2 border-purple-300 p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-purple-500 text-white p-3 rounded-lg">
            <Video className="w-6 h-6" />
          </div>
          <h2 className="text-2xl text-purple-900">Operations</h2>
        </div>

        <button
          onClick={() => onNavigate('processing')}
          className="w-full bg-white rounded-lg border-2 border-purple-200 p-6 hover:border-purple-500 hover:shadow-lg transition-all text-left group"
        >
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-3">
                <Video className="w-10 h-10 text-purple-600" />
                <h3 className="text-xl">Recording of Vehicle Traffic on Specific Streets</h3>
              </div>
              <p className="text-gray-600">Utilizes video recordings to monitor vehicle movement and support intersection performance analysis</p>
            </div>
            <ArrowRight className="w-6 h-6 text-gray-400 group-hover:text-purple-600 group-hover:translate-x-2 transition-all ml-4" />
          </div>
        </button>
      </div>

      {/* Outputs Section */}
      <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border-2 border-green-300 p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-green-500 text-white p-3 rounded-lg">
            <BarChart className="w-6 h-6" />
          </div>
          <h2 className="text-2xl text-green-900">Outputs</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <button
            onClick={() => onNavigate('results')}
            className="bg-white rounded-lg border-2 border-green-200 p-4 hover:border-green-500 hover:shadow-lg transition-all text-left group"
          >
            <div className="flex items-start justify-between mb-3">
              <BarChart className="w-8 h-8 text-green-600" />
              <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-green-600 group-hover:translate-x-1 transition-all" />
            </div>
            <h3 className="text-lg mb-2">Traffic Volume Visualization</h3>
            <p className="text-sm text-gray-600">Displays the number of vehicles passing through different sections over time</p>
          </button>

          <button
            onClick={() => onNavigate('results')}
            className="bg-white rounded-lg border-2 border-green-200 p-4 hover:border-green-500 hover:shadow-lg transition-all text-left group"
          >
            <div className="flex items-start justify-between mb-3">
              <Clock className="w-8 h-8 text-green-600" />
              <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-green-600 group-hover:translate-x-1 transition-all" />
            </div>
            <h3 className="text-lg mb-2">Vehicle Delay Analysis</h3>
            <p className="text-sm text-gray-600">Shows average waiting or slowing time across the intersections</p>
          </button>

          <button
            onClick={() => onNavigate('los')}
            className="bg-white rounded-lg border-2 border-green-200 p-4 hover:border-green-500 hover:shadow-lg transition-all text-left group"
          >
            <div className="flex items-start justify-between mb-3">
              <TrendingUp className="w-8 h-8 text-green-600" />
              <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-green-600 group-hover:translate-x-1 transition-all" />
            </div>
            <h3 className="text-lg mb-2">Level of Service (LOS) Results</h3>
            <p className="text-sm text-gray-600">Evaluates intersection performance and classifies operation efficiency</p>
          </button>

          <button
            onClick={() => onNavigate('history')}
            className="bg-white rounded-lg border-2 border-green-200 p-4 hover:border-green-500 hover:shadow-lg transition-all text-left group"
          >
            <div className="flex items-start justify-between mb-3">
              <FileText className="w-8 h-8 text-green-600" />
              <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-green-600 group-hover:translate-x-1 transition-all" />
            </div>
            <h3 className="text-lg mb-2">Generated Reports</h3>
            <p className="text-sm text-gray-600">Shows the summary and history report of the performance of the intersection</p>
          </button>
        </div>
      </div>

      {/* Effects Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Immediate Effects */}
        <div className="bg-gradient-to-b from-orange-50 to-orange-100 rounded-lg border-2 border-orange-300 p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-orange-500 text-white p-2 rounded-lg">
              <AlertCircle className="w-5 h-5" />
            </div>
            <h3 className="text-lg text-orange-900">Immediate Effects</h3>
          </div>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2">
              <div className="w-2 h-2 rounded-full bg-orange-500 mt-1.5"></div>
              <span>Traffic volume, vehicle delay, and LOS monitoring</span>
            </li>
            <li className="flex items-start gap-2">
              <div className="w-2 h-2 rounded-full bg-orange-500 mt-1.5"></div>
              <span>Identifies congestion points</span>
            </li>
            <li className="flex items-start gap-2">
              <div className="w-2 h-2 rounded-full bg-orange-500 mt-1.5"></div>
              <span>Supports immediate traffic control actions</span>
            </li>
            <li className="flex items-start gap-2">
              <div className="w-2 h-2 rounded-full bg-orange-500 mt-1.5"></div>
              <span>Performance assessment of the intersection</span>
            </li>
          </ul>
        </div>

        {/* Intermediate Effects */}
        <div className="bg-gradient-to-b from-yellow-50 to-yellow-100 rounded-lg border-2 border-yellow-300 p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-yellow-500 text-white p-2 rounded-lg">
              <Target className="w-5 h-5" />
            </div>
            <h3 className="text-lg text-yellow-900">Intermediate Effects</h3>
          </div>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2">
              <div className="w-2 h-2 rounded-full bg-yellow-500 mt-1.5"></div>
              <span>Evaluates V/C ratios and predicts delays</span>
            </li>
            <li className="flex items-start gap-2">
              <div className="w-2 h-2 rounded-full bg-yellow-500 mt-1.5"></div>
              <span>Guides short-term traffic management strategies</span>
            </li>
          </ul>
        </div>

        {/* Long-Term Effects */}
        <div className="bg-gradient-to-b from-indigo-50 to-indigo-100 rounded-lg border-2 border-indigo-300 p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-indigo-500 text-white p-2 rounded-lg">
              <Lightbulb className="w-5 h-5" />
            </div>
            <h3 className="text-lg text-indigo-900">Long-Term Effects</h3>
          </div>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2">
              <div className="w-2 h-2 rounded-full bg-indigo-500 mt-1.5"></div>
              <span>Informs intersection design and traffic control improvements</span>
            </li>
            <li className="flex items-start gap-2">
              <div className="w-2 h-2 rounded-full bg-indigo-500 mt-1.5"></div>
              <span>Enables optimized progressive signal control</span>
            </li>
            <li className="flex items-start gap-2">
              <div className="w-2 h-2 rounded-full bg-indigo-500 mt-1.5"></div>
              <span>Enhances overall traffic flow and safety</span>
            </li>
            <li className="flex items-start gap-2">
              <div className="w-2 h-2 rounded-full bg-indigo-500 mt-1.5"></div>
              <span>Record the Performance assessment of the intersection</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="bg-gradient-to-r from-gray-50 to-gray-100 border-2 border-gray-300 rounded-lg p-6">
        <h3 className="text-lg mb-3 text-gray-800">Proposed Operational Logic of the System</h3>
        <p className="text-gray-700 mb-4">
          The Traffic Performance Management System at SM Seaside Merging T-Intersection monitors and analyzes traffic conditions through a comprehensive workflow: capturing video data from the intersection, processing vehicle movements, and generating actionable insights that support immediate traffic control, guide management strategies, and inform long-term infrastructure improvements.
        </p>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-blue-500"></div>
            <span>Inputs</span>
          </div>
          <ArrowRight className="w-4 h-4" />
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-purple-500"></div>
            <span>Operations</span>
          </div>
          <ArrowRight className="w-4 h-4" />
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
            <span>Outputs</span>
          </div>
          <ArrowRight className="w-4 h-4" />
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-orange-500"></div>
            <span>Effects</span>
          </div>
        </div>
      </div>
    </div>
  );
}
