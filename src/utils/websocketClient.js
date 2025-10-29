import { io } from 'socket.io-client';

class WebSocketClient {
  constructor() {
    this.socket = null;
    this.listeners = new Map();
  }
  
  connect(url = window.location.origin) {
    this.socket = io(url, {
      path: '/socket.io',
      transports: ['polling', 'websocket'],
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionAttempts: 5
    });
    
    this.socket.on('connect', () => {
      console.log('WebSocket connected');
      this.emit('connected', true);
    });
    
    this.socket.on('disconnect', () => {
      console.log('WebSocket disconnected');
      this.emit('connected', false);
    });
    
    this.socket.on('data-update', (data) => {
      this.emit('data-update', data);
    });
    
    this.socket.on('frame-update', (data) => {
      this.emit('frame-update', data);
    });
    
    this.socket.on('alert', (alert) => {
      this.emit('alert', alert);
    });
    
    this.socket.on('machines-list', (machines) => {
      this.emit('machines-list', machines);
    });
    
    this.socket.on('connect_error', (error) => {
      console.log('Connection error:', error.message);
    });
    
    this.socket.on('error', (error) => {
      console.log('Socket error:', error);
    });
    
    return this;
  }
  
  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
  }
  
  on(event, callback) {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, []);
    }
    this.listeners.get(event).push(callback);
  }
  
  off(event, callback) {
    if (this.listeners.has(event)) {
      const callbacks = this.listeners.get(event);
      const index = callbacks.indexOf(callback);
      if (index > -1) {
        callbacks.splice(index, 1);
      }
    }
  }
  
  emit(event, data) {
    if (this.listeners.has(event)) {
      this.listeners.get(event).forEach(callback => callback(data));
    }
  }
  
  send(event, data) {
    if (this.socket && this.socket.connected) {
      this.socket.emit(event, data);
    }
  }
}

export default new WebSocketClient();
