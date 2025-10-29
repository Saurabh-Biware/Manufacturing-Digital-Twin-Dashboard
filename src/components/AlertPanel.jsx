import React, { useEffect } from 'react';
import useDataStore from '../store/dataStore';
import gsap from 'gsap';

const AlertPanel = () => {
  const { alerts, clearAlert } = useDataStore();
  
  useEffect(() => {
    alerts.forEach((alert) => {
      const timer = setTimeout(() => {
        clearAlert(alert.id);
      }, 5000);
      
      return () => clearTimeout(timer);
    });
  }, [alerts, clearAlert]);
  
  if (alerts.length === 0) return null;
  
  return (
    <div className="fixed top-20 right-4 z-50 space-y-2 max-w-sm">
      {alerts.map((alert) => (
        <div
          key={alert.id}
          className={`p-4 rounded-lg shadow-xl border-l-4 animate-slide-in ${
            alert.type === 'error' ? 'bg-red-900 border-red-500' :
            alert.type === 'warning' ? 'bg-yellow-900 border-yellow-500' :
            'bg-blue-900 border-blue-500'
          }`}
        >
          <div className="flex justify-between items-start">
            <div className="flex-1">
              <h4 className="text-white font-semibold text-sm mb-1">{alert.title}</h4>
              <p className="text-gray-300 text-xs">{alert.message}</p>
            </div>
            <button
              onClick={() => clearAlert(alert.id)}
              className="text-gray-400 hover:text-white ml-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      ))}
      
      <style jsx>{`
        @keyframes slide-in {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
        
        .animate-slide-in {
          animation: slide-in 0.3s ease-out;
        }
      `}</style>
    </div>
  );
};

export default AlertPanel;
