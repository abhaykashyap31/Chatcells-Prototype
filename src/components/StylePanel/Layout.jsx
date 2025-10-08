import React, { useContext } from "react";
import { ChatConfigContext } from "../../context/ChatConfigContext";
import Slider from "../common/Slider";

const Layout = () => {
  const { config, setConfig } = useContext(ChatConfigContext);

  const handleChange = (key, value) => {
    setConfig((prev) => ({
      ...prev,
      layout: {
        ...prev.layout,
        [key]: value,
      },
    }));
  };

  return (
    <div className="p-3 border-b">
      <h3 className="text-sm font-semibold mb-2">Layout</h3>
      <Slider
        label="Widget Width (px)"
        min={280}
        max={420}
        step={10}
        value={config.layout.width}
        onChange={(val) => handleChange("width", val)}
      />
      <Slider
        label="Corner Radius (px)"
        min={0}
        max={24}
        step={2}
        value={config.layout.cornerRadius}
        onChange={(val) => handleChange("cornerRadius", val)}
      />
    </div>
  );
};

export default Layout;
