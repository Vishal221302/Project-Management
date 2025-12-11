import React from "react";
import { BrowserRouter, Routes, Route, Navigate, Link } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./routes/ProtectedRoute";
import PublicRoute from "./routes/PublicRoute";

import RootLayout from "./Pages/DashboardLayout";
import Dashboard from "./Pages/Dashboard";
import LoginPage from "./Pages/Login";
import SignupPage from "./Pages/Signup";
import ForgotPasswordPage from "./Pages/ForgotPassword";
import ResetPasswordPage from "./Pages/ResetPassword";
import VerifyEmailPage from "./Pages/VerifyEmail";
import ProjectDetails from "./Components/Projects/ProjectDetails";
import ProjectsListPage from "./Components/Projects/ProjectList";
import TasksPage from "./Components/Task/Task";
import TeamPage from "./Components/Teams/Team";
import ReportsPage from "./Components/Reports/Reports";
import SettingsPage from "./Components/Settings/settings";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Features from "./Pages/Features";
import Pricing from "./Pages/Pricing";
import Contact from "./Pages/Contact";
import FAQ from "./Pages/Faq";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Toaster position="top-right" />

        

        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/features" element={<Features />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/login" element={<PublicRoute><LoginPage /></PublicRoute>} />
          <Route path="/signup" element={<PublicRoute><SignupPage /></PublicRoute>} />
          <Route path="/forgot-password" element={<PublicRoute><ForgotPasswordPage /></PublicRoute>} />
          <Route path="/reset-password/:token" element={<PublicRoute><ResetPasswordPage /></PublicRoute>} />
          <Route path="/verify-email/:token" element={<PublicRoute><VerifyEmailPage /></PublicRoute>} />

          {/* Protected */}
          <Route path="/" element={<Navigate to="/dashboard" replace />} />

          <Route
            path="/dashboard"
            element={<ProtectedRoute><RootLayout /></ProtectedRoute>}
          >
            <Route index element={<Dashboard />} />
            <Route path="project-list" element={<ProjectsListPage />} />
            <Route path="project-details/:id" element={<ProjectDetails />} />
            <Route path="tasks" element={<TasksPage />} />
            <Route path="teams" element={<TeamPage />} />
            <Route path="reports" element={<ReportsPage />} />
            <Route path="settings" element={<SettingsPage />} />
          </Route>

          {/* Admin */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute requiredRole="Administrator">
                <RootLayout>
                  <h1>Admin Dashboard</h1>
                </RootLayout>
              </ProtectedRoute>
            }
          />

          {/* 404 */}
          <Route
            path="*"
            element={
              <div className="text-center p-20">
                <h1 className="text-4xl font-bold">404</h1>
                <Link to="/dashboard">Go Back</Link>
              </div>
            }
          />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
