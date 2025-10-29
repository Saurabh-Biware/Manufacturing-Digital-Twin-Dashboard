import React from 'react';

const Tooltip = ({ data }) => {
  if (!data.show) return null;
  
  const getStatusColor = (status) => {
    switch (status) {
      case 'critical': return 'text-red-400';
      case 'warning': return 'text-yellow-400';
      case 'paused': return 'text-gray-400';
      default: return 'text-green-400';
    }
  };
  
  return (
    <div
      className="fixed pointer-events-none z-50 bg-gray-900 text-white px-4 py-3 rounded-lg shadow-xl border border-gray-700 min-w-[200px]"
      style={{
        left: `${data.x + 15}px`,
        top: `${data.y + 15}px`,
        transform: 'translate(0, -50%)'
      }}
      role="tooltip"
    >
      <div className="text-sm font-semibold text-blue-400 mb-2">{data.label}</div>
      
      {data.status && (
        <div className="text-xs mb-2">
          <span className="text-gray-400">Status: </span>
          <span className={`font-semibold ${getStatusColor(data.status)}`}>
            {data.status.toUpperCase()}
          </span>
        </div>
      )}
      
      {data.sensors && (
        <div className="text-xs space-y-1 border-t border-gray-700 pt-2">
          <div className="flex justify-between">
            <span className="text-gray-400">Temp:</span>
            <span className="font-mono">{data.sensors.temperature}°C</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Vibration:</span>
            <span className="font-mono">{data.sensors.vibration} Hz</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Speed:</span>
            <span className="font-mono">{data.sensors.speed} RPM</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default Tooltip;
