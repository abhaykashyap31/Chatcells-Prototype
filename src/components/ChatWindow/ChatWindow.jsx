import React, { useContext } from "react";
import ChatHeader from "./ChatHeader";
import MessageList from "./MessageList";
import ChatComposer from "./ChatComposer";
import { ChatConfigContext } from "../../context/ChatConfigContext";

const ChatWindow = () => {
  const { config } = useContext(ChatConfigContext);

  return (
    <div
      className="flex flex-col shadow-lg"
      style={{
        width: `${config.layout.width}px`,
        borderRadius: config.layout.cornerRadius,
        backgroundColor: config.colors.areaBg, // area background applied
      }}
    >
      {/* Header */}
      <ChatHeader />

      {/* Messages */}
      <MessageList />

      {/* Composer */}
      <ChatComposer />

      {/* Powered by line */}
      {config.behavior.showPoweredBy && (
        <div
          className="text-center text-xs py-1"
          style={{
            color: config.colors.botText,
            fontFamily: config.typography.fontFamily,
          }}
        >
          Powered by ChatCells
        </div>
      )}
    </div>
  );
};

export default ChatWindow;
