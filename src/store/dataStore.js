import { create } from 'zustand';
import { generateManufacturingData } from '../utils/manufacturingDataGenerator';

const useDataStore = create((set, get) => ({
  timeSteps: 100,
  currentFrame: 0,
  data: generateManufacturingData(100),
  isPlaying: false,
  annotations: [],
  filters: {
    minValue: 0,
    maxValue: 8,
    timeRange: [0, 99],
    activeLayer: 'all'
  },
  alerts: [],
  
  setCurrentFrame: (frame) => set({ currentFrame: frame }),
  setIsPlaying: (playing) => set({ isPlaying: playing }),
  
  nextFrame: () => set((state) => ({
    currentFrame: (state.currentFrame + 1) % state.timeSteps
  })),
  
  // Data import/export
  importData: (newData) => set({ 
    data: newData, 
    timeSteps: newData.length,
    currentFrame: 0 
  }),
  
  // Annotations
  addAnnotation: (annotation) => set((state) => ({
    annotations: [...state.annotations, { ...annotation, id: Date.now() }]
  })),
  
  updateAnnotation: (id, updates) => set((state) => ({
    annotations: state.annotations.map(a => a.id === id ? { ...a, ...updates } : a)
  })),
  
  deleteAnnotation: (id) => set((state) => ({
    annotations: state.annotations.filter(a => a.id !== id)
  })),
  
  // Filters
  setFilters: (filters) => set((state) => ({
    filters: { ...state.filters, ...filters }
  })),
  
  // Alerts
  addAlert: (alert) => set((state) => ({
    alerts: [...state.alerts, { ...alert, id: Date.now(), timestamp: new Date() }]
  })),
  
  clearAlert: (id) => set((state) => ({
    alerts: state.alerts.filter(a => a.id !== id)
  })),
  
  // Get filtered data
  getFilteredData: () => {
    const state = get();
    const { data, filters, currentFrame } = state;
    
    if (!data[currentFrame]) return [];
    
    return data[currentFrame].filter(point => 
      point.value >= filters.minValue && 
      point.value <= filters.maxValue
    );
  }
}));

export default useDataStore;
