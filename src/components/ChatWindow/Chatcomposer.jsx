import React, { useState, useContext } from "react";
import { ChatConfigContext } from "../../context/ChatConfigContext";

const ChatComposer = () => {
  const { addMessage } = useContext(ChatConfigContext);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;
    addMessage({ sender: "user", text: input });
    setInput("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex items-center gap-2 p-2 border-t border-gray-200 dark:border-gray-700">
      <textarea
        role="textbox"
        aria-label="Type your message"
        className="flex-1 resize-none rounded-lg border p-2 text-sm
                   focus:outline-none focus:ring-2 focus:ring-blue-500
                   bg-white dark:bg-gray-800 dark:text-gray-100"
        placeholder="Type your message..."
        rows={1}
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
      />
      <button
        onClick={handleSend}
        role="button"
        aria-label="Send message"
        className="px-3 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition
                   dark:bg-blue-400 dark:hover:bg-blue-500"
      >
        Send
      </button>
    </div>
  );
};

export default ChatComposer;
