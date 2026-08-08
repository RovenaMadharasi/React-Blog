import { createBrowserRouter } from "react-router-dom";

import Template from "./components/Template";

import Home from "./pages/Home";
import FullStack from "./pages/FullStack";
import DataScience from "./pages/DataScience";
import CyberSecurity from "./pages/CyberSecurity";
import AI from "./pages/AI";
import BlogDetails from "./pages/BlogDetails";
import Error from "./pages/Error";

import './App.css'
const router = createBrowserRouter([
  {
    path: "/",
    element: <Template />,
    errorElement: <Error />,

    children: [
      {
        index: true,
        element: <Home />,
      },

      {
        path: "full-stack",
        element: <FullStack />,
      },

      {
        path: "data-science",
        element: <DataScience />,
      },

      {
        path: "cyber-security",
        element: <CyberSecurity />,
      },

      {
        path: "ai",
        element: <AI />,
      },

      {
        path: "blog/:id",
        element: <BlogDetails />,
      },
    ],
  },
]);

export default router;