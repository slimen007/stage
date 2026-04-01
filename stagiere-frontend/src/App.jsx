import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import ProtectedRoute from "./auth/ProtectedRoute";
import AppLayout from "./components/AppLayout";

import LandingPage from "./pages/LandingPage";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";

// Admin
import UsersPage from "./pages/admin/UsersPage";
import CompaniesPage from "./pages/admin/CompaniesPage";
import InternshipsPage from "./pages/admin/InternshipsPage";
import AnalyticsPage from "./pages/admin/AnalyticsPage";

// Intern
import AttendancePage from "./pages/intern/AttendancePage";
import WeeklyReportsPage from "./pages/intern/WeeklyReportsPage";
import DocumentsPage from "./pages/intern/DocumentsPage";

// Company
import CompanyInternshipsPage from "./pages/supervisor/CompanyInternshipsPage";
import EvaluationPage from "./pages/supervisor/EvaluationPage";

import InternshipSearchPage from "./pages/intern/InternshipSearchPage";
import CompanyOffersPage from "./pages/supervisor/CompanyOffersPage";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route path="/dashboard" element={<ProtectedRoute><AppLayout><Dashboard /></AppLayout></ProtectedRoute>} />

      {/* Admin Routes */}
      <Route path="/admin/users" element={<ProtectedRoute roles={["ADMIN"]}><AppLayout><UsersPage /></AppLayout></ProtectedRoute>} />
      <Route path="/admin/companies" element={<ProtectedRoute roles={["ADMIN"]}><AppLayout><CompaniesPage /></AppLayout></ProtectedRoute>} />
      <Route path="/admin/internships" element={<ProtectedRoute roles={["ADMIN"]}><AppLayout><InternshipsPage /></AppLayout></ProtectedRoute>} />
      <Route path="/admin/analytics" element={<ProtectedRoute roles={["ADMIN"]}><AppLayout><AnalyticsPage /></AppLayout></ProtectedRoute>} />

      {/* Intern Routes */}
      <Route path="/intern/search" element={<ProtectedRoute roles={["INTERN"]}><AppLayout><InternshipSearchPage /></AppLayout></ProtectedRoute>} />
      <Route path="/intern/attendance" element={<ProtectedRoute roles={["INTERN"]}><AppLayout><AttendancePage /></AppLayout></ProtectedRoute>} />
      <Route path="/intern/weekly-reports" element={<ProtectedRoute roles={["INTERN"]}><AppLayout><WeeklyReportsPage /></AppLayout></ProtectedRoute>} />
      <Route path="/intern/documents" element={<ProtectedRoute roles={["INTERN"]}><AppLayout><DocumentsPage /></AppLayout></ProtectedRoute>} />

      {/* Company Routes */}
      <Route path="/company/offers" element={<ProtectedRoute roles={["COMPANY"]}><AppLayout><CompanyOffersPage /></AppLayout></ProtectedRoute>} />
      <Route path="/company/internships" element={<ProtectedRoute roles={["COMPANY"]}><AppLayout><CompanyInternshipsPage /></AppLayout></ProtectedRoute>} />
      <Route path="/company/evaluations" element={<ProtectedRoute roles={["COMPANY"]}><AppLayout><EvaluationPage /></AppLayout></ProtectedRoute>} />

      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}
