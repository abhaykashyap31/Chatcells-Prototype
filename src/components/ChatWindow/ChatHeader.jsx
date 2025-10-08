import React, { useContext } from "react";
import { ChatConfigContext } from "../../context/ChatConfigContext";

const ChatHeader = () => {
  const { config } = useContext(ChatConfigContext);

  return (
    <div
      className="flex items-center justify-between px-3 py-2 rounded-t-2xl"
      style={{
        backgroundColor: config.colors.headerBg,
        borderTopLeftRadius: config.layout.cornerRadius,
        borderTopRightRadius: config.layout.cornerRadius,
      }}
    >
      {/* Left side: App name + icon */}
      <div className="flex items-center gap-2">
        {config.branding.chatIcon && (
          <img
            src={config.branding.chatIcon}
            alt="Agent Icon"
            className="w-6 h-6 rounded-full object-cover"
          />
        )}
        <span
          className="font-semibold"
          style={{
            fontSize: `${config.typography.fontSize}px`,
            fontFamily: config.typography.fontFamily,
            color: config.colors.botText, // now explicitly tied to botText
          }}
        >
          {config.appName || "Chat App"}
        </span>
      </div>

      {/* Right side: profile picture */}
      {config.branding.profilePicture && (
        <img
          src={config.branding.profilePicture}
          alt="Profile"
          className="w-8 h-8 rounded-full object-cover"
        />
      )}
    </div>
  );
};

export default ChatHeader;
