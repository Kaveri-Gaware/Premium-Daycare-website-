import { createBrowserRouter } from "react-router";
import { Home } from "./pages/Home";
import { DaycareDetail } from "./pages/DaycareDetail";
import { ParentDashboard } from "./pages/ParentDashboard";
import { ContactUs } from "./pages/ContactUs";
import { HelpSupport } from "./pages/HelpSupport";
import { Feedback } from "./pages/Feedback";
import { AboutUs } from "./pages/AboutUs";
import { RootLayout } from "./components/RootLayout";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, Component: Home },
      { path: "daycare/:id", Component: DaycareDetail },
      { path: "dashboard", Component: ParentDashboard },
      { path: "contact", Component: ContactUs },
      { path: "help", Component: HelpSupport },
      { path: "feedback", Component: Feedback },
      { path: "about", Component: AboutUs },
    ],
  },
]);
