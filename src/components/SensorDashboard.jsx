import React, { useState, useEffect } from 'react';
import useDataStore from '../store/dataStore';

const SensorDashboard = () => {
  const { data, currentFrame } = useDataStore();
  const [selectedMachine, setSelectedMachine] = useState(null);
  const [isOpen, setIsOpen] = useState(false);
  
  const currentData = data[currentFrame] || [];
  const machines = currentData.filter(d => d.type !== 'conveyor');
  
  useEffect(() => {
    if (machines.length > 0 && !selectedMachine) {
      setSelectedMachine(machines[0]);
    }
  }, [machines, selectedMachine]);
  
  const getStatusColor = (status) => {
    switch (status) {
      case 'critical': return 'text-red-500';
      case 'warning': return 'text-yellow-500';
      case 'paused': return 'text-gray-500';
      default: return 'text-green-500';
    }
  };
  
  const getStatusIcon = (status) => {
    switch (status) {
      case 'critical': return '🔴';
      case 'warning': return '⚠️';
      case 'paused': return '⏸️';
      default: return '✅';
    }
  };
  
  return (
    <div className="absolute top-24 left-4 z-10 max-w-sm">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="px-4 py-2 bg-gray-800 hover:bg-gray-700 text-white rounded-lg shadow-lg transition-colors flex items-center gap-2"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
        Sensors
      </button>
      
      {isOpen && (
        <div className="mt-2 bg-gray-800 rounded-lg shadow-xl p-4 w-80 max-h-96 overflow-y-auto">
          <h3 className="text-white font-semibold mb-3">📊 Live Sensor Data</h3>
          
          {/* Machine Selector */}
          <select
            value={selectedMachine?.id || ''}
            onChange={(e) => {
              const machine = machines.find(m => m.id === e.target.value);
              setSelectedMachine(machine);
            }}
            className="w-full px-3 py-2 bg-gray-700 text-white rounded mb-4 text-sm"
          >
            {machines.map(machine => (
              <option key={machine.id} value={machine.id}>
                {machine.label}
              </option>
            ))}
          </select>
          
          {selectedMachine && (
            <div className="space-y-3">
              {/* Status */}
              <div className="bg-gray-700 rounded p-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-400 text-xs">Status</span>
                  <span className={`text-sm font-semibold ${getStatusColor(selectedMachine.status)}`}>
                    {getStatusIcon(selectedMachine.status)} {selectedMachine.status.toUpperCase()}
                  </span>
                </div>
              </div>
              
              {/* Sensors */}
              {selectedMachine.sensors && (
                <>
                  <div className="bg-gray-700 rounded p-3">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-gray-400 text-xs">Temperature</span>
                      <span className={`text-sm font-mono ${
                        selectedMachine.sensors.temperature > 60 ? 'text-red-400' : 
                        selectedMachine.sensors.temperature > 50 ? 'text-yellow-400' : 'text-green-400'
                      }`}>
                        {selectedMachine.sensors.temperature}°C
                      </span>
                    </div>
                    <div className="w-full bg-gray-600 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full ${
                          selectedMachine.sensors.temperature > 60 ? 'bg-red-500' : 
                          selectedMachine.sensors.temperature > 50 ? 'bg-yellow-500' : 'bg-green-500'
                        }`}
                        style={{ width: `${Math.min((selectedMachine.sensors.temperature / 80) * 100, 100)}%` }}
                      />
                    </div>
                  </div>
                  
                  <div className="bg-gray-700 rounded p-3">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-gray-400 text-xs">Vibration</span>
                      <span className={`text-sm font-mono ${
                        selectedMachine.sensors.vibration > 1.0 ? 'text-red-400' : 
                        selectedMachine.sensors.vibration > 0.7 ? 'text-yellow-400' : 'text-green-400'
                      }`}>
                        {selectedMachine.sensors.vibration} Hz
                      </span>
                    </div>
                    <div className="w-full bg-gray-600 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full ${
                          selectedMachine.sensors.vibration > 1.0 ? 'bg-red-500' : 
                          selectedMachine.sensors.vibration > 0.7 ? 'bg-yellow-500' : 'bg-green-500'
                        }`}
                        style={{ width: `${Math.min((selectedMachine.sensors.vibration / 2) * 100, 100)}%` }}
                      />
                    </div>
                  </div>
                  
                  <div className="bg-gray-700 rounded p-3">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-gray-400 text-xs">Speed</span>
                      <span className="text-sm font-mono text-blue-400">
                        {selectedMachine.sensors.speed} RPM
                      </span>
                    </div>
                    <div className="w-full bg-gray-600 rounded-full h-2">
                      <div
                        className="h-2 rounded-full bg-blue-500"
                        style={{ width: `${(selectedMachine.sensors.speed / 120) * 100}%` }}
                      />
                    </div>
                  </div>
                  
                  <div className="bg-gray-700 rounded p-3">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-gray-400 text-xs">Power Consumption</span>
                      <span className="text-sm font-mono text-purple-400">
                        {selectedMachine.sensors.power} kW
                      </span>
                    </div>
                    <div className="w-full bg-gray-600 rounded-full h-2">
                      <div
                        className="h-2 rounded-full bg-purple-500"
                        style={{ width: `${(selectedMachine.sensors.power / 100) * 100}%` }}
                      />
                    </div>
                  </div>
                </>
              )}
              
              {/* Timestamp */}
              <div className="text-gray-500 text-xs text-center pt-2 border-t border-gray-700">
                Last updated: {new Date(selectedMachine.timestamp).toLocaleTimeString()}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SensorDashboard;
