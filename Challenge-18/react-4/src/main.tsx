import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { RestaurantProvider } from "./context/RestaurantContext";
import App from "./App";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <RestaurantProvider>
      <App />
    </RestaurantProvider>
  </BrowserRouter>,
);
