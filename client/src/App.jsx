import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import api from './utils/api';

import Navbar from './components/Navbar';
import Footer from './components/Footer';

import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import ProjectsPage from './pages/ProjectsPage';
import ContactPage from './pages/ContactPage';
import SignInPage from './pages/SignInPage';

// Admin Imports
import { AuthProvider as AdminAuthProvider } from './admin/context/AuthContext';
import AdminPrivateRoute from './admin/components/PrivateRoute';
import AdminLayout from './admin/components/AdminLayout';
import AdminLoginPage from './admin/pages/LoginPage';
import AdminDashboardPage from './admin/pages/DashboardPage';
import AdminContactsPage from './admin/pages/ContactsPage';
import AdminServicesPage from './admin/pages/ServicesPage';
import AdminProjectsPage from './admin/pages/ProjectsPage';
import AdminContentPage from './admin/pages/ContentPage';
import AdminUsersPage from './admin/pages/UsersPage';
import AdminSettingsPage from './admin/pages/SettingsPage';
import AdminEmployeesPage from './admin/pages/EmployeesPage';
import AdminClientsPage from './admin/pages/ClientsPage';
import AdminUserManagementPage from './admin/pages/UserManagementPage';
import AdminClientDataPage from './admin/pages/ClientDataPage';
import AdminEmployeeDataPage from './admin/pages/EmployeeDataPage';
import AdminProposalsPage from './admin/pages/ProposalsPage';
import AdminProfilePage from './admin/pages/ProfilePage';

// Project Imports
import StitchApp from './projects/stitch';
import BlogWebsite from './projects/blog-website';
import BeautyWebsite from './projects/beauty-website';
import HospitalWebsite from './projects/hospital-website';
import RealEstate from './projects/real-estate';
import EcommerceWebsite from './projects/ecommerce-website';
import Restaurant from './projects/restaurant';

// Employee Imports
import { AuthProvider as EmployeeAuthProvider } from './employee/context/AuthContext';
import EmployeePrivateRoute from './employee/components/PrivateRoute';
import EmployeeLayout from './employee/components/EmployeeLayout';
import EmployeeLoginPage from './employee/pages/LoginPage';
import EmployeeDashboard from './employee/pages/DashboardPage';
import EmployeeProjectsPage from './employee/pages/ProjectsPage';
import EmployeeFilesPage from './employee/pages/FilesPage';
import EmployeeInboxPage from './employee/pages/InboxPage';

// Client Imports
import { AuthProvider as ClientAuthProvider } from './client/context/AuthContext';
import ClientPrivateRoute from './client/components/PrivateRoute';
import ClientLayout from './client/components/ClientLayout';
import ClientLoginPage from './client/pages/LoginPage';
import ClientDashboard from './client/pages/DashboardPage';
import ClientProjectsPage from './client/pages/ProjectsPage';
import ClientInvoicesPage from './client/pages/InvoicesPage';
import ClientMessagesPage from './client/pages/MessagesPage';
import ClientSettingsPage from './client/pages/SettingsPage';
import ClientProfilePage from './client/pages/ProfilePage';

function Layout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-dark-900">
      <Navbar />
      <div className="flex-1">{children}</div>
      <Footer />
    </div>
  );
}

function ClientApp() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/signin" element={<SignInPage />} />
        <Route path="/" element={<Layout><HomePage /></Layout>} />
        <Route path="/services" element={<Layout><ServicesPage /></Layout>} />
        <Route path="/projects" element={<Layout><ProjectsPage /></Layout>} />
        <Route path="/contact" element={<Layout><ContactPage /></Layout>} />
        <Route
          path="*"
          element={
            <Layout>
              <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
                <h1 className="text-7xl font-display font-bold text-primary-500 mb-4">404</h1>
                <p className="text-gray-400 text-lg mb-8">
                  Oops — the page you're looking for doesn't exist.
                </p>
                <a href="/" className="btn-primary">Back to Home</a>
              </div>
            </Layout>
          }
        />
      </Routes>
    </AuthProvider>
  );
}

function AdminApp() {
  return (
    <AdminAuthProvider>
      <Routes>
        <Route path="login" element={<AdminLoginPage />} />
        <Route
          path="/"
          element={
            <AdminPrivateRoute>
              <AdminLayout />
            </AdminPrivateRoute>
          }
        >
          <Route index element={<AdminDashboardPage />} />
          <Route path="content" element={<AdminContentPage />} />
          <Route path="users" element={<AdminUserManagementPage />} />
          <Route path="settings" element={<AdminSettingsPage />} />
          <Route path="client-data" element={<AdminClientDataPage />} />
          <Route path="employee-data" element={<AdminEmployeeDataPage />} />
          <Route path="proposals" element={<AdminProposalsPage />} />
          <Route path="profile" element={<AdminProfilePage />} />
        </Route>
        <Route path="*" element={<Navigate to="/admin" replace />} />
      </Routes>
    </AdminAuthProvider>
  );
}

function TitleUpdater() {
  const location = useLocation();

  useEffect(() => {
    if (location.pathname.startsWith('/admin')) {
      document.title = 'Admin Dashboard';
    } else if (location.pathname.startsWith('/employee')) {
      document.title = 'Employee Dashboard';
    } else if (location.pathname.startsWith('/client')) {
      document.title = 'Client Portal - Pranesh Tech';
    } else if (location.pathname.startsWith('/stitch')) {
      document.title = 'Stitch';
    } else if (location.pathname.startsWith('/blog-website')) {
      document.title = 'Blog Website';
    } else if (location.pathname.startsWith('/beauty-website')) {
      document.title = 'Beauty Website';
    } else if (location.pathname.startsWith('/hospital-website')) {
      document.title = 'Hospital Website';
    } else if (location.pathname.startsWith('/real-estate')) {
      document.title = 'Real Estate Website';
    } else if (location.pathname.startsWith('/ecommerce-website')) {
      document.title = 'Ecommerce Website';
    } else if (location.pathname.startsWith('/restaurant')) {
      document.title = 'Restaurant Website';
    } else {
      document.title = 'Pranesh Tech';
      api.post('/system/track-visitor').catch(() => {});
    }
  }, [location.pathname]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <TitleUpdater />
      <Routes>
        <Route path="/admin/*" element={<AdminApp />} />
        <Route path="/employee/*" element={<EmployeeApp />} />
        <Route path="/client/*" element={<ClientPortalApp />} />
        <Route path="/stitch/*" element={<StitchApp />} />
        <Route path="/blog-website/*" element={<BlogWebsite />} />
        <Route path="/beauty-website/*" element={<BeautyWebsite />} />
        <Route path="/hospital-website/*" element={<HospitalWebsite />} />
        <Route path="/real-estate/*" element={<RealEstate />} />
        <Route path="/ecommerce-website/*" element={<EcommerceWebsite />} />
        <Route path="/restaurant/*" element={<Restaurant />} />
        <Route path="/*" element={<ClientApp />} />
      </Routes>
    </BrowserRouter>
  );
}

function EmployeeApp() {
  return (
    <EmployeeAuthProvider>
      <Routes>
        <Route path="login" element={<EmployeeLoginPage />} />
        <Route
          path="/"
          element={
            <EmployeePrivateRoute>
              <EmployeeLayout />
            </EmployeePrivateRoute>
          }
        >
          <Route index element={<EmployeeDashboard />} />
          <Route path="projects" element={<EmployeeProjectsPage />} />
          <Route path="files" element={<EmployeeFilesPage />} />
          <Route path="inbox" element={<EmployeeInboxPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/employee" replace />} />
      </Routes>
    </EmployeeAuthProvider>
  );
}

function ClientPortalApp() {
  return (
    <ClientAuthProvider>
      <Routes>
        <Route path="login" element={<ClientLoginPage />} />
        <Route
          path="/"
          element={
            <ClientPrivateRoute>
              <ClientLayout />
            </ClientPrivateRoute>
          }
        >
          <Route index element={<ClientDashboard />} />
          <Route path="projects" element={<ClientProjectsPage />} />
          <Route path="invoices" element={<ClientInvoicesPage />} />
          <Route path="messages" element={<ClientMessagesPage />} />
          <Route path="settings" element={<ClientSettingsPage />} />
          <Route path="profile" element={<ClientProfilePage />} />
        </Route>
        <Route path="*" element={<Navigate to="/client" replace />} />
      </Routes>
    </ClientAuthProvider>
  );
}
