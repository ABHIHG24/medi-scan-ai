import { createBrowserRouter } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import XrayUpload from "./pages/XrayUpload";
import AIAnalysis from "./pages/AIAnalysis";
import Login from "./pages/Login";
import AnalysisList from "./pages/AnalysisList";
import Profile from "./pages/Profile";
import Community from "./pages/Community";
import AllChat from "./pages/Allchat";
import HealthUpdates from "./pages/HealthUpdates";
import ResetPassword from "./pages/ResetPassword";
import ResetPassword2 from "./pages/ResetPassword2";
import UpdatePassword from "./pages/UpdatePassword";
import UpdateProfile from "./pages/updateProfile";
import ChatPage from "./pages/ChatPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "about", element: <About /> },
      { path: "analyze-xray/:analysisType", element: <XrayUpload /> }, // Dynamic route
      { path: "ai-analysis", element: <AIAnalysis /> },
      { path: "analysis-list", element: <AnalysisList /> },
      { path: "profile", element: <Profile /> },
      { path: "news", element: <HealthUpdates /> },
      { path: "chatbot", element: <ChatPage /> },
      {
        path: "community",
        element: (
          // <PrivateRoute>
          <Community />
          // </PrivateRoute>
        ),
      },
      {
        path: "update_password",
        element: <UpdatePassword />,
      },
      {
        path: "update_profile",
        element: <UpdateProfile />,
      },
      {
        path: "Allchat/:id",
        element: (
          // <PrivateRoute>
          <AllChat />
          // </PrivateRoute>
        ),
      },
    ],
  },
  { path: "/login", element: <Login /> },
  {
    path: "/forgetPassword",
    element: <ResetPassword />,
    // errorElement: <Error />,
  },
  {
    path: "/resetPassword/:token",
    element: <ResetPassword2 />,
    // errorElement: <Error />,
  },
]);

export default router;
