import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

// NOTE: React.StrictMode is intentionally omitted. Its dev-only double-mount
// interrupts Framer Motion entrance animations, leaving them frozen mid-flight.
ReactDOM.createRoot(document.getElementById("root")!).render(<App />);
