import { CheckCircle, AlertCircle, Info } from 'lucide-react';

export default function ThresholdValidation() {
  const thresholds = [
    {
      id: 1,
      parameter: 'Low Volume - Stable Flow',
      value: 1500,
      unit: 'vehicles/hour',
      currentValue: 1247,
      status: 'normal',
      description: 'Traffic volume threshold for low volume stable flow',
      range: '< 1,500 veh/hr',
      condition: 'Minor Delays'
    },
    {
      id: 2,
      parameter: 'Moderate Volume - Minor Delays',
      value: 2500,
      unit: 'vehicles/hour',
      currentValue: 2120,
      status: 'normal',
      description: 'Traffic volume threshold for moderate volume conditions',
      range: '1,500 - 2,500 veh/hr',
      condition: 'Moderate Volume'
    },
    {
      id: 3,
      parameter: 'High Volume - Approaching Capacity',
      value: 3500,
      unit: 'vehicles/hour',
      currentValue: 3280,
      status: 'warning',
      description: 'Traffic volume approaching road capacity',
      range: '2,500 - 3,500 veh/hr',
      condition: 'High Volume Approaching Capacity'
    },
    {
      id: 4,
      parameter: 'Very High Volume - Near Capacity',
      value: 4500,
      unit: 'vehicles/hour',
      currentValue: 4320,
      status: 'critical',
      description: 'Traffic volume very close to maximum capacity',
      range: '3,500 - 4,500 veh/hr',
      condition: 'Very High Volume Near Capacity'
    },
    {
      id: 5,
      parameter: 'Over Capacity - Unstable Flow',
      value: 4500,
      unit: 'vehicles/hour',
      currentValue: 4680,
      status: 'critical',
      description: 'Traffic volume exceeds road capacity',
      range: '> 4,500 veh/hr',
      condition: 'Over Capacity Unstable Flow'
    },
    {
      id: 6,
      parameter: 'Vehicle Delay Threshold',
      value: 4,
      unit: 'minutes',
      currentValue: 2.8,
      status: 'normal',
      description: 'Maximum acceptable delay between 1-4 minutes',
      range: '1 - 4 minutes',
      condition: 'Acceptable Delay Range'
    }
  ];

  const getStatusBadge = (status: string) => {
    const styles = {
      normal: { bg: 'bg-green-100', text: 'text-green-800', icon: CheckCircle },
      warning: { bg: 'bg-yellow-100', text: 'text-yellow-800', icon: AlertCircle },
      critical: { bg: 'bg-red-100', text: 'text-red-800', icon: AlertCircle }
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

  const getPercentage = (current: number, threshold: number) => {
    return ((current / threshold) * 100).toFixed(1);
  };

  const validationSummary = {
    total: thresholds.length,
    normal: thresholds.filter(t => t.status === 'normal').length,
    warning: thresholds.filter(t => t.status === 'warning').length,
    critical: thresholds.filter(t => t.status === 'critical').length
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl mb-2">Threshold Validation</h1>
        <p className="text-gray-600">Monitor traffic parameters against predefined thresholds</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <p className="text-sm text-gray-600 mb-1">Total Parameters</p>
          <p className="text-3xl">{validationSummary.total}</p>
        </div>
        <div className="bg-green-50 rounded-lg border border-green-200 p-4">
          <p className="text-sm text-green-700 mb-1">Normal Status</p>
          <p className="text-3xl text-green-700">{validationSummary.normal}</p>
        </div>
        <div className="bg-yellow-50 rounded-lg border border-yellow-200 p-4">
          <p className="text-sm text-yellow-700 mb-1">Warning Status</p>
          <p className="text-3xl text-yellow-700">{validationSummary.warning}</p>
        </div>
        <div className="bg-red-50 rounded-lg border border-red-200 p-4">
          <p className="text-sm text-red-700 mb-1">Critical Status</p>
          <p className="text-3xl text-red-700">{validationSummary.critical}</p>
        </div>
      </div>

      <div className="space-y-4">
        {thresholds.map((threshold) => (
          <div key={threshold.id} className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-lg">{threshold.parameter}</h3>
                  {getStatusBadge(threshold.status)}
                </div>
                <p className="text-sm text-gray-600 flex items-center gap-2">
                  <Info className="w-4 h-4" />
                  {threshold.description}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-sm text-gray-600 mb-1">Threshold Range</p>
                <p className="text-lg">{threshold.range}</p>
              </div>
              <div className="bg-blue-50 rounded-lg p-4">
                <p className="text-sm text-blue-700 mb-1">Current Value</p>
                <p className="text-2xl text-blue-700">{threshold.currentValue}</p>
                <p className="text-xs text-blue-600">{threshold.unit}</p>
              </div>
              <div className="bg-purple-50 rounded-lg p-4">
                <p className="text-sm text-purple-700 mb-1">Condition</p>
                <p className="text-sm text-purple-700">{threshold.condition}</p>
              </div>
              <div className="bg-orange-50 rounded-lg p-4">
                <p className="text-sm text-orange-700 mb-1">Percentage</p>
                <p className="text-2xl text-orange-700">
                  {typeof threshold.currentValue === 'number' && typeof threshold.value === 'number'
                    ? `${getPercentage(threshold.currentValue, threshold.value)}%`
                    : 'N/A'}
                </p>
                <p className="text-xs text-orange-600">of threshold</p>
              </div>
            </div>

            {typeof threshold.currentValue === 'number' && typeof threshold.value === 'number' && (
              <div className="relative w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className={`h-full transition-all ${
                    threshold.status === 'critical' ? 'bg-red-500' :
                    threshold.status === 'warning' ? 'bg-yellow-500' : 'bg-green-500'
                  }`}
                  style={{ width: `${Math.min(getPercentage(threshold.currentValue, threshold.value), 100)}%` }}
                ></div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
