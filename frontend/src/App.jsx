
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/public/Home";

import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import ForgotPassword from "./pages/auth/ForgotPassword";

import Dashboard from "./pages/user/Dashboard";
import DermatologistDashboard from "./pages/dermatologist/DermatologistDashboard";
import AdminDashboard from "./pages/admin/AdminDashboard";

import ProtectedRoute from "./components/ProtectedRoute";
import SkinAnalysis from "./pages/user/SkinAnalysis";
import History from "./pages/user/History";
import Education from "./pages/user/Education";
import Appointments from "./pages/user/Appointments";
import Settings from "./pages/user/Settings";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />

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

        <Route
  path="/analyze"
  element={
    <ProtectedRoute allowedRoles={["user"]}>
      <SkinAnalysis />
    </ProtectedRoute>
  }
/>
<Route
  path="/history"
  element={
    <ProtectedRoute allowedRoles={["user"]}>
      <History />
    </ProtectedRoute>
  }
/>

<Route
  path="/resources"
  element={
    <ProtectedRoute allowedRoles={["user"]}>
      <Education />
    </ProtectedRoute>
  }
/>
<Route
  path="/appointments"
  element={
    <ProtectedRoute allowedRoles={["user"]}>
      <Appointments />
    </ProtectedRoute>
  }
/>

<Route
  path="/settings"
  element={
    <ProtectedRoute allowedRoles={["user"]}>
      <Settings />
    </ProtectedRoute>
  }
/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
