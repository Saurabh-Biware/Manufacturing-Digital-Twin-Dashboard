import React, { useState } from 'react';
import websocketClient from '../utils/websocketClient';

const ManufacturingControls = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [anomalyMode, setAnomalyMode] = useState(false);
  const [machines, setMachines] = useState([]);
  
  const handleAnomalyToggle = () => {
    const newMode = !anomalyMode;
    setAnomalyMode(newMode);
    websocketClient.send('toggle-anomaly', newMode);
  };
  
  const handleMachineToggle = (machineId) => {
    websocketClient.send('toggle-machine', machineId);
  };
  
  return (
    <div className="absolute top-[420px] left-4 z-10 max-w-xs">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow-lg transition-colors flex items-center gap-2"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
        </svg>
        Scenarios
      </button>
      
      {isOpen && (
        <div className="mt-2 bg-gray-800 rounded-lg shadow-xl p-4 w-72">
          <h3 className="text-white font-semibold mb-3">🏭 Manufacturing Controls</h3>
          
          {/* Anomaly Mode Toggle */}
          <div className="mb-4 p-3 bg-gray-700 rounded">
            <div className="flex justify-between items-center mb-2">
              <span className="text-white text-sm font-medium">Anomaly Simulation</span>
              <button
                onClick={handleAnomalyToggle}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  anomalyMode ? 'bg-red-600' : 'bg-gray-600'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    anomalyMode ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
            <p className="text-gray-400 text-xs">
              {anomalyMode ? '⚠️ Injecting faults and anomalies' : 'Normal operation mode'}
            </p>
          </div>
          
          {/* Quick Scenarios */}
          <div className="space-y-2">
            <h4 className="text-gray-300 text-xs font-semibold mb-2">Quick Scenarios:</h4>
            
            <button
              onClick={() => handleMachineToggle('M1')}
              className="w-full px-3 py-2 bg-gray-700 hover:bg-gray-600 text-white text-sm rounded transition-colors text-left"
            >
              🔧 Toggle CNC Machine 1
            </button>
            
            <button
              onClick={() => handleMachineToggle('M3')}
              className="w-full px-3 py-2 bg-gray-700 hover:bg-gray-600 text-white text-sm rounded transition-colors text-left"
            >
              🤖 Toggle Robotic Arm
            </button>
            
            <button
              onClick={() => handleMachineToggle('M9')}
              className="w-full px-3 py-2 bg-gray-700 hover:bg-gray-600 text-white text-sm rounded transition-colors text-left"
            >
              📦 Toggle Conveyor System
            </button>
          </div>
          
          {/* Info */}
          <div className="mt-4 pt-4 border-t border-gray-700">
            <p className="text-gray-400 text-xs">
              💡 Toggle machines to simulate maintenance or failures. Enable anomaly mode to inject random faults.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManufacturingControls;
