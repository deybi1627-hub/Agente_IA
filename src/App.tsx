import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router";
import { AuthProvider } from "./features/auth/context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import LoginForm from "./features/auth/components/LoginForm";
import RegisterForm from "./features/auth/components/RegisterForm";

const Dashboard = lazy(() => import("./features/dashboard/Dashboard"));

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <div className="flex min-h-screen items-center justify-center bg-gray-50 p-4">
          <Suspense fallback={<p className="text-gray-500">Loading…</p>}>
            <Routes>
              <Route path="/login" element={<LoginForm onSuccess={() => window.location.href = "/dashboard"} />} />
              <Route path="/register" element={<RegisterForm onSuccess={() => window.location.href = "/dashboard"} />} />
              <Route element={<ProtectedRoute />}>
                <Route path="/dashboard" element={<Dashboard />} />
              </Route>
              <Route path="*" element={<Navigate to="/login" replace />} />
            </Routes>
          </Suspense>
        </div>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
