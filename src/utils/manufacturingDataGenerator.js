// Client-side manufacturing data generator for demo purposes

export const generateManufacturingData = (frames = 100) => {
  const machines = [
    { id: 'M1', name: 'CNC Machine 1', type: 'cnc', x: -4, z: -4 },
    { id: 'M2', name: 'CNC Machine 2', type: 'cnc', x: -4, z: 0 },
    { id: 'M3', name: 'Robotic Arm 1', type: 'robot', x: -4, z: 4 },
    { id: 'M4', name: 'Assembly Station 1', type: 'assembly', x: 0, z: -4 },
    { id: 'M5', name: 'Assembly Station 2', type: 'assembly', x: 0, z: 0 },
    { id: 'M6', name: 'Quality Check', type: 'quality', x: 0, z: 4 },
    { id: 'M7', name: 'Packaging Unit 1', type: 'packaging', x: 4, z: -4 },
    { id: 'M8', name: 'Packaging Unit 2', type: 'packaging', x: 4, z: 0 },
    { id: 'M9', name: 'Conveyor System', type: 'conveyor', x: 4, z: 4 }
  ];
  
  const conveyorBelt = [
    { id: 'C1', x: -2, z: -2 }, { id: 'C2', x: -1, z: -2 },
    { id: 'C3', x: 0, z: -2 }, { id: 'C4', x: 1, z: -2 },
    { id: 'C5', x: 2, z: -2 }, { id: 'C6', x: 2, z: -1 },
    { id: 'C7', x: 2, z: 0 }, { id: 'C8', x: 2, z: 1 },
    { id: 'C9', x: 2, z: 2 }
  ];
  
  const dataset = [];
  
  for (let t = 0; t < frames; t++) {
    const frameData = [];
    
    // Generate machine data
    machines.forEach((machine, idx) => {
      const timeVariation = Math.sin(t * 0.1) * 5;
      const baseTemp = 45 + timeVariation + (Math.random() * 10 - 5);
      const baseVibration = 0.5 + (Math.random() * 0.3 - 0.15);
      const baseSpeed = 100 + (Math.random() * 20 - 10);
      const basePower = 50 + (Math.random() * 30);
      
      // Simulate occasional warnings/critical states
      let status = 'normal';
      let statusMultiplier = 1;
      
      if (t > 30 && t < 40 && idx === 0) {
        status = 'warning';
        statusMultiplier = 1.3;
      } else if (t > 60 && t < 70 && idx === 2) {
        status = 'critical';
        statusMultiplier = 1.6;
      } else if (t > 80 && t < 85 && idx === 4) {
        status = 'paused';
        statusMultiplier = 0;
      }
      
      const temperature = statusMultiplier === 0 ? 25 : baseTemp * statusMultiplier;
      const vibration = statusMultiplier === 0 ? 0 : baseVibration * statusMultiplier;
      const speed = statusMultiplier === 0 ? 0 : baseSpeed;
      const power = statusMultiplier === 0 ? 0 : basePower;
      
      const valueMap = {
        'paused': 0,
        'normal': 3 + Math.random() * 2,
        'warning': 5.5 + Math.random() * 1,
        'critical': 7 + Math.random() * 1
      };
      
      frameData.push({
        x: machine.x,
        z: machine.z,
        value: valueMap[status],
        id: machine.id,
        label: machine.name,
        type: machine.type,
        sensors: {
          temperature: parseFloat(temperature.toFixed(2)),
          vibration: parseFloat(vibration.toFixed(3)),
          speed: parseFloat(speed.toFixed(1)),
          power: parseFloat(power.toFixed(1))
        },
        status,
        timestamp: Date.now()
      });
    });
    
    // Generate conveyor data
    conveyorBelt.forEach((point, index) => {
      const flow = Math.sin(t * 0.2 + index * 0.5) * 0.5 + 0.5;
      const speed = flow;
      
      frameData.push({
        x: point.x,
        z: point.z,
        value: speed * 4 + 1,
        id: point.id,
        label: `Conveyor ${point.id}`,
        type: 'conveyor',
        sensors: {
          speed: parseFloat((speed * 100).toFixed(1)),
          items: Math.floor(Math.random() * 10)
        },
        status: speed > 0.3 ? 'normal' : 'slow',
        timestamp: Date.now()
      });
    });
    
    dataset.push(frameData);
  }
  
  return dataset;
};
