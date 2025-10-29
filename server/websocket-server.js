// Manufacturing Digital Twin WebSocket Server
// Run with: node server/websocket-server.js

const { Server } = require('socket.io');
const http = require('http');
const ManufacturingDataGenerator = require('./manufacturingDataGenerator');

const server = http.createServer();
const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
});

const PORT = 3001;
const generator = new ManufacturingDataGenerator();

let currentFrame = 0;
const TOTAL_FRAMES = 100;

io.on('connection', (socket) => {
  console.log('🏭 Manufacturing client connected:', socket.id);
  
  // Send initial dataset
  const initialData = generator.generateDataset(TOTAL_FRAMES);
  socket.emit('data-update', initialData);
  socket.emit('machines-list', generator.getMachines());
  
  // Real-time streaming every 2 seconds
  const streamInterval = setInterval(() => {
    currentFrame = (currentFrame + 1) % TOTAL_FRAMES;
    const frameData = generator.generateFrame(currentFrame);
    
    socket.emit('frame-update', {
      frame: currentFrame,
      data: frameData
    });
    
    // Check for alerts
    frameData.forEach(point => {
      if (point.status === 'critical') {
        socket.emit('alert', {
          type: 'error',
          title: 'Critical Alert',
          message: `${point.label}: Temperature ${point.sensors.temperature}°C - Immediate attention required!`
        });
      } else if (point.status === 'warning') {
        socket.emit('alert', {
          type: 'warning',
          title: 'Warning',
          message: `${point.label}: Elevated readings detected`
        });
      }
    });
  }, 2000);
  
  // Handle scenario controls
  socket.on('toggle-anomaly', (enabled) => {
    generator.setAnomalyMode(enabled);
    console.log('🔧 Anomaly mode:', enabled ? 'ENABLED' : 'DISABLED');
    socket.emit('alert', {
      type: 'info',
      title: 'Scenario Changed',
      message: enabled ? 'Anomaly simulation activated' : 'Normal operation resumed'
    });
  });
  
  socket.on('toggle-machine', (machineId) => {
    generator.toggleMachine(machineId);
    console.log('🔧 Machine toggled:', machineId);
    socket.emit('alert', {
      type: 'info',
      title: 'Machine Status Changed',
      message: `Machine ${machineId} toggled`
    });
  });
  
  socket.on('disconnect', () => {
    console.log('🏭 Client disconnected:', socket.id);
    clearInterval(streamInterval);
  });
});

server.listen(PORT, () => {
  console.log(`🏭 Manufacturing Digital Twin Server running on port ${PORT}`);
  console.log(`📊 Streaming sensor data every 2 seconds`);
  console.log(`🔧 Scenario controls enabled`);
});
