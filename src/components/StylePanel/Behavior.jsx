import React, { useContext } from "react";
import { ChatConfigContext } from "../../context/ChatConfigContext";
import Toggle from "../common/Toggle";

const Behavior = () => {
  const { config, setConfig } = useContext(ChatConfigContext);

  const toggleOption = (key) => {
    setConfig((prev) => ({
      ...prev,
      behavior: {
        ...prev.behavior,
        [key]: !prev.behavior[key],
      },
    }));
  };

  return (
    <div className="p-3 border-b">
      <h3 className="text-sm font-semibold mb-2">Behavior</h3>
      <Toggle
        label="Sync user bubble color with header"
        checked={config.behavior.syncUserColorWithHeader}
        onChange={() => toggleOption("syncUserColorWithHeader")}
      />
      <Toggle
        label='Show "Powered by" line'
        checked={config.behavior.showPoweredBy}
        onChange={() => toggleOption("showPoweredBy")}
      />
    </div>
  );
};

export default Behavior;
