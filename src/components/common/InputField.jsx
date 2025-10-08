import React from "react";

const InputField = ({ label, value, onChange, placeholder }) => {
  return (
    <div className="mb-3">
      <label className="block text-sm mb-1">{label}</label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full p-2 border rounded text-sm"
      />
    </div>
  );
};

export default InputField;
