import { createRoot } from "react-dom/client";
import { Browse } from "./ui/Catalog.tsx";
import { httpCatalog } from "./infrastructure/http.ts";
import "./style.css";
createRoot(document.getElementById("root")!).render(
  <Browse
    source={httpCatalog(import.meta.env.VITE_PRODUCTS_URL || "/catalog.json")}
  />,
);
