import React, { useContext } from "react";
import { ChatConfigContext } from "../../context/ChatConfigContext";

const MessageBubble = ({ message }) => {
  const { config } = useContext(ChatConfigContext);

  const isUser = message.sender === "user";
  const bubbleColor = isUser ? config.colors.userBubble : config.colors.botBubble;
  const textColor = isUser ? config.colors.userText : config.colors.botText;

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"} mb-2`}>
      <div
        className="max-w-[75%] px-3 py-2"
        style={{
          backgroundColor: bubbleColor,
          color: textColor,
          borderRadius: config.colors.bubbleRadius,
          fontSize: `${config.typography.fontSize}px`,
          fontFamily: config.typography.fontFamily,
        }}
      >
        {message.text}
      </div>
    </div>
  );
};

export default MessageBubble;
