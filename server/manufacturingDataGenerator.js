// Manufacturing Digital Twin - Synthetic Sensor Data Generator

class ManufacturingDataGenerator {
  constructor() {
    this.machines = [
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
    
    this.conveyorBelt = [
      { id: 'C1', x: -2, z: -2 }, { id: 'C2', x: -1, z: -2 },
      { id: 'C3', x: 0, z: -2 }, { id: 'C4', x: 1, z: -2 },
      { id: 'C5', x: 2, z: -2 }, { id: 'C6', x: 2, z: -1 },
      { id: 'C7', x: 2, z: 0 }, { id: 'C8', x: 2, z: 1 },
      { id: 'C9', x: 2, z: 2 }
    ];
    
    this.anomalyMode = false;
    this.pausedMachines = new Set();
  }
  
  // Generate sensor data for a single machine
  generateMachineSensor(machine, timestamp) {
    const baseTemp = 45;
    const baseVibration = 0.5;
    const baseSpeed = 100;
    
    // Add time-based variation
    const timeVariation = Math.sin(timestamp * 0.1) * 5;
    
    // Check if machine is paused
    const isPaused = this.pausedMachines.has(machine.id);
    
    // Simulate anomaly
    let anomalyFactor = 1;
    if (this.anomalyMode && Math.random() > 0.7) {
      anomalyFactor = 1.5 + Math.random() * 0.5;
    }
    
    const temperature = isPaused ? 25 : baseTemp + timeVariation + (Math.random() * 10 - 5) * anomalyFactor;
    const vibration = isPaused ? 0 : baseVibration + (Math.random() * 0.3 - 0.15) * anomalyFactor;
    const speed = isPaused ? 0 : baseSpeed + (Math.random() * 20 - 10);
    const power = isPaused ? 0 : 50 + (Math.random() * 30);
    
    // Determine status
    let status = 'normal';
    if (isPaused) {
      status = 'paused';
    } else if (temperature > 60 || vibration > 1.0) {
      status = 'warning';
    } else if (temperature > 70 || vibration > 1.5) {
      status = 'critical';
    }
    
    // Map status to value for visualization (0-8 scale)
    const valueMap = {
      'paused': 0,
      'normal': 3 + Math.random() * 2,
      'warning': 5.5 + Math.random() * 1,
      'critical': 7 + Math.random() * 1
    };
    
    return {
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
    };
  }
  
  // Generate conveyor belt data
  generateConveyorData(timestamp) {
    return this.conveyorBelt.map((point, index) => {
      const flow = Math.sin(timestamp * 0.2 + index * 0.5) * 0.5 + 0.5;
      const speed = this.anomalyMode && Math.random() > 0.8 ? flow * 0.3 : flow;
      
      return {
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
      };
    });
  }
  
  // Generate complete frame
  generateFrame(frameIndex) {
    const machineData = this.machines.map(machine => 
      this.generateMachineSensor(machine, frameIndex)
    );
    
    const conveyorData = this.generateConveyorData(frameIndex);
    
    return [...machineData, ...conveyorData];
  }
  
  // Generate full dataset
  generateDataset(frames = 100) {
    const dataset = [];
    for (let i = 0; i < frames; i++) {
      dataset.push(this.generateFrame(i));
    }
    return dataset;
  }
  
  // Enable/disable anomaly mode
  setAnomalyMode(enabled) {
    this.anomalyMode = enabled;
  }
  
  // Pause/resume specific machine
  toggleMachine(machineId) {
    if (this.pausedMachines.has(machineId)) {
      this.pausedMachines.delete(machineId);
    } else {
      this.pausedMachines.add(machineId);
    }
  }
  
  // Get machine list
  getMachines() {
    return this.machines;
  }
}

module.exports = ManufacturingDataGenerator;
