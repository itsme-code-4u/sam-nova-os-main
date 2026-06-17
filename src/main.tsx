/**
 * SPA client entry — bypasses TanStack Start SSR.
 * Uses createRoot so the app works as a pure static site.
 */
import ReactDOM from "react-dom/client";
import { RouterProvider } from "@tanstack/react-router";
import { getRouter } from "./router";
import "./styles.css";

const router = getRouter();

ReactDOM.createRoot(document.getElementById("root")!).render(
  <RouterProvider router={router} />
);
