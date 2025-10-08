import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";
import { ChatConfigProvider } from "./context/ChatConfigProvider";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ChatConfigProvider>
      <App />
    </ChatConfigProvider>
  </React.StrictMode>
);
