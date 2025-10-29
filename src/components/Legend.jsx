const Legend = () => {
  const statuses = [
    { name: 'Normal', color: '#10b981', icon: '🟢', desc: 'Operating normally' },
    { name: 'Warning', color: '#f59e0b', icon: '🟡', desc: 'Elevated readings' },
    { name: 'Critical', color: '#ef4444', icon: '🔴', desc: 'Immediate attention' },
    { name: 'Paused', color: '#6b7280', icon: '⚪', desc: 'Offline/Maintenance' }
  ];
  
  const equipment = [
    { icon: '🔧', name: 'CNC Machines', count: 2 },
    { icon: '🤖', name: 'Robotic Arms', count: 1 },
    { icon: '🔩', name: 'Assembly', count: 2 },
    { icon: '✅', name: 'Quality Check', count: 1 },
    { icon: '📦', name: 'Packaging', count: 2 },
    { icon: '🚚', name: 'Shipping Dock', count: 1 }
  ];
  
  return (
    <div className="absolute top-24 right-4 bg-gray-900 bg-opacity-95 p-4 rounded-lg shadow-xl border border-gray-700 z-10 max-w-xs">
      <h3 className="text-white text-sm font-semibold mb-3">📊 Status Legend</h3>
      <div className="flex flex-col gap-2 mb-4">
        {statuses.map(({ name, color, icon, desc }) => (
          <div key={name} className="flex items-center gap-2">
            <span className="text-lg">{icon}</span>
            <div className="flex-1">
              <div className="text-white text-xs font-medium">{name}</div>
              <div className="text-gray-400 text-xs">{desc}</div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="pt-3 border-t border-gray-700">
        <h4 className="text-white text-xs font-semibold mb-2">🏭 Equipment</h4>
        <div className="grid grid-cols-2 gap-2">
          {equipment.map(({ icon, name, count }) => (
            <div key={name} className="text-xs">
              <span className="mr-1">{icon}</span>
              <span className="text-gray-300">{count}x {name}</span>
            </div>
          ))}
        </div>
      </div>
      
      <div className="mt-3 pt-3 border-t border-gray-700">
        <div className="text-gray-400 text-xs">
          <div>👷 6 Workers</div>
          <div>📦 3 Products in Pipeline</div>
          <div>🚛 2 Delivery Trucks</div>
          <div>⏱️ 100 Time Frames</div>
        </div>
      </div>
    </div>
  );
};

export default Legend;
