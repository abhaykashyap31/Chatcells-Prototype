// Preset font families
export const FONT_FAMILIES = [
  "Arial, sans-serif",
  "Georgia, serif",
  "Courier New, monospace",
  "Tahoma, sans-serif",
  "Verdana, sans-serif",
];

// Default config values
export const DEFAULT_CONFIG = {
  appName: "ChatCells",

  appearance: {
    darkMode: false,
  },

  branding: {
    profilePicture: "",
    chatIcon: "",
  },

  colors: {
    userBubble: "#3b82f6", // blue-500
    botBubble: "#e5e7eb", // gray-200
    userText: "#ffffff",
    botText: "#111827",   // gray-900
    headerBg: "#f3f4f6",  // gray-100
    areaBg: "#ffffff",
    bubbleRadius: 12,
  },

  typography: {
    fontSize: 14,
    fontFamily: FONT_FAMILIES[0],
  },

  layout: {
    width: 320,
    cornerRadius: 12,
  },

  behavior: {
    syncUserColorWithHeader: false,
    showPoweredBy: true,
  },
};
