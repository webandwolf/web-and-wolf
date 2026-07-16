import { createBrowserRouter } from "react-router-dom";

export const router = createBrowserRouter([
  {
    path: "/",
    lazy: async () => {
      const { default: Component } = await import("../pages/HomePage");
      return { Component };
    },
  },
  {
    path: "/privacy",
    lazy: async () => {
      const { default: Component } = await import("../pages/PrivacyPage");
      return { Component };
    },
  },
  {
    path: "/tos",
    lazy: async () => {
      const { default: Component } = await import("../pages/TermsPage");
      return { Component };
    },
  },
  {
    path: "*",
    lazy: async () => {
      const { default: Component } = await import("../pages/NotFoundPage");
      return { Component };
    },
  },
]);
