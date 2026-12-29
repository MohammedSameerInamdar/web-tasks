import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import { WorkoutProvider } from "./context/WorkoutContext.jsx";
import "./style.css";

createRoot(document.getElementById("root")).render(
  <WorkoutProvider>
    <App />
  </WorkoutProvider>
);
