import React from "react";

const ColorPicker = ({ label, value, onChange }) => {
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm">{label}</span>
      <input
        type="color"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-8 h-6 border rounded cursor-pointer"
      />
    </div>
  );
};

export default ColorPicker;
