
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Public Pages
import Home from "./pages/public/Home";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import ForgotPassword from "./pages/auth/ForgotPassword";
import ResetPassword from "./pages/auth/ResetPassword";

// Dashboard Pages
import Dashboard from "./pages/user/Dashboard";
import DermatologistDashboard from "./pages/dermatologist/DermatologistDashboard";
import AdminDashboard from "./pages/admin/AdminDashboard";

// Components
import ProtectedRoute from "./components/ProtectedRoute";
import CookieConsent from "./components/CookieConsent";

// User Pages
import SkinAnalysis from "./pages/user/SkinAnalysis";
import History from "./pages/user/History";
import Education from "./pages/user/Education";
import Appointments from "./pages/user/Appointments";
import Settings from "./pages/user/Settings";

// Legal Pages
import Terms from "./pages/Terms";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import CookiesPolicy from "./pages/CookiesPolicy";

function App() {
  return (
    <BrowserRouter>
      {/* Cookie Consent */}
      <CookieConsent />

      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />

        {/* Legal and Policy Routes */}
        <Route path="/terms" element={<Terms />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/cookies-policy" element={<CookiesPolicy />} />

        {/* User Dashboard */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute allowedRoles={["user"]}>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        {/* Dermatologist Dashboard */}
        <Route
          path="/dermatologist/dashboard"
          element={
            <ProtectedRoute allowedRoles={["dermatologist"]}>
              <DermatologistDashboard />
            </ProtectedRoute>
          }
        />

        {/* Admin Dashboard */}
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        {/* Skin Analysis */}
        <Route
          path="/analyze"
          element={
            <ProtectedRoute allowedRoles={["user"]}>
              <SkinAnalysis />
            </ProtectedRoute>
          }
        />

        {/* Analysis History */}
        <Route
          path="/history"
          element={
            <ProtectedRoute allowedRoles={["user"]}>
              <History />
            </ProtectedRoute>
          }
        />

        {/* Educational Resources */}
        <Route
          path="/resources"
          element={
            <ProtectedRoute allowedRoles={["user"]}>
              <Education />
            </ProtectedRoute>
          }
        />

        {/* Appointments */}
        <Route
          path="/appointments"
          element={
            <ProtectedRoute allowedRoles={["user"]}>
              <Appointments />
            </ProtectedRoute>
          }
        />

        {/* Account Settings */}
        <Route
          path="/settings"
          element={
            <ProtectedRoute allowedRoles={["user"]}>
              <Settings />
            </ProtectedRoute>
          }
        />
        <Route
  path="/reset-password/:token"
  element={<ResetPassword />}
/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
