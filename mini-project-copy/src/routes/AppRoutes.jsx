import { Navigate, Route, Routes } from "react-router-dom";
import { useApp } from "../context/AppContext";

import Builder from "../pages/Builder";
import Dashboard from "../pages/Dashboard";
import Landing from "../pages/Landing";
import Login from "../pages/Login";
import Profile from "../pages/Profile";
import Register from "../pages/Register";
import Templates from "../pages/Templates";
import ATSAnalyzer from "../pages/ATSAnalyzer";
import JobMatch from "../pages/JobMatch";
import Portfolio from "../pages/Portfolio";
import Settings from "../pages/Settings";
import ForgotPassword from "../pages/ForgotPassword";
import Layout from "../components/Layout";

function RequireAuth({ children }) {
  const { currentUser } = useApp();
  return currentUser ? children : <Navigate to="/login" replace />;
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />

      <Route
        path="/"
        element={
          <Landing />
        }
      />
      <Route
        path="/dashboard"
        element={
          <RequireAuth>
            <Layout>
              <Dashboard />
            </Layout>
          </RequireAuth>
        }
      />
      <Route
        path="/builder"
        element={
          <RequireAuth>
            <Layout>
              <Builder />
            </Layout>
          </RequireAuth>
        }
      />
      <Route
        path="/builder/:resumeId"
        element={
          <RequireAuth>
            <Layout>
              <Builder />
            </Layout>
          </RequireAuth>
        }
      />
      <Route
        path="/templates"
        element={
          <RequireAuth>
            <Layout>
              <Templates />
            </Layout>
          </RequireAuth>
        }
      />
      <Route
        path="/ats"
        element={
          <RequireAuth>
            <Layout>
              <ATSAnalyzer />
            </Layout>
          </RequireAuth>
        }
      />
      <Route
        path="/job-match"
        element={
          <RequireAuth>
            <Layout>
              <JobMatch />
            </Layout>
          </RequireAuth>
        }
      />
      <Route
        path="/portfolio"
        element={
          <RequireAuth>
            <Layout>
              <Portfolio />
            </Layout>
          </RequireAuth>
        }
      />
      <Route
        path="/profile"
        element={
          <RequireAuth>
            <Layout>
              <Profile />
            </Layout>
          </RequireAuth>
        }
      />
      <Route
        path="/settings"
        element={
          <RequireAuth>
            <Layout>
              <Settings />
            </Layout>
          </RequireAuth>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default AppRoutes;
