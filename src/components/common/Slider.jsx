import React from "react";

const Slider = ({ label, min, max, step, value, onChange }) => {
  return (
    <div className="flex flex-col mb-3">
      <div className="flex items-center justify-between mb-1">
        <span className="text-sm">{label} ({value})</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full"
      />
    </div>
  );
};

export default Slider;
