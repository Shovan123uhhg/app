/**
 * Color name to hex value mapping for visual color swatches
 * This maps common color names to their hex equivalents
 */

export const colorMap: Record<string, string> = {
  // Primary Colors
  red: '#EF4444',
  blue: '#3B82F6',
  green: '#22C55E',
  yellow: '#EAB308',
  orange: '#F97316',
  purple: '#A855F7',
  pink: '#EC4899',
  
  // Neutral Colors
  black: '#171717',
  white: '#FFFFFF',
  gray: '#6B7280',
  grey: '#6B7280',
  
  // Dark Variants
  'dark-blue': '#1E3A5F',
  'dark-green': '#166534',
  'dark-red': '#991B1B',
  'dark-gray': '#374151',
  'dark-grey': '#374151',
  'dark-purple': '#6B21A8',
  
  // Light Variants
  'light-blue': '#93C5FD',
  'light-green': '#86EFAC',
  'light-pink': '#FBCFE8',
  'light-gray': '#D1D5DB',
  'light-grey': '#D1D5DB',
  
  // Navy and Denim
  navy: '#1E3A5F',
  'navy-blue': '#1E40AF',
  denim: '#1565C0',
  indigo: '#4F46E5',
  
  // Earth Tones
  brown: '#92400E',
  beige: '#D4B896',
  tan: '#D4A574',
  cream: '#FFF7ED',
  khaki: '#A3A384',
  olive: '#6B7B3E',
  
  // Pastels
  lavender: '#C4B5FD',
  peach: '#FDBA74',
  mint: '#6EE7B7',
  coral: '#FB7185',
  salmon: '#FCA5A5',
  
  // Metallic
  gold: '#F59E0B',
  silver: '#9CA3AF',
  bronze: '#92400E',
  copper: '#C2410C',
  
  // Common Fashion Colors
  maroon: '#881337',
  burgundy: '#881337',
  teal: '#0D9488',
  turquoise: '#14B8A6',
  cyan: '#06B6D4',
  magenta: '#DB2777',
  violet: '#7C3AED',
  
  // Skin Tones (for nude/beige items)
  nude: '#E8C4A0',
  blush: '#FECDD3',
  
  // Patterns (using base colors)
  multicolor: '#8B5CF6',
  'multi-color': '#8B5CF6',
  pattern: '#6366F1',
  printed: '#6366F1',
};

/**
 * Get hex color from color name
 * @param colorName - The name of the color
 * @returns The hex color value or a default gray if not found
 */
export function getHexColor(colorName: string): string {
  const normalizedName = colorName.toLowerCase().trim();
  return colorMap[normalizedName] || '#9CA3AF'; // Default gray if color not found
}

/**
 * Check if a color name exists in the map
 * @param colorName - The name of the color
 * @returns Boolean indicating if the color exists
 */
export function isColorAvailable(colorName: string): boolean {
  const normalizedName = colorName.toLowerCase().trim();
  return normalizedName in colorMap;
}

/**
 * Get contrasting text color (black or white) for a given background color
 * @param hexColor - The hex color value
 * @returns 'black' or 'white' depending on contrast
 */
export function getContrastColor(hexColor: string): 'black' | 'white' {
  // Remove # if present
  const hex = hexColor.replace('#', '');
  
  // Parse RGB values
  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);
  
  // Calculate relative luminance
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  
  return luminance > 0.5 ? 'black' : 'white';
}

/**
 * Get a lighter or darker shade of a color
 * @param hexColor - The hex color value
 * @param percent - Positive for lighter, negative for darker
 * @returns The new hex color
 */
export function adjustColorShade(hexColor: string, percent: number): string {
  // Remove # if present
  const hex = hexColor.replace('#', '');
  
  // Parse RGB values
  let r = parseInt(hex.substring(0, 2), 16);
  let g = parseInt(hex.substring(2, 4), 16);
  let b = parseInt(hex.substring(4, 6), 16);
  
  // Adjust values
  const adjust = (value: number) => {
    const adjusted = value + (255 * percent) / 100;
    return Math.min(255, Math.max(0, Math.round(adjusted)));
  };
  
  r = adjust(r);
  g = adjust(g);
  b = adjust(b);
  
  // Convert back to hex
  const toHex = (value: number) => value.toString(16).padStart(2, '0');
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

export default colorMap;
