/**
 * Creates a placeholder image with text
 * @param {number} width - Width of the placeholder
 * @param {number} height - Height of the placeholder
 * @param {string} text - Text to display on the placeholder
 * @returns {string} Data URL of the placeholder image
 */
export const createPlaceholderImage = (width = 200, height = 200, text = '') => {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  
  // Background color
  ctx.fillStyle = '#f5f5f5';
  ctx.fillRect(0, 0, width, height);
  
  // Border
  ctx.strokeStyle = '#ddd';
  ctx.lineWidth = 1;
  ctx.strokeRect(0, 0, width, height);
  
  // Text
  if (text) {
    ctx.fillStyle = '#999';
    ctx.font = '14px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    
    // Split text into multiple lines if needed
    const maxCharsPerLine = 20;
    const words = text.split(' ');
    let line = '';
    let y = height / 2 - (Math.ceil(words.length / 2) * 16) + 16;
    
    for (let i = 0; i < words.length; i++) {
      const testLine = line + words[i] + ' ';
      const metrics = ctx.measureText(testLine);
      const testWidth = metrics.width;
      
      if (testWidth > width - 20 || testLine.length > maxCharsPerLine) {
        ctx.fillText(line, width / 2, y);
        line = words[i] + ' ';
        y += 20;
      } else {
        line = testLine;
      }
    }
    ctx.fillText(line, width / 2, y);
  }
  
  return canvas.toDataURL('image/png');
};

// Predefined placeholders
export const placeholders = {
  logo: (text = 'Logo') => createPlaceholderImage(200, 100, text),
  illustration: (text = 'Illustration') => createPlaceholderImage(400, 300, text)
};
