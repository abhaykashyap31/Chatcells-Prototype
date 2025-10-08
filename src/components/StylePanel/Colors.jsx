import React, { useContext } from "react";
import { ChatConfigContext } from "../../context/ChatConfigContext";
import ColorPicker from "../common/ColorPicker";
import Slider from "../common/Slider";
import { getContrastRatio, isAccessibleContrast } from "../../utils/contrastChecker";

const colorGroups = [
  { label: "User Bubble", bgKey: "userBubble", textKey: "userText" },
  { label: "Bot Bubble", bgKey: "botBubble", textKey: "botText" },
  { label: "Header", bgKey: "headerBg", textKey: "botText" },
  { label: "Area Background", bgKey: "areaBg", textKey: "botText" },
];

const Colors = () => {
  const { config, setConfig } = useContext(ChatConfigContext);

  const handleColorChange = (key, value) => {
    setConfig((prev) => ({
      ...prev,
      colors: { ...prev.colors, [key]: value },
    }));
  };

  return (
    <div className="p-3 border-b">
      <h3 className="text-sm font-semibold mb-2">Colors</h3>

      <div className="space-y-4">
        {colorGroups.map(({ label, bgKey, textKey }) => {
          const bgColor = config.colors[bgKey];
          const textColor = config.colors[textKey];
          const contrastRatio = getContrastRatio(bgColor, textColor);
          const isAccessible = isAccessibleContrast(bgColor, textColor);

          return (
            <div key={bgKey} className="space-y-2">
              <p className="text-sm font-medium">{label}</p>
              <ColorPicker
                label="Background"
                value={bgColor}
                onChange={(val) => handleColorChange(bgKey, val)}
              />
              <ColorPicker
                label="Text"
                value={textColor}
                onChange={(val) => handleColorChange(textKey, val)}
              />
              {!isAccessible && (
                <p className="contrast-warning">
                  ⚠ Contrast ratio {contrastRatio.toFixed(2)}:1 (needs ≥ 4.5:1)
                </p>
              )}
            </div>
          );
        })}

        {/* Bubble Radius Control */}
        <Slider
          label="Bubble Radius (px)"
          min={0}
          max={24}
          step={2}
          value={config.colors.bubbleRadius}
          onChange={(val) =>
            setConfig((prev) => ({
              ...prev,
              colors: { ...prev.colors, bubbleRadius: val },
            }))
          }
        />
      </div>
    </div>
  );
};

export default Colors;
