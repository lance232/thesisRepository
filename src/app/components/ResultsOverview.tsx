import { Filter, AlertTriangle, Calendar, Clock, ChevronLeft, ChevronRight, CheckCircle, XCircle } from 'lucide-react';
import { ComposedChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useState } from 'react';

export default function ResultsOverview() {
  // Filter states
  const [selectedRangeType, setSelectedRangeType] = useState<'1day' | '7days'>('1day');
  const [selectedDate, setSelectedDate] = useState<Date>(new Date(2026, 4, 5)); // May 5, 2026
  const [selectedDates, setSelectedDates] = useState<Date[]>([new Date(2026, 4, 5)]); // Array of selected dates for 7-day mode
  const [selectedPeakFilter, setSelectedPeakFilter] = useState<string>('8am-9am');
  const [selectedMetric, setSelectedMetric] = useState<'los' | 'volume' | 'delay'>('los');
  const [currentMonth, setCurrentMonth] = useState<Date>(new Date(2026, 4, 1)); // May 2026

  // Define dates with partial camera data
  const partialDataDates = [
    '2026-05-10', // 2/3 cameras
    '2026-05-11'  // 2/3 cameras
  ];

  // Peak hour filters
  const peakFilters = [
    { id: '8am-9am', label: '8:00 AM - 9:00 AM (Peak Hour)' },
    { id: '10am-11am', label: '10:00 AM - 11:00 AM (Peak Hour)' },
    { id: '2pm-3pm', label: '2:00 PM - 3:00 PM (Off-Peak Hour)' },
    { id: '4pm-5pm', label: '4:00 PM - 5:00 PM (Peak Hour)' }
  ];

  // Check if a date has partial camera data
  const hasPartialData = (date: Date) => {
    const dateStr = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
    return partialDataDates.includes(dateStr);
  };

  // Check if a date is already selected in 7-day mode
  const isDateSelected = (date: Date) => {
    if (selectedRangeType === '1day') {
      return date.toDateString() === selectedDate.toDateString();
    } else {
      return selectedDates.some(d => d.toDateString() === date.toDateString());
    }
  };

  // Check if a date is available for selection
  const isDateAvailable = (date: Date) => {
    if (selectedRangeType === '1day') {
      return true; // All dates available in 1-day mode
    } else {
      // In 7-day mode, only dates with full camera coverage are available
      return !hasPartialData(date);
    }
  };

  // Handle date click
  const handleDateClick = (date: Date) => {
    if (selectedRangeType === '1day') {
      setSelectedDate(date);
    } else {
      // 7-day mode: toggle date selection
      const dateString = date.toDateString();
      const isAlreadySelected = selectedDates.some(d => d.toDateString() === dateString);

      if (isAlreadySelected) {
        // Remove date from selection
        setSelectedDates(selectedDates.filter(d => d.toDateString() !== dateString));
      } else {
        // Add date to selection if less than 7 days selected
        if (selectedDates.length < 7) {
          setSelectedDates([...selectedDates, date].sort((a, b) => a.getTime() - b.getTime()));
        }
      }
    }
  };

  // Get camera status for a date
  const getCameraStatus = (date: Date) => {
    const dateStr = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
    if (dateStr === '2026-05-10') return '2/3';
    if (dateStr === '2026-05-11') return '2/3';
    return '3/3';
  };

  // Format selected dates for display
  const formatSelectedDates = () => {
    if (selectedDates.length === 0) return 'No dates selected';
    if (selectedDates.length === 1) return formatDate(selectedDates[0]);

    const sortedDates = [...selectedDates].sort((a, b) => a.getTime() - b.getTime());
    return `${formatDate(sortedDates[0])} ... ${formatDate(sortedDates[sortedDates.length - 1])} (${selectedDates.length} days)`;
  };

  // Generate calendar days
  const generateCalendarDays = () => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startDate = new Date(firstDay);
    startDate.setDate(startDate.getDate() - startDate.getDay());

    const days = [];
    const currentDate = new Date(startDate);

    for (let i = 0; i < 42; i++) {
      days.push(new Date(currentDate));
      currentDate.setDate(currentDate.getDate() + 1);
    }

    return days;
  };

  // Navigate months
  const previousMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
  };

  const nextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
  };

  // Format date for display
  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  };

  // Generate data based on filters
  // Helper function to calculate delay based on LOS
  const calculateDelay = (los: number): number => {
    // LOS A-D (1-4): delay < 1 minute
    // LOS E-F (5-6): delay 1-4 minutes
    if (los === 1) return 0.1 + (Math.random() * 0.1); // 0.1-0.2 min
    if (los === 2) return 0.2 + (Math.random() * 0.15); // 0.2-0.35 min
    if (los === 3) return 0.4 + (Math.random() * 0.2); // 0.4-0.6 min
    if (los === 4) return 0.6 + (Math.random() * 0.3); // 0.6-0.9 min
    if (los === 5) return 1.2 + (Math.random() * 1.0); // 1.2-2.2 min
    if (los === 6) return 2.5 + (Math.random() * 1.5); // 2.5-4.0 min
    return 0.1;
  };

  // Helper function to calculate volume based on LOS
  const calculateVolume = (los: number): number => {
    // LOS A-D (1-4): lower volume (800-1600 veh/hr)
    // LOS E-F (5-6): higher volume (1600-2100 veh/hr)
    if (los === 1) return 800 + Math.floor(Math.random() * 200); // 800-1000
    if (los === 2) return 1000 + Math.floor(Math.random() * 200); // 1000-1200
    if (los === 3) return 1200 + Math.floor(Math.random() * 250); // 1200-1450
    if (los === 4) return 1450 + Math.floor(Math.random() * 250); // 1450-1700
    if (los === 5) return 1700 + Math.floor(Math.random() * 250); // 1700-1950
    if (los === 6) return 1950 + Math.floor(Math.random() * 300); // 1950-2250
    return 900;
  };

  const generateData = () => {
    if (selectedRangeType === '1day') {
      // Single day - show all 3 streets with selected metric
      // Check if Camera 2 (CSCR South) is offline on selected date
      const isPartialDataDate = selectedDate.getDate() === 10 || selectedDate.getDate() === 11;
      const isMay = selectedDate.getMonth() === 4; // May is month 4 (0-indexed)
      const hasSouthData = !(isMay && isPartialDataDate);

      const fvestilLos = 4;
      const southLos = 5;
      const northLos = 3;

      return [
        {
          date: 'F. Vestil',
          value: selectedMetric === 'los' ? fvestilLos :
                 selectedMetric === 'volume' ? calculateVolume(fvestilLos) :
                 calculateDelay(fvestilLos)
        },
        {
          date: 'CSCR South',
          // Show 0 when camera is offline (no data)
          value: hasSouthData ? (selectedMetric === 'los' ? southLos :
                 selectedMetric === 'volume' ? calculateVolume(southLos) :
                 calculateDelay(southLos)) : 0
        },
        {
          date: 'CSCR North',
          value: selectedMetric === 'los' ? northLos :
                 selectedMetric === 'volume' ? calculateVolume(northLos) :
                 calculateDelay(northLos)
        }
      ];
    } else {
      // 7 days - show overall results per day (not filtered by time period)
      const sortedDates = [...selectedDates].sort((a, b) => a.getTime() - b.getTime());
      const data = [];

      sortedDates.forEach((currentDate, i) => {
        const monthName = currentDate.toLocaleDateString('en-US', { month: 'short' });
        const dateStr = `${monthName} ${currentDate.getDate()}`;
        const dayOfMonth = currentDate.getDate();

        // Check if this is May 10 or May 11 (Camera 2/CSCR South offline)
        const isPartialDataDate = dayOfMonth === 10 || dayOfMonth === 11;
        const isMay = currentDate.getMonth() === 4; // May is month 4 (0-indexed)
        const hasSouthData = !(isMay && isPartialDataDate);

        // Generate LOS patterns - Critical intervention pattern for May 19-27
        let fvestilLos, southLos, northLos;

        // Critical intervention dates (May 19, 20, 21, 22, 25, 26, 27)
        const criticalDates = [19, 20, 21, 22, 25, 26, 27];
        const isCriticalPeriod = isMay && criticalDates.includes(dayOfMonth);

        if (isCriticalPeriod) {
          // High congestion pattern for strong signal intervention
          if (dayOfMonth === 19) {
            fvestilLos = 5; // E
            southLos = 5;   // E
            northLos = 5;   // E
          } else if (dayOfMonth === 20) {
            fvestilLos = 6; // F
            southLos = 6;   // F
            northLos = 5;   // E
          } else if (dayOfMonth === 21) {
            fvestilLos = 5; // E
            southLos = 5;   // E
            northLos = 6;   // F
          } else if (dayOfMonth === 22) {
            fvestilLos = 6; // F
            southLos = 6;   // F
            northLos = 5;   // E
          } else if (dayOfMonth === 25) {
            fvestilLos = 4; // D
            southLos = 5;   // E
            northLos = 4;   // D
          } else if (dayOfMonth === 26) {
            fvestilLos = 3; // C
            southLos = 4;   // D
            northLos = 3;   // C
          } else { // day 27
            fvestilLos = 4; // D
            southLos = 3;   // C
            northLos = 4;   // D
          }
        } else {
          // Default pattern for other dates
          fvestilLos = 3 + (i % 4); // 3, 4, 5, 6, 3, 4, 5
          southLos = 4 + (i % 3);   // 4, 5, 6, 4, 5, 6, 4
          northLos = 2 + (i % 3);   // 2, 3, 4, 2, 3, 4, 2
        }

        // Calculate delays and volumes based on LOS
        const fvestilDelay = calculateDelay(fvestilLos);
        const southDelay = calculateDelay(southLos);
        const northDelay = calculateDelay(northLos);

        const fvestilVolume = calculateVolume(fvestilLos);
        const southVolume = calculateVolume(southLos);
        const northVolume = calculateVolume(northLos);

        const dataPoint: any = {
          date: dateStr,
          fvestil: selectedMetric === 'los' ? fvestilLos :
                   selectedMetric === 'volume' ? fvestilVolume :
                   fvestilDelay,
          // CSCR South shows 0 when camera is offline (May 10/11)
          south: hasSouthData ? (selectedMetric === 'los' ? southLos :
                 selectedMetric === 'volume' ? southVolume :
                 southDelay) : 0,
          north: selectedMetric === 'los' ? northLos :
                 selectedMetric === 'volume' ? northVolume :
                 northDelay,
          fvestil_los: fvestilLos, // Store for recommendations
          south_los: hasSouthData ? southLos : null,
          north_los: northLos
        };

        data.push(dataPoint);
      });

      console.log('7-Day Mode Data:', data);
      return data;
    }
  };

  const getLosLabel = (los: number) => {
    const labels = ['', 'A', 'B', 'C', 'D', 'E', 'F'];
    return labels[los] || '';
  };

  const getLosColor = (los: number) => {
    if (los <= 2) return '#10b981';
    if (los === 3) return '#f59e0b';
    if (los === 4) return '#f97316';
    if (los === 5) return '#ef4444';
    return '#991b1b';
  };

  // Check if selected date has partial data
  const selectedDateHasPartialData = hasPartialData(selectedDate);

  // Calculate traffic signal recommendation for 7-day mode
  const getTrafficRecommendation = () => {
    if (selectedRangeType !== '7days' || selectedDates.length < 4) {
      return null;
    }

    const data = generateData();
    let fvestilCriticalDays = 0;
    let southCriticalDays = 0;
    let northCriticalDays = 0;
    let fvestilStableDays = 0;
    let southStableDays = 0;
    let northStableDays = 0;

    data.forEach((d: any) => {
      // Count critical days (E-F)
      if (d.fvestil_los >= 5) fvestilCriticalDays++;
      if (d.south_los >= 5) southCriticalDays++;
      if (d.north_los >= 5) northCriticalDays++;

      // Count stable days (A-D)
      if (d.fvestil_los >= 1 && d.fvestil_los <= 4) fvestilStableDays++;
      if (d.south_los >= 1 && d.south_los <= 4) southStableDays++;
      if (d.north_los >= 1 && d.north_los <= 4) northStableDays++;
    });

    // Determine which streets are critical
    const isFvestilCritical = fvestilCriticalDays >= 4;
    const isSouthCritical = southCriticalDays >= 4;
    const isNorthCritical = northCriticalDays >= 4;

    const criticalStreetsCount = [isFvestilCritical, isSouthCritical, isNorthCritical].filter(Boolean).length;
    const criticalStreetNames = [];
    if (isFvestilCritical) criticalStreetNames.push('F. Vestil Road');
    if (isSouthCritical) criticalStreetNames.push('CSCR Southbound');
    if (isNorthCritical) criticalStreetNames.push('CSCR Northbound');

    // Determine which streets are stable
    const isFvestilStable = fvestilStableDays >= 4;
    const isSouthStable = southStableDays >= 4;
    const isNorthStable = northStableDays >= 4;

    const stableStreetsCount = [isFvestilStable, isSouthStable, isNorthStable].filter(Boolean).length;
    const stableStreetNames = [];
    if (isFvestilStable) stableStreetNames.push('F. Vestil Road');
    if (isSouthStable) stableStreetNames.push('CSCR Southbound');
    if (isNorthStable) stableStreetNames.push('CSCR Northbound');

    if (criticalStreetsCount >= 3) {
      return {
        level: 'critical',
        message: 'DATA SUPPORTS CONSIDERATION OF TRAFFIC SIGNAL INTERVENTION',
        description: `All 3 streets (F. Vestil Road, CSCR Southbound, CSCR Northbound) are experiencing Level of Service E-F (critical congestion) for ${selectedDates.length >= 4 ? '4 or more' : selectedDates.length} days within the analyzed period.`,
        recommendation: 'Analysis suggests evaluation of signal installation: Current conditions indicate severe capacity issues across all approaches. Traffic signal system may help regulate intersection flow, reduce vehicle delays, and improve overall Level of Service. Professional engineering judgment and additional field studies recommended for final decision.',
        details: [
          `F. Vestil Road: ${fvestilCriticalDays}/${data.length} days at LOS E-F`,
          `CSCR Southbound: ${southCriticalDays}/${data.length} days at LOS E-F`,
          `CSCR Northbound: ${northCriticalDays}/${data.length} days at LOS E-F`
        ]
      };
    } else if (criticalStreetsCount === 2) {
      return {
        level: 'warning',
        message: 'DATA SUPPORTS CONSIDERATION OF TRAFFIC SIGNAL INTERVENTION',
        description: `Two (2) streets (${criticalStreetNames.join(' and ')}) are experiencing Level of Service E-F (critical congestion) for ${selectedDates.length >= 4 ? '4 or more' : selectedDates.length} days within the analyzed period.`,
        recommendation: 'Analysis suggests evaluation of signal installation: The intersection shows significant capacity issues on 2 out of 3 approaches. Traffic signal may help prevent further deterioration and manage conflicting traffic movements. Professional assessment recommended to validate findings and determine appropriate intervention.',
        details: [
          `F. Vestil Road: ${fvestilCriticalDays}/${data.length} days at LOS E-F${isFvestilCritical ? ' (CRITICAL)' : ''}`,
          `CSCR Southbound: ${southCriticalDays}/${data.length} days at LOS E-F${isSouthCritical ? ' (CRITICAL)' : ''}`,
          `CSCR Northbound: ${northCriticalDays}/${data.length} days at LOS E-F${isNorthCritical ? ' (CRITICAL)' : ''}`
        ]
      };
    } else if (stableStreetsCount >= 2) {
      return {
        level: 'stable',
        message: 'DATA INDICATES STABLE OPERATION WITHOUT SIGNAL',
        description: `${stableStreetsCount === 3 ? 'All 3 streets' : 'Two (2) streets'} (${stableStreetNames.join(', ')}) are maintaining Level of Service A-D (acceptable flow conditions) for ${selectedDates.length >= 4 ? '4 or more' : selectedDates.length} days within the analyzed period.`,
        recommendation: 'Analysis supports current operation: Intersection operates within acceptable capacity based on observed data. Continue monitoring traffic patterns. Signal installation may be considered if conditions deteriorate to LOS E-F on multiple approaches in future observations.',
        details: [
          `F. Vestil Road: ${fvestilStableDays}/${data.length} days at LOS A-D${isFvestilStable ? ' (STABLE)' : ''}`,
          `CSCR Southbound: ${southStableDays}/${data.length} days at LOS A-D${isSouthStable ? ' (STABLE)' : ''}`,
          `CSCR Northbound: ${northStableDays}/${data.length} days at LOS A-D${isNorthStable ? ' (STABLE)' : ''}`
        ]
      };
    } else {
      return {
        level: 'mixed',
        message: 'MIXED CONDITIONS - CONTINUED MONITORING SUGGESTED',
        description: 'Traffic conditions vary across different streets with no clear majority in either critical or stable categories.',
        recommendation: 'Analysis suggests further observation: The intersection shows mixed performance patterns. Additional data collection and analysis of specific problem areas recommended. Professional judgment needed to determine if targeted improvements or signal installation would be beneficial.',
        details: [
          `F. Vestil Road: ${fvestilCriticalDays}/${data.length} days at LOS E-F, ${fvestilStableDays}/${data.length} days at LOS A-D`,
          `CSCR Southbound: ${southCriticalDays}/${data.length} days at LOS E-F, ${southStableDays}/${data.length} days at LOS A-D`,
          `CSCR Northbound: ${northCriticalDays}/${data.length} days at LOS E-F, ${northStableDays}/${data.length} days at LOS A-D`
        ]
      };
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl mb-2">Smart Traffic Analytics Dashboard</h1>
        <p className="text-gray-600">Unified real-time traffic performance monitoring and analysis</p>
      </div>

      {/* Interactive Control Panel */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border-2 border-blue-200 p-6">
        <div className="flex items-center gap-3 mb-6">
          <Filter className="w-6 h-6 text-blue-600" />
          <h2 className="text-xl text-blue-900">Interactive Filters & Controls</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Date Range Type Selection */}
          <div>
            <label className="flex items-center gap-2 text-sm text-gray-700 mb-3">
              <Calendar className="w-4 h-4 text-blue-600" />
              <span>Data Range Type</span>
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => {
                  setSelectedRangeType('1day');
                }}
                className={`p-4 rounded-lg border-2 transition-all ${
                  selectedRangeType === '1day'
                    ? 'border-blue-500 bg-blue-50 shadow-md'
                    : 'border-gray-300 bg-white hover:border-blue-300'
                }`}
              >
                <p className="text-xl mb-1">1 Day</p>
                <p className="text-xs text-gray-600">Single day analysis</p>
                <p className="text-xs text-green-600 mt-1">✓ Partial data allowed</p>
              </button>
              <button
                onClick={() => {
                  setSelectedRangeType('7days');
                  // Initialize with first available date if no dates selected
                  if (selectedDates.length === 0) {
                    const firstAvailable = new Date(2026, 4, 5); // May 5
                    setSelectedDates([firstAvailable]);
                  }
                }}
                className={`p-4 rounded-lg border-2 transition-all ${
                  selectedRangeType === '7days'
                    ? 'border-blue-500 bg-blue-50 shadow-md'
                    : 'border-gray-300 bg-white hover:border-blue-300'
                }`}
              >
                <p className="text-xl mb-1">7 Days</p>
                <p className="text-xs text-gray-600">Select any 7 days</p>
                <p className="text-xs text-orange-600 mt-1">⚠ Full data required</p>
              </button>
            </div>
          </div>

          {/* Other Filters */}
          <div className="grid grid-cols-1 gap-4">
            {/* Metric Selector - For both modes */}
            <div>
              <label className="flex items-center gap-2 text-sm text-gray-700 mb-2">
                <Filter className="w-4 h-4 text-indigo-600" />
                <span>Select Metric to Display</span>
              </label>
              <select
                value={selectedMetric}
                onChange={(e) => setSelectedMetric(e.target.value as 'los' | 'volume' | 'delay')}
                className="w-full px-4 py-2.5 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white transition-all"
              >
                <option value="los">Level of Service (LOS)</option>
                <option value="volume">Traffic Volume (veh/hr)</option>
                <option value="delay">Vehicle Delay (minutes)</option>
              </select>
            </div>

            {/* Time Period Filter - Only for 1-day mode */}
            {selectedRangeType === '1day' && (
              <div>
                <label className="flex items-center gap-2 text-sm text-gray-700 mb-2">
                  <Clock className="w-4 h-4 text-purple-600" />
                  <span>Time Period</span>
                </label>
                <select
                  value={selectedPeakFilter}
                  onChange={(e) => setSelectedPeakFilter(e.target.value)}
                  className="w-full px-4 py-2.5 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white transition-all"
                >
                  {peakFilters.map((filter) => (
                    <option key={filter.id} value={filter.id}>
                      {filter.label}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Interactive Calendar */}
      <div className="bg-white rounded-lg border-2 border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl">Select Date{selectedRangeType === '7days' ? ' Range' : ''}</h2>
          <div className="flex items-center gap-2">
            <button
              onClick={previousMonth}
              className="p-2 rounded-lg hover:bg-gray-100 transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span className="text-lg font-medium min-w-[150px] text-center">
              {currentMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
            </span>
            <button
              onClick={nextMonth}
              className="p-2 rounded-lg hover:bg-gray-100 transition-all"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 gap-2">
          {/* Day headers */}
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
            <div key={day} className="text-center text-sm font-medium text-gray-600 py-2">
              {day}
            </div>
          ))}

          {/* Calendar days */}
          {generateCalendarDays().map((day, index) => {
            const isCurrentMonth = day.getMonth() === currentMonth.getMonth();
            const isSelected = isDateSelected(day);
            const isAvailable = isDateAvailable(day);
            const isPartial = hasPartialData(day);
            const cameraStatus = getCameraStatus(day);
            const canSelectMore = selectedRangeType === '1day' || selectedDates.length < 7 || isSelected;

            return (
              <button
                key={index}
                onClick={() => {
                  if (isAvailable && isCurrentMonth && canSelectMore) {
                    handleDateClick(day);
                  }
                }}
                disabled={!isAvailable || !isCurrentMonth || (selectedRangeType === '7days' && !canSelectMore && !isSelected)}
                className={`
                  relative p-3 rounded-lg border-2 transition-all text-center
                  ${!isCurrentMonth ? 'text-gray-300 border-transparent cursor-not-allowed' : ''}
                  ${isCurrentMonth && !isAvailable ? 'bg-gray-100 border-gray-300 cursor-not-allowed opacity-50' : ''}
                  ${isCurrentMonth && isAvailable && !canSelectMore && !isSelected ? 'bg-gray-50 border-gray-200 cursor-not-allowed opacity-60' : ''}
                  ${isCurrentMonth && isAvailable && canSelectMore && !isSelected ? 'border-gray-200 hover:border-blue-400 hover:bg-blue-50 cursor-pointer' : ''}
                  ${isSelected ? 'border-blue-600 bg-blue-200 shadow-md font-semibold' : ''}
                `}
              >
                <div className="text-sm mb-1">{day.getDate()}</div>
                {isCurrentMonth && (
                  <div className="flex items-center justify-center gap-1">
                    {cameraStatus === '3/3' && (
                      <CheckCircle className="w-3 h-3 text-green-600" />
                    )}
                    {cameraStatus === '2/3' && (
                      <AlertTriangle className="w-3 h-3 text-orange-500" />
                    )}
                    {cameraStatus === '1/3' && (
                      <XCircle className="w-3 h-3 text-red-500" />
                    )}
                    <span className="text-xs text-gray-600">{cameraStatus}</span>
                  </div>
                )}
                {isCurrentMonth && !isAvailable && selectedRangeType === '7days' && (
                  <div className="absolute inset-0 flex items-center justify-center bg-gray-900 bg-opacity-10 rounded-lg">
                    <span className="text-xs text-red-600 font-semibold">N/A</span>
                  </div>
                )}
                {isCurrentMonth && selectedRangeType === '7days' && !canSelectMore && !isSelected && isAvailable && (
                  <div className="absolute top-1 right-1">
                    <span className="text-xs text-gray-400">7/7</span>
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Legend */}
        <div className="mt-4 pt-4 border-t border-gray-200">
          <div className="flex flex-wrap items-center gap-4 text-sm">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-green-600" />
              <span className="text-gray-700">Full Coverage (3/3 cameras)</span>
            </div>
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-orange-500" />
              <span className="text-gray-700">Partial Coverage (2/3 cameras)</span>
            </div>
            <div className="flex items-center gap-2">
              <XCircle className="w-4 h-4 text-red-500" />
              <span className="text-gray-700">Limited Coverage (1/3 camera)</span>
            </div>
          </div>
          <p className="text-xs text-gray-500 mt-2">
            {selectedRangeType === '7days'
              ? '⚠ 7-day mode: Click to select any 7 individual days. Only dates with full camera coverage (3/3) are available. Days can be non-consecutive.'
              : '✓ 1-day mode allows viewing partial data from individual cameras.'}
          </p>
        </div>

        {/* Selected Date Display */}
        <div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
          {selectedRangeType === '1day' ? (
            <>
              <p className="text-sm text-blue-900">
                <span className="font-medium">Selected Date:</span> {formatDate(selectedDate)}
              </p>
              {selectedDateHasPartialData && (
                <p className="text-xs text-orange-700 mt-1 flex items-center gap-1">
                  <AlertTriangle className="w-3 h-3" />
                  Camera Status: {getCameraStatus(selectedDate)} cameras active - Partial data available
                </p>
              )}
            </>
          ) : (
            <>
              <div className="flex items-center justify-between">
                <p className="text-sm text-blue-900">
                  <span className="font-medium">Selected Days:</span> {selectedDates.length} of 7 days
                </p>
                {selectedDates.length > 0 && (
                  <button
                    onClick={() => setSelectedDates([])}
                    className="text-xs text-red-600 hover:text-red-700 underline"
                  >
                    Clear All
                  </button>
                )}
              </div>
              {selectedDates.length > 0 && (
                <p className="text-xs text-blue-700 mt-1">
                  {formatSelectedDates()}
                </p>
              )}
              {selectedDates.length === 7 && (
                <p className="text-xs text-green-700 mt-1 flex items-center gap-1">
                  <CheckCircle className="w-3 h-3" />
                  All 7 days selected with full camera coverage (3/3) - Valid for traffic signal intervention analysis
                </p>
              )}
              {selectedDates.length < 7 && (
                <p className="text-xs text-orange-700 mt-1 flex items-center gap-1">
                  <AlertTriangle className="w-3 h-3" />
                  Please select {7 - selectedDates.length} more day{7 - selectedDates.length !== 1 ? 's' : ''} to complete the 7-day analysis
                </p>
              )}
            </>
          )}
        </div>
      </div>

      {/* Partial Data Warning for 1-Day Mode */}
      {selectedRangeType === '1day' && selectedDateHasPartialData && (
        <div className="bg-orange-50 border-2 border-orange-300 rounded-lg p-4">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-orange-600 mt-0.5 flex-shrink-0" />
            <div>
              <h3 className="text-sm text-orange-900 mb-1">Partial Camera Coverage Detected</h3>
              <p className="text-xs text-orange-700">
                2 of 3 cameras were active on this date (Camera 2 offline). Partial traffic analysis available.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Message when no dates selected in 7-day mode */}
      {selectedRangeType === '7days' && selectedDates.length === 0 && (
        <div className="bg-gray-50 rounded-lg border-2 border-dashed border-gray-300 p-12 text-center">
          <Calendar className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl text-gray-600 mb-2">No Dates Selected</h3>
          <p className="text-sm text-gray-500">Click on dates in the calendar above to select up to 7 days for analysis</p>
        </div>
      )}

      {/* Chart only shows when data is available */}
      {(selectedRangeType === '1day' || selectedDates.length > 0) && (
        <div className="bg-white rounded-lg border-2 border-gray-200 p-6 shadow-lg">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl mb-2">Unified Traffic Performance Analytics</h2>
            <p className="text-sm text-gray-600">
              Displaying: {selectedMetric === 'los' ? 'Level of Service (LOS)' : selectedMetric === 'volume' ? 'Traffic Volume' : 'Vehicle Delay'} •
              {selectedRangeType === '1day' ? (
                <>
                  Range: 1 Day (3 Streets) •
                  {formatDate(selectedDate)}
                </>
              ) : (
                <>
                  Range: {selectedDates.length} Selected Day{selectedDates.length !== 1 ? 's' : ''} (3 Streets) •
                  {formatSelectedDates()}
                </>
              )}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
            <span className="text-sm text-gray-600">Live Data</span>
          </div>
        </div>

        <ResponsiveContainer width="100%" height={400}>
          <ComposedChart data={generateData()} key={`chart-${selectedRangeType}-${selectedMetric}-${selectedDates.length}`}>
            <CartesianGrid key={`grid-${selectedRangeType}`} strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis
              key={`xaxis-${selectedRangeType}`}
              dataKey="date"
              tick={{ fontSize: 12, fill: '#6b7280' }}
              tickLine={{ stroke: '#9ca3af' }}
            />

            {/* Y-Axis configuration - same for both modes now */}
            <YAxis
              key={`axis-${selectedRangeType}-${selectedMetric}`}
              domain={selectedMetric === 'los' ? [0, 6] : undefined}
              ticks={selectedMetric === 'los' ? [1, 2, 3, 4, 5, 6] : undefined}
              tickFormatter={selectedMetric === 'los' ? (value: number) => getLosLabel(value) : undefined}
              tick={{ fontSize: 12, fill: '#3b82f6' }}
              label={{
                value: selectedMetric === 'los' ? 'Level of Service' :
                       selectedMetric === 'volume' ? 'Traffic Volume (veh/hr)' :
                       'Vehicle Delay (minutes)',
                angle: -90,
                position: 'insideLeft',
                style: { fill: '#3b82f6' }
              }}
            />

            <Tooltip
              key={`tooltip-${selectedRangeType}-${selectedMetric}`}
              contentStyle={{
                backgroundColor: '#fff',
                border: '1px solid #e5e7eb',
                borderRadius: '8px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
              }}
              formatter={(value: any, name: string) => {
                // Format based on selected metric (same for both modes)
                if (selectedMetric === 'los') {
                  return [getLosLabel(value), name];
                } else if (selectedMetric === 'volume') {
                  return [`${Math.round(value)} veh/hr`, name];
                } else {
                  return [`${value.toFixed(2)} min`, name];
                }
              }}
            />

            <Legend key={`legend-${selectedRangeType}-${selectedMetric}`} wrapperStyle={{ paddingTop: '20px' }} iconType="circle" />

            {/* 1-Day Mode: Single line based on selected metric */}
            {selectedRangeType === '1day' && (
              <Line
                key={`1day-line-${selectedMetric}`}
                type="monotone"
                dataKey="value"
                stroke="#3b82f6"
                strokeWidth={4}
                name={selectedMetric === 'los' ? 'Level of Service' :
                      selectedMetric === 'volume' ? 'Traffic Volume' :
                      'Vehicle Delay'}
                dot={{ fill: '#3b82f6', r: 7, strokeWidth: 2, stroke: '#fff' }}
                activeDot={{ r: 9 }}
                animationDuration={800}
              />
            )}

            {/* 7-Day Mode: 3 Lines for Each Street (metric-based) */}
            {selectedRangeType === '7days' && (
              <>
                {/* F. Vestil - Red */}
                <Line
                  key={`7day-fvestil-${selectedMetric}`}
                  type="monotone"
                  dataKey="fvestil"
                  stroke="#ef4444"
                  strokeWidth={4}
                  name="F. Vestil"
                  dot={{ fill: '#ef4444', r: 7, strokeWidth: 2, stroke: '#fff' }}
                  activeDot={{ r: 9 }}
                  animationDuration={800}
                  connectNulls={false}
                />
                {/* CSCR South - Yellow */}
                <Line
                  key={`7day-south-${selectedMetric}`}
                  type="monotone"
                  dataKey="south"
                  stroke="#eab308"
                  strokeWidth={4}
                  name="CSCR South"
                  dot={{ fill: '#eab308', r: 7, strokeWidth: 2, stroke: '#fff' }}
                  activeDot={{ r: 9 }}
                  animationDuration={800}
                  connectNulls={false}
                />
                {/* CSCR North - Blue */}
                <Line
                  key={`7day-north-${selectedMetric}`}
                  type="monotone"
                  dataKey="north"
                  stroke="#3b82f6"
                  strokeWidth={4}
                  name="CSCR North"
                  dot={{ fill: '#3b82f6', r: 7, strokeWidth: 2, stroke: '#fff' }}
                  activeDot={{ r: 9 }}
                  animationDuration={800}
                  connectNulls={false}
                />
              </>
            )}
          </ComposedChart>
        </ResponsiveContainer>

        {/* Street Legend for 7-Day Mode */}
        {selectedRangeType === '7days' && (
          <div className="mt-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
            <h3 className="text-sm font-medium text-gray-700 mb-3 text-center">
              Street Legend - {selectedMetric === 'los' ? 'Level of Service (LOS)' : selectedMetric === 'volume' ? 'Traffic Volume' : 'Vehicle Delay'}
            </h3>
            <div className="flex justify-center items-center gap-8">
              <div className="flex items-center gap-2">
                <div className="w-8 h-1 bg-red-500 rounded"></div>
                <span className="text-sm text-gray-700">F. Vestil Road</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-1 bg-yellow-500 rounded"></div>
                <span className="text-sm text-gray-700">CSCR South</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-1 bg-blue-500 rounded"></div>
                <span className="text-sm text-gray-700">CSCR North</span>
              </div>
            </div>
          </div>
        )}


        {/* Traffic Signal Recommendation - Only for 7-day mode with sufficient data */}
        {selectedRangeType === '7days' && selectedDates.length >= 4 && (() => {
          const recommendation = getTrafficRecommendation();
          if (!recommendation) return null;

          const bgColor = recommendation.level === 'critical' ? 'bg-red-50' :
                         recommendation.level === 'warning' ? 'bg-orange-50' :
                         recommendation.level === 'mixed' ? 'bg-yellow-50' :
                         'bg-green-50';
          const borderColor = recommendation.level === 'critical' ? 'border-red-400' :
                             recommendation.level === 'warning' ? 'border-orange-400' :
                             recommendation.level === 'mixed' ? 'border-yellow-400' :
                             'border-green-400';
          const textColor = recommendation.level === 'critical' ? 'text-red-900' :
                           recommendation.level === 'warning' ? 'text-orange-900' :
                           recommendation.level === 'mixed' ? 'text-yellow-900' :
                           'text-green-900';
          const descColor = recommendation.level === 'critical' ? 'text-red-700' :
                           recommendation.level === 'warning' ? 'text-orange-700' :
                           recommendation.level === 'mixed' ? 'text-yellow-700' :
                           'text-green-700';
          const iconColor = recommendation.level === 'critical' ? 'text-red-600' :
                           recommendation.level === 'warning' ? 'text-orange-600' :
                           recommendation.level === 'mixed' ? 'text-yellow-600' :
                           'text-green-600';

          return (
            <div className={`mt-6 rounded-lg border-2 p-6 ${bgColor} ${borderColor}`}>
              <div className="flex items-start gap-4">
                {(recommendation.level === 'critical' || recommendation.level === 'warning' || recommendation.level === 'mixed') &&
                  <AlertTriangle className={`w-10 h-10 ${iconColor} flex-shrink-0 mt-1`} />}
                {recommendation.level === 'stable' &&
                  <CheckCircle className={`w-10 h-10 ${iconColor} flex-shrink-0 mt-1`} />}

                <div className="flex-1">
                  <h3 className={`text-2xl mb-3 font-bold ${textColor}`}>
                    {recommendation.message}
                  </h3>

                  <div className="space-y-3 mb-4">
                    <p className={`text-base ${descColor}`}>
                      <span className="font-semibold">Analysis Summary:</span> {recommendation.description}
                    </p>

                    <p className={`text-base ${descColor}`}>
                      <span className="font-semibold">Recommendation:</span> {recommendation.recommendation}
                    </p>
                  </div>

                  <div className={`bg-white bg-opacity-60 rounded-lg p-4 border ${borderColor.replace('border-', 'border-')}`}>
                    <p className={`text-sm font-semibold mb-2 ${textColor}`}>
                      Detailed Street Analysis ({selectedDates.length}-day period):
                    </p>
                    <ul className="space-y-1">
                      {recommendation.details.map((detail, idx) => (
                        <li key={idx} className={`text-sm ${descColor} flex items-start`}>
                          <span className="mr-2">•</span>
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <p className={`text-xs mt-3 italic ${descColor}`}>
                    Analysis Date Range: {selectedDates.length} days (Overall Daily Results)
                  </p>
                </div>
              </div>
            </div>
          );
        })()}
      </div>
      )}

    </div>
  );
}
