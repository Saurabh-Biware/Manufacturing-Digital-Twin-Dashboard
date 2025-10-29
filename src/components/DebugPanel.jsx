import React, { useState } from 'react';
import useDataStore from '../store/dataStore';

const DebugPanel = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { data, currentFrame, setCurrentFrame } = useDataStore();
  const currentData = data[currentFrame] || [];
  
  const statusCounts = currentData.reduce((acc, point) => {
    acc[point.status] = (acc[point.status] || 0) + 1;
    return acc;
  }, {});
  
  return (
    <div className="absolute bottom-28 right-4 z-50">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="px-4 py-2 bg-gray-800 hover:bg-gray-700 text-white rounded-lg shadow-lg transition-colors flex items-center gap-2 mb-2"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
        </svg>
        Debug
      </button>
      
      {isOpen && (
        <div className="bg-black bg-opacity-90 text-white p-3 rounded text-xs font-mono max-h-80 overflow-y-auto shadow-xl border border-gray-700 w-64">
      <div className="mb-2 font-bold">Debug Panel</div>
      <div>Frame: {currentFrame}/{data.length}</div>
      <div>Points: {currentData.length}</div>
      <div className="text-green-400">🟢 Normal: {statusCounts.normal || 0}</div>
      <div className="text-yellow-400">🟡 Warning: {statusCounts.warning || 0}</div>
      <div className="text-red-400">🔴 Critical: {statusCounts.critical || 0}</div>
      <div className="text-gray-400">⚪ Paused: {statusCounts.paused || 0}</div>
      
      <div className="mt-3 space-y-1">
        <div className="text-xs text-gray-400">Test Frames:</div>
        <button
          onClick={() => setCurrentFrame(35)}
          className="w-full px-2 py-1 bg-yellow-600 hover:bg-yellow-700 text-white text-xs rounded"
        >
          Frame 35 (Warning)
        </button>
        <button
          onClick={() => setCurrentFrame(65)}
          className="w-full px-2 py-1 bg-red-600 hover:bg-red-700 text-white text-xs rounded"
        >
          Frame 65 (Critical)
        </button>
        <button
          onClick={() => setCurrentFrame(82)}
          className="w-full px-2 py-1 bg-gray-600 hover:bg-gray-700 text-white text-xs rounded"
        >
          Frame 82 (Paused)
        </button>
      </div>
      
      <div className="mt-3 border-t border-gray-600 pt-2">
        <div className="text-xs text-gray-400 mb-1">Machines:</div>
        {currentData.filter(p => p.type !== 'conveyor').slice(0, 5).map(point => (
          <div key={point.id} className="text-xs flex justify-between">
            <span>{point.id}</span>
            <span className={`font-bold ${
              point.status === 'critical' ? 'text-red-400' :
              point.status === 'warning' ? 'text-yellow-400' :
              point.status === 'paused' ? 'text-gray-400' : 'text-green-400'
            }`}>{point.status}</span>
          </div>
        ))}
      </div>
        </div>
      )}
    </div>
  );
};

export default DebugPanel;
