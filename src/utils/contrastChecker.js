// Utility to calculate WCAG contrast ratio between two hex colors

// Convert hex (#rrggbb) → RGB [0-255]
function hexToRgb(hex) {
  let cleanHex = hex.replace("#", "");
  if (cleanHex.length === 3) {
    cleanHex = cleanHex.split("").map((c) => c + c).join("");
  }
  const num = parseInt(cleanHex, 16);
  return [
    (num >> 16) & 255, // R
    (num >> 8) & 255,  // G
    num & 255,         // B
  ];
}

// Relative luminance
function luminance([r, g, b]) {
  const toLinear = (c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  const [R, G, B] = [toLinear(r), toLinear(g), toLinear(b)];
  return 0.2126 * R + 0.7152 * G + 0.0722 * B;
}

// Contrast ratio formula
export function getContrastRatio(hex1, hex2) {
  const lum1 = luminance(hexToRgb(hex1));
  const lum2 = luminance(hexToRgb(hex2));
  const brighter = Math.max(lum1, lum2);
  const darker = Math.min(lum1, lum2);
  return (brighter + 0.05) / (darker + 0.05);
}

// Check if ratio meets WCAG (normal text AA = 4.5:1)
export function isAccessibleContrast(hex1, hex2, threshold = 4.5) {
  return getContrastRatio(hex1, hex2) >= threshold;
}
