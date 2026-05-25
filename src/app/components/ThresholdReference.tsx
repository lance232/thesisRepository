import { BookOpen, Lock, AlertCircle, TrendingUp, Activity } from 'lucide-react';

export default function ThresholdReference() {
  const volumeRanges = [
    { level: 'Low Volume', range: '< 1,500 veh/hr', condition: 'Stable Flow', color: 'bg-green-50 border-green-200', textColor: 'text-green-800' },
    { level: 'Moderate Volume', range: '1,500 - 2,500 veh/hr', condition: 'Acceptable Flow', color: 'bg-blue-50 border-blue-200', textColor: 'text-blue-800' },
    { level: 'High Volume', range: '2,500 - 3,500 veh/hr', condition: 'Approaching Capacity', color: 'bg-yellow-50 border-yellow-200', textColor: 'text-yellow-800' },
    { level: 'Very High Volume', range: '3,500 - 4,500 veh/hr', condition: 'Near Capacity', color: 'bg-orange-50 border-orange-200', textColor: 'text-orange-800' },
    { level: 'Over Capacity', range: '> 4,500 veh/hr', condition: 'Extreme Delays Expected', color: 'bg-red-50 border-red-200', textColor: 'text-red-800' }
  ];

  const delayAssessment = [
    {
      timeframe: 'Peak Hours',
      description: '(8:00 AM - 9:00 AM, 4:00 PM - 5:00 PM)',
      condition: 'High Congestion',
      delay: '1 - 4 minutes',
      los: 'E - F',
      decision: 'Improve traffic control intervention',
      color: 'bg-red-50 border-red-200'
    },
    {
      timeframe: 'Off-Peak Hours',
      description: '(10:00 AM - 11:00 AM, 2:00 PM - 3:00 PM)',
      condition: 'Smooth Flow',
      delay: '< 1 minute',
      los: 'A - D',
      decision: 'Traffic operations acceptable',
      color: 'bg-green-50 border-green-200'
    }
  ];

  const losInterpretation = [
    {
      grade: 'A',
      vcr: '≤ 0.60',
      delay: '≤ 10 seconds',
      description: 'Free Flow',
      details: 'Vehicles experience minimal delay and can travel at desired speeds',
      color: 'bg-green-500'
    },
    {
      grade: 'B',
      vcr: '0.60 - 0.70',
      delay: '10 - 20 seconds',
      description: 'Stable Flow',
      details: 'Reasonably free flow with slight delays during peak periods',
      color: 'bg-green-400'
    },
    {
      grade: 'C',
      vcr: '0.70 - 0.80',
      delay: '20 - 35 seconds',
      description: 'Stable Flow',
      details: 'Stable operation but speeds begin to be restricted by traffic conditions',
      color: 'bg-yellow-500'
    },
    {
      grade: 'D',
      vcr: '0.80 - 0.90',
      delay: '35 - 55 seconds',
      description: 'Approaching Unstable',
      details: 'Approaching unstable flow, delays increase and driver comfort deteriorates',
      color: 'bg-orange-500'
    },
    {
      grade: 'E',
      vcr: '0.90 - 1.00',
      delay: '55 - 80 seconds',
      description: 'Unstable Flow',
      details: 'Operations at or near capacity, high delays and traffic is unstable',
      color: 'bg-red-500'
    },
    {
      grade: 'F',
      vcr: '> 1.00',
      delay: '> 80 seconds',
      description: 'Breakdown Flow',
      details: 'Forced or breakdown flow, queues forming and excessive delays',
      color: 'bg-red-700'
    }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl mb-2">Threshold Reference</h1>
        <p className="text-gray-600">Official guidebook for system decision-making standards and traffic evaluation criteria</p>
      </div>

      {/* Read-Only Notice */}
      <div className="bg-blue-50 border-2 border-blue-300 rounded-lg p-4 flex items-center gap-3">
        <Lock className="w-6 h-6 text-blue-600" />
        <div>
          <p className="text-blue-900">
            <strong>Read-Only Reference:</strong> These values are based on established urban road capacity standards to ensure consistent and accurate analysis.
          </p>
        </div>
      </div>

      {/* Traffic Volume Range */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center gap-3 mb-6">
          <TrendingUp className="w-6 h-6 text-purple-600" />
          <div>
            <h2 className="text-2xl">Traffic Volume Range Based on Urban Road Capacity</h2>
            <p className="text-sm text-gray-600 mt-1">Scale for vehicle counts per hour (veh/hr)</p>
          </div>
        </div>

        <div className="space-y-3">
          {volumeRanges.map((range, idx) => (
            <div key={idx} className={`border-2 rounded-lg p-4 ${range.color}`}>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Level</p>
                  <p className={`text-xl ${range.textColor}`}>{range.level}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Volume Range</p>
                  <p className={`text-xl ${range.textColor}`}>{range.range}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Condition</p>
                  <p className={`text-xl ${range.textColor}`}>{range.condition}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 bg-gray-50 rounded-lg p-4 border border-gray-200">
          <p className="text-sm text-gray-700">
            <strong>Note:</strong> This table categorizes traffic into five operational levels, helping users understand the meaning behind raw vehicle count numbers displayed throughout the system.
          </p>
        </div>
      </div>

      {/* Vehicle Delay Assessment */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center gap-3 mb-6">
          <Activity className="w-6 h-6 text-orange-600" />
          <div>
            <h2 className="text-2xl">Vehicle Delay Assessment Based on VCR LOS E-F</h2>
            <p className="text-sm text-gray-600 mt-1">Evaluation criteria for different time periods</p>
          </div>
        </div>

        <div className="space-y-4">
          {delayAssessment.map((assessment, idx) => (
            <div key={idx} className={`border-2 rounded-lg p-6 ${assessment.color}`}>
              <div className="mb-4">
                <h3 className="text-xl mb-1">{assessment.timeframe}</h3>
                <p className="text-sm text-gray-600">{assessment.description}</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-white rounded p-3">
                  <p className="text-xs text-gray-600 mb-1">Condition</p>
                  <p className="text-lg">{assessment.condition}</p>
                </div>
                <div className="bg-white rounded p-3">
                  <p className="text-xs text-gray-600 mb-1">Delay Threshold</p>
                  <p className="text-lg">{assessment.delay}</p>
                </div>
                <div className="bg-white rounded p-3">
                  <p className="text-xs text-gray-600 mb-1">LOS Range</p>
                  <p className="text-lg">{assessment.los}</p>
                </div>
                <div className="bg-white rounded p-3">
                  <p className="text-xs text-gray-600 mb-1">Decision</p>
                  <p className="text-sm">{assessment.decision}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 bg-gray-50 rounded-lg p-4 border border-gray-200">
          <p className="text-sm text-gray-700">
            <strong>Note:</strong> Peak hours require stricter evaluation due to higher traffic demand. This section defines the difference between acceptable and problematic delay ranges based on time of day.
          </p>
        </div>
      </div>

      {/* LOS Interpretation */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center gap-3 mb-6">
          <BookOpen className="w-6 h-6 text-green-600" />
          <div>
            <h2 className="text-2xl">Volume-to-Capacity Ratio Level of Service Interpretation</h2>
            <p className="text-sm text-gray-600 mt-1">LOS grades A through F with ratio ranges and traffic state descriptions</p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-100 border-b-2 border-gray-300">
                <th className="text-left py-3 px-4 text-sm">LOS Grade</th>
                <th className="text-left py-3 px-4 text-sm">V/C Ratio</th>
                <th className="text-left py-3 px-4 text-sm">Control Delay</th>
                <th className="text-left py-3 px-4 text-sm">Traffic State</th>
                <th className="text-left py-3 px-4 text-sm">Description</th>
              </tr>
            </thead>
            <tbody>
              {losInterpretation.map((los) => (
                <tr key={los.grade} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-4 px-4">
                    <span className={`inline-flex items-center justify-center w-12 h-12 rounded-full text-white text-xl ${los.color}`}>
                      {los.grade}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-sm">{los.vcr}</td>
                  <td className="py-4 px-4 text-sm">{los.delay}</td>
                  <td className="py-4 px-4 text-sm">{los.description}</td>
                  <td className="py-4 px-4 text-sm text-gray-600">{los.details}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-4 bg-gray-50 rounded-lg p-4 border border-gray-200">
          <p className="text-sm text-gray-700">
            <strong>Note:</strong> This comprehensive breakdown maps specific V/C ratio ranges to LOS grades, ensuring that any "Warning" or "Critical" alert shown by the system is backed by clear, standardized criteria.
          </p>
        </div>
      </div>

      {/* Info Footer */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-blue-300 rounded-lg p-6">
        <div className="flex items-start gap-4">
          <AlertCircle className="w-8 h-8 text-blue-600 mt-1" />
          <div>
            <h3 className="text-lg mb-2 text-blue-900">How This Page Supports System Operations</h3>
            <p className="text-sm text-blue-800 mb-3">
              The Threshold Reference page consolidates all evaluation standards in one location, ensuring transparency and consistency across all system decisions.
            </p>
            <ul className="space-y-2 text-sm text-blue-700">
              <li className="flex items-start gap-2">
                <div className="w-2 h-2 bg-blue-600 rounded-full mt-1.5"></div>
                <span><strong>Volume Ranges:</strong> Provides context for understanding raw traffic counts shown on dashboards and reports</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-2 h-2 bg-blue-600 rounded-full mt-1.5"></div>
                <span><strong>Delay Assessment:</strong> Defines when delays become problematic based on time of day and traffic patterns</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-2 h-2 bg-blue-600 rounded-full mt-1.5"></div>
                <span><strong>LOS Standards:</strong> Maps V/C ratios to service levels, creating a clear grading system for intersection performance</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-2 h-2 bg-blue-600 rounded-full mt-1.5"></div>
                <span><strong>Decision Support:</strong> All system alerts and recommendations are derived from these established standards</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
