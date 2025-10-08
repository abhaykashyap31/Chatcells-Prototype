import React from "react";

const Toggle = ({ label, checked, onChange }) => {
  return (
    <label
      className="flex items-center gap-2 cursor-pointer mb-2"
      role="switch"
      aria-checked={checked}
    >
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        aria-label={label}
        className="form-checkbox h-4 w-4 text-blue-500"
      />
      <span className="text-sm">{label}</span>
    </label>
  );
};

export default Toggle;
