import { useEffect } from "react";
import { ThemeProvider } from "./Compo/chat/theme-provider.jsx";
import LandingPage from "./Compo/chat/landing-page.jsx";
import LoginPage from "./Compo/chat/login-page.jsx";
import RegisterPage from "./Compo/chat/register-page.jsx";
import HomePage from "./Compo/chat/home-page.jsx";
import ChatPage from "./Compo/chat/chat-page.jsx";
import AudioCallPage from "./Compo/chat/audio-call-page.jsx";
import VideoCallPage from "./Compo/chat/video-call-page.jsx";
import UserInfoPage from "./Compo/chat/user-info-page.jsx";
import MyProfilePage from "./Compo/chat/my-profile-page.jsx";
import StatusPage from "./Compo/chat/status-page.jsx";
import SettingsPage from "./Compo/chat/settings-page.jsx";
import GroupChatPage from "./Compo/chat/group-chat-page.jsx";
import { Route, Routes, Navigate } from "react-router-dom";
import { socket } from "./socket.js";
import { Toaster } from "react-hot-toast";
export default function App() {
  const token = localStorage.getItem("token");

  useEffect(() => {
    socket.connect();
    return () => {
      socket.disconnect();
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      <Toaster position="top-right" />
      <Routes>
        {/* الصفحة الرئيسية: عرض Landing أو توجيه حسب التوكن */}
        <Route
          path="/"
          element={token ? <Navigate to="/home" replace /> : <LandingPage />}
        />

        {/* صفحات الدخول والتسجيل */}
        <Route
          path="/login"
          element={!token ? <LoginPage /> : <Navigate to="/home" replace />}
        />
        <Route
          path="/register"
          element={!token ? <RegisterPage /> : <Navigate to="/home" replace />}
        />

        {/* صفحات محمية بالتوكن */}
        <Route
          path="/home"
          element={token ? <HomePage /> : <Navigate to="/" replace />}
        />
        <Route
          path="/profile"
          element={token ? <MyProfilePage /> : <Navigate to="/" replace />}
        />
        <Route
          path="/setting"
          element={token ? <SettingsPage /> : <Navigate to="/" replace />}
        />
        <Route
          path="/audio"
          element={token ? <AudioCallPage /> : <Navigate to="/" replace />}
        />
        <Route
          path="/video"
          element={token ? <VideoCallPage /> : <Navigate to="/" replace />}
        />
        <Route
          path="/userinfo"
          element={token ? <UserInfoPage /> : <Navigate to="/" replace />}
        />
        <Route
          path="/group"
          element={token ? <GroupChatPage /> : <Navigate to="/" replace />}
        />
      </Routes>
    </div>
  );
}
