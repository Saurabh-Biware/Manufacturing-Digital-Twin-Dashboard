// Generate sample time-series data for visualization
export const generateSampleData = (timeSteps = 100) => {
  const data = [];
  const gridSize = 10;
  
  for (let t = 0; t < timeSteps; t++) {
    const frameData = [];
    
    for (let x = 0; x < gridSize; x++) {
      for (let z = 0; z < gridSize; z++) {
        const wave1 = Math.sin((x + t * 0.1) * 0.5) * Math.cos((z + t * 0.1) * 0.5);
        const wave2 = Math.sin((x - t * 0.15) * 0.3) * Math.cos((z - t * 0.15) * 0.3);
        const value = (wave1 + wave2) * 2 + 3 + Math.random() * 0.5;
        
        frameData.push({
          x: x - gridSize / 2,
          z: z - gridSize / 2,
          value: value,
          id: `${x}-${z}`,
          label: `Point (${x}, ${z})`,
        });
      }
    }
    
    data.push(frameData);
  }
  
  return data;
};

// Get color based on value
export const getColorFromValue = (value, min = 0, max = 8) => {
  const normalized = (value - min) / (max - min);
  const hue = (1 - normalized) * 240; // Blue to Red
  return `hsl(${hue}, 80%, 50%)`;
};
