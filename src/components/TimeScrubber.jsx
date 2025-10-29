import React, { useEffect, useRef } from 'react';
import useDataStore from '../store/dataStore';
import { useThrottle } from '../hooks/useThrottle';

const TimeScrubber = () => {
  const { currentFrame, timeSteps, isPlaying, setCurrentFrame, setIsPlaying, nextFrame } = useDataStore();
  const animationRef = useRef();
  
  // Throttled frame update for smooth scrubbing
  const throttledSetFrame = useThrottle((value) => {
    setCurrentFrame(parseInt(value));
  }, 16); // ~60fps
  
  // Animation loop for play functionality
  useEffect(() => {
    if (isPlaying) {
      const animate = () => {
        nextFrame();
        animationRef.current = setTimeout(animate, 50);
      };
      animate();
    }
    
    return () => {
      if (animationRef.current) {
        clearTimeout(animationRef.current);
      }
    };
  }, [isPlaying, nextFrame]);
  
  const handleSliderChange = (e) => {
    throttledSetFrame(e.target.value);
  };
  
  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      setCurrentFrame(Math.max(0, currentFrame - 1));
    } else if (e.key === 'ArrowRight') {
      setCurrentFrame(Math.min(timeSteps - 1, currentFrame + 1));
    } else if (e.key === ' ') {
      e.preventDefault();
      setIsPlaying(!isPlaying);
    }
  };
  
  return (
    <div className="w-full bg-gray-900 border-t border-gray-700 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-4">
          {/* Play/Pause Button */}
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
            aria-label={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? (
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
              </svg>
            )}
          </button>
          
          {/* Frame Counter */}
          <div className="text-white font-mono text-sm min-w-[120px]">
            Frame: <span className="text-blue-400 font-bold">{currentFrame + 1}</span> / {timeSteps}
          </div>
          
          {/* Slider */}
          <div className="flex-1 relative">
            <input
              type="range"
              min="0"
              max={timeSteps - 1}
              value={currentFrame}
              onChange={handleSliderChange}
              onKeyDown={handleKeyDown}
              className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer slider"
              aria-label="Time scrubber"
              aria-valuemin="0"
              aria-valuemax={timeSteps - 1}
              aria-valuenow={currentFrame}
            />
            <div 
              className="absolute top-0 left-0 h-2 bg-blue-600 rounded-lg pointer-events-none"
              style={{ width: `${(currentFrame / (timeSteps - 1)) * 100}%` }}
            />
          </div>
          
          {/* Reset Button */}
          <button
            onClick={() => setCurrentFrame(0)}
            className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-gray-500"
            aria-label="Reset to start"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
          </button>
        </div>
        
        {/* Instructions */}
        <div className="mt-4 text-gray-400 text-xs text-center">
          Use arrow keys (← →) to navigate frames | Space to play/pause | Mouse to rotate view
        </div>
      </div>
      
      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: #3b82f6;
          cursor: pointer;
          position: relative;
          z-index: 10;
        }
        
        .slider::-moz-range-thumb {
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: #3b82f6;
          cursor: pointer;
          border: none;
          position: relative;
          z-index: 10;
        }
        
        .slider:focus::-webkit-slider-thumb {
          box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.5);
        }
        
        .slider:focus::-moz-range-thumb {
          box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.5);
        }
      `}</style>
    </div>
  );
};

export default TimeScrubber;
