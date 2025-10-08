import React, { useContext } from "react";
import { ChatConfigContext } from "../../context/ChatConfigContext";

const Appearance = () => {
  const { config, setConfig } = useContext(ChatConfigContext);

  const toggleDarkMode = () => {
    setConfig((prev) => ({
      ...prev,
      appearance: {
        ...prev.appearance,
        darkMode: !prev.appearance.darkMode,
      },
    }));
    // The Provider effect will: swap palettes + toggle `.dark` class
  };

  return (
    <div className="p-3 border-b">
      <h3 className="text-sm font-semibold mb-2">Appearance</h3>
      <label className="flex items-center gap-2 cursor-pointer">
        <input
          type="checkbox"
          checked={config.appearance.darkMode}
          onChange={toggleDarkMode}
          className="form-checkbox h-4 w-4 text-blue-500"
          aria-label="Toggle dark mode"
        />
        <span className="text-sm">Dark Mode</span>
      </label>
    </div>
  );
};

export default Appearance;
