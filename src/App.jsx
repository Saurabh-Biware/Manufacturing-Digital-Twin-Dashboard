import React, { useState } from 'react';
import Scene3D from './components/Scene3D';
import TimeScrubber from './components/TimeScrubber';
import Tooltip from './components/Tooltip';
import Legend from './components/Legend';
import Header from './components/Header';
import AlertPanel from './components/AlertPanel';
import WebSocketIndicator from './components/WebSocketIndicator';
import ManufacturingControls from './components/ManufacturingControls';
import SensorDashboard from './components/SensorDashboard';
import DebugPanel from './components/DebugPanel';
import useDataStore from './store/dataStore';

function App() {
  const [tooltipData, setTooltipData] = useState({ show: false });
  
  return (
    <div className="w-full h-full bg-gray-950 flex flex-col">
      {/* Top Bar */}
      <div className="bg-gray-900 border-b border-gray-700 p-4 flex justify-between items-center gap-4 z-20">
        <Header />
        <div className="flex gap-2 items-center flex-wrap">
          <WebSocketIndicator />
          <button
            onClick={() => {
              const data = useDataStore.getState().data;
              const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
              const url = URL.createObjectURL(blob);
              const a = document.createElement('a');
              a.href = url;
              a.download = 'manufacturing-data.json';
              a.click();
              URL.revokeObjectURL(url);
            }}
            className="px-3 py-1.5 bg-green-600 hover:bg-green-700 text-white text-sm rounded transition-colors"
            title="Export Data as JSON"
          >
            <svg className="w-4 h-4 inline mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Export JSON
          </button>
        </div>
      </div>
      
      {/* Overlay Panels */}
      <Legend />
      <SensorDashboard />
      <ManufacturingControls />
      <AlertPanel />
      <DebugPanel />
      
      {/* 3D Canvas */}
      <div className="flex-1 relative">
        <Scene3D onHover={setTooltipData} />
        <Tooltip data={tooltipData} />
      </div>
      
      {/* Time Scrubber Controls */}
      <TimeScrubber />
    </div>
  );
}

export default App;
