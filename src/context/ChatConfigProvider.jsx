import React, { useEffect, useState } from "react";
import { ChatConfigContext } from "./ChatConfigContext";
import { DEFAULT_CONFIG } from "../utils/constants";

// Default light & dark palettes
const DEFAULT_LIGHT = { ...DEFAULT_CONFIG.colors };
const DEFAULT_DARK = {
  userBubble: "#2563eb", // blue-600
  botBubble: "#374151",  // gray-700
  userText: "#ffffff",
  botText: "#f9fafb",
  headerBg: "#111827",   // gray-900
  areaBg: "#1f2937",     // gray-800
  bubbleRadius: DEFAULT_CONFIG.colors.bubbleRadius,
};

export const ChatConfigProvider = ({ children }) => {
  // Theme palettes (so light/dark can be customized separately)
  const [themePalettes, setThemePalettes] = useState({
    light: DEFAULT_LIGHT,
    dark: DEFAULT_DARK,
  });

  // Config starts in light mode
  const [config, setConfig] = useState({
    ...DEFAULT_CONFIG,
    colors: DEFAULT_LIGHT,
  });

  const [messages, setMessages] = useState([
    { sender: "bot", text: "Hello! How can I help you today?" },
  ]);

  // Add new message with optional bot reply
  const addMessage = (msg) => {
    setMessages((prev) => [...prev, msg]);

    if (msg.sender === "user") {
      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          { sender: "bot", text: "Got it! (This is a sample reply)" },
        ]);
      }, 500);
    }
  };

  // Which theme is active
  const activeThemeKey = config.appearance.darkMode ? "dark" : "light";

  // 1) Handle dark mode toggle
  useEffect(() => {
    const nextPalette = themePalettes[activeThemeKey];
    setConfig((prev) => ({ ...prev, colors: nextPalette }));

    if (config.appearance.darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [config.appearance.darkMode]);

  // 2) Persist palette updates (whichever mode is active)
  useEffect(() => {
    setThemePalettes((prev) => ({
      ...prev,
      [activeThemeKey]: config.colors,
    }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [config.colors]);

  // 3) Sync user bubble with header background
  useEffect(() => {
    if (config.behavior.syncUserColorWithHeader) {
      setConfig((prev) => ({
        ...prev,
        colors: {
          ...prev.colors,
          userBubble: prev.colors.headerBg, // force match
        },
      }));
    }
  }, [config.behavior.syncUserColorWithHeader, config.colors.headerBg]);

  return (
    <ChatConfigContext.Provider
      value={{ config, setConfig, messages, addMessage }}
    >
      {children}
    </ChatConfigContext.Provider>
  );
};
