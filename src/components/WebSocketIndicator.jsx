import React, { useState, useEffect } from 'react';
import websocketClient from '../utils/websocketClient';
import useDataStore from '../store/dataStore';
import { useRef } from 'react';

const WebSocketIndicator = () => {
  const [connected, setConnected] = useState(false);
  const [enabled, setEnabled] = useState(false);
  const { addAlert, importData, setCurrentFrame } = useDataStore();
  const lastFrameRef = useRef(0);
  
  useEffect(() => {
    if (!enabled) return;
    
    try {
      websocketClient.connect();
      
      websocketClient.on('connected', (status) => {
        setConnected(status);
        if (status) {
          addAlert({
            type: 'info',
            title: 'WebSocket Connected',
            message: 'Real-time data streaming is now active'
          });
        }
      });
      
      websocketClient.on('data-update', (newData) => {
        importData(newData);
        addAlert({
          type: 'info',
          title: 'Connected',
          message: 'Loaded 100 frames of manufacturing data'
        });
      });
      
      websocketClient.on('frame-update', ({ frame, data }) => {
        console.log('Frame update:', frame);
        // Update the specific frame in the dataset
        const currentData = useDataStore.getState().data;
        const newData = [...currentData];
        newData[frame] = data;
        importData(newData);
        
        // Auto-advance to the new frame
        setCurrentFrame(frame);
        lastFrameRef.current = frame;
      });
      
      websocketClient.on('alert', (alert) => {
        addAlert(alert);
      });
    } catch (error) {
      console.log('WebSocket error:', error);
    }
    
    return () => {
      websocketClient.disconnect();
    };
  }, [enabled, addAlert, importData]);
  
  const toggleConnection = () => {
    if (enabled) {
      websocketClient.disconnect();
      setEnabled(false);
      setConnected(false);
    } else {
      setEnabled(true);
    }
  };
  
  return (
    <div className="flex items-center gap-2">
      <button
        onClick={toggleConnection}
        className={`px-3 py-1.5 rounded text-sm font-medium transition-colors ${
          connected 
            ? 'bg-green-600 hover:bg-green-700 text-white' 
            : 'bg-gray-700 hover:bg-gray-600 text-gray-300'
        }`}
        title={connected ? 'Connected to live server' : 'Using demo data (click to connect to server)'}
      >
        <div className="flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full ${connected ? 'bg-green-300 animate-pulse' : 'bg-gray-500'}`} />
          <span>{connected ? 'Live' : 'Demo'}</span>
        </div>
      </button>
    </div>
  );
};

export default WebSocketIndicator;
