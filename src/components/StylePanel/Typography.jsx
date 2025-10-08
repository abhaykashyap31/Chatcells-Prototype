import React, { useContext } from "react";
import { ChatConfigContext } from "../../context/ChatConfigContext";
import Slider from "../common/Slider";
import Select from "../common/Select";
import { FONT_FAMILIES } from "../../utils/constants";

const Typography = () => {
  const { config, setConfig } = useContext(ChatConfigContext);

  const handleChange = (key, value) => {
    setConfig((prev) => ({
      ...prev,
      typography: {
        ...prev.typography,
        [key]: value,
      },
    }));
  };

  return (
    <div className="p-3 border-b">
      <h3 className="text-sm font-semibold mb-2">Typography</h3>

      {/* Font Size */}
      <Slider
        label="Font Size (px)"
        min={12}
        max={18}
        step={1}
        value={config.typography.fontSize}
        onChange={(val) => handleChange("fontSize", val)}
      />

      {/* Font Family */}
      <Select
        label="Font Family"
        value={config.typography.fontFamily}
        onChange={(val) => handleChange("fontFamily", val)}
        options={FONT_FAMILIES}
      />
    </div>
  );
};

export default Typography;
