import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

console.log("main.tsx is starting execution");
createRoot(document.getElementById("root")!).render(<App />);

