import React, { useContext } from "react";
import { ChatConfigContext } from "../../context/ChatConfigContext";
import InputField from "../common/InputField";

const Branding = () => {
  const { config, setConfig } = useContext(ChatConfigContext);

  const handleChange = (key, value) => {
    setConfig((prev) => ({
      ...prev,
      branding: { ...prev.branding, [key]: value },
    }));
  };

  return (
    <div className="p-3 border-b">
      <h3 className="text-sm font-semibold mb-2">Branding</h3>

      {/* Profile Picture (URL) */}
      <InputField
        label="Profile Picture URL"
        value={config.branding.profilePicture}
        onChange={(val) => handleChange("profilePicture", val)}
        placeholder="https://example.com/profile.jpg"
      />

      {/* Profile Picture (Upload) */}
      <div className="mb-3">
        <label className="block text-sm mb-1">Upload Profile Picture</label>
        <input
          type="file"
          accept="image/*"
          aria-label="Upload profile picture"
          onChange={(e) => {
            const file = e.target.files[0];
            if (file) {
              const objectUrl = URL.createObjectURL(file);
              handleChange("profilePicture", objectUrl);
            }
          }}
          className="block w-full text-sm"
        />
      </div>

      {/* Chat Icon URL */}
      <InputField
        label="Chat Icon URL"
        value={config.branding.chatIcon}
        onChange={(val) => handleChange("chatIcon", val)}
        placeholder="https://example.com/icon.png"
      />
    </div>
  );
};

export default Branding;
