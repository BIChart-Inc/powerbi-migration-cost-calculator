import { createRoot } from "react-dom/client";

import App from "./App";
import { APP_NAME } from "./lib/app-name";
import "./global.css";

document.title = APP_NAME;

createRoot(document.getElementById("root")!).render(<App />);
