import React, { useContext, useRef, useEffect } from "react";
import { ChatConfigContext } from "../../context/ChatConfigContext";
import MessageBubble from "./MessageBubble";

const MessageList = () => {
  const { messages } = useContext(ChatConfigContext);
  const scrollRef = useRef(null);

  // Auto-scroll to bottom on new message
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <div
      ref={scrollRef}
      className="flex-1 overflow-y-auto p-3 space-y-2"
    >
      {messages.map((msg, index) => (
        <MessageBubble key={index} message={msg} />
      ))}
    </div>
  );
};

export default MessageList;
