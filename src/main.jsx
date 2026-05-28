import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import AppContext from "./AppContext.jsx";

/*This application demonstrates the use of React's context API to manage 
and share state across multiple components.*/

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* 
  Wrapping the App component with the AppContext component to provide the 
  context values to the entire application 
  */}
    <AppContext>
      <App />
    </AppContext>
  </StrictMode>,
);
