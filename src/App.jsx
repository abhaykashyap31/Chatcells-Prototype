import React from "react";
import ChatWindow from "./components/ChatWindow/ChatWindow";
import StylePanel from "./components/StylePanel/StylePanel";

const App = () => {
  return (
    <div className="h-screen w-screen flex flex-col md:flex-row bg-gray-100 dark:bg-gray-900">
      <div className="flex-1 flex items-center justify-center p-4">
        <ChatWindow />
      </div>
      <div className="w-full md:w-96 border-t md:border-t-0 md:border-l bg-white dark:bg-gray-800">
        <StylePanel />
      </div>
    </div>
  );
};

export default App;
