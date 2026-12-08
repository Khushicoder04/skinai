
import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";

const API_URL = `${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/auth/me`;
const NO_ROLES = [];

export default function ProtectedRoute({
  children,
  allowedRoles = NO_ROLES,
}) {
  const [status, setStatus] = useState("checking");

  useEffect(() => {
    let active = true;

    const verifyUser = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        if (active) setStatus("unauthorized");
        return;
      }

      try {
        const response = await fetch(API_URL, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error("Authentication failed");
        }

        if (
          allowedRoles.length > 0 &&
          !allowedRoles.includes(data.user.role)
        ) {
          if (active) setStatus("forbidden");
          return;
        }

        localStorage.setItem("user", JSON.stringify(data.user));

        if (active) setStatus("authorized");
      } catch {
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        if (active) setStatus("unauthorized");
      }
    };

    verifyUser();

    return () => {
      active = false;
    };
  }, [allowedRoles]);

  if (status === "checking") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#080d19] text-cyan-400">
        Verifying authentication...
      </div>
    );
  }

  if (status === "unauthorized") {
    return <Navigate to="/login" replace />;
  }

 if (status === "forbidden") {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#080d19] text-white">
      <div className="text-center">
        <h2 className="text-2xl font-bold">Access Denied</h2>
        <p className="mt-2 text-slate-400">
          You don't have permission to access this page.
        </p>
        <button
          onClick={() => window.location.assign("/login")}
          className="mt-5 rounded-lg bg-cyan-400 px-5 py-2 text-black"
        >
          Back to Login
        </button>
      </div>
    </div>
  );
}

  return children;
}
