import React from "react";
import Appearance from "./Appearance";
import Branding from "./Branding";
import Colors from "./Colors";
import Typography from "./Typography";
import Layout from "./Layout";
import Behavior from "./Behavior";

const StylePanel = () => {
  return (
    <div className="w-full md:w-80 border-l bg-gray-50 h-full overflow-y-auto">
      <h2 className="p-3 text-base font-bold border-b">Style Panel</h2>

      <Appearance />
      <Branding />
      <Colors />
      <Typography />
      <Layout />
      <Behavior />
    </div>
  );
};

export default StylePanel;
