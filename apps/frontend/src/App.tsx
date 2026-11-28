import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { TenantProvider } from './contexts/TenantContext';
import { AuthGuard } from './components/guards/AuthGuard';
import { RoleGuard } from './components/guards/RoleGuard';
import { Toaster } from './components/ui/toaster';

// Layouts
import { SuperAdminLayout } from './layouts/SuperAdminLayout';
import { TenantLayout } from './layouts/TenantLayout';

// Pages
import { LoginPage } from './pages/LoginPage';
import { SuperAdminDashboard } from './pages/SuperAdminDashboard';
import { TenantDashboard } from './pages/TenantDashboard';
import { ProjectsPage } from './pages/ProjectsPage';
import { TenantsPage } from './pages/TenantsPage';
import { PlansPage } from './pages/PlansPage';
import { FeaturesPage } from './pages/FeaturesPage';
import { SubscriptionPage } from './pages/SubscriptionPage';

function App() {
  return (
    <AuthProvider>
      <TenantProvider>
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<LoginPage />} />

          {/* Super Admin Routes */}
          <Route
            path="/admin"
            element={
              <AuthGuard>
                <RoleGuard allowedRoles={['SUPER_ADMIN']}>
                  <SuperAdminLayout />
                </RoleGuard>
              </AuthGuard>
            }
          >
            <Route index element={<Navigate to="/admin/dashboard" replace />} />
            <Route path="dashboard" element={<SuperAdminDashboard />} />
            <Route path="tenants" element={<TenantsPage />} />
            <Route path="plans" element={<PlansPage />} />
            <Route path="features" element={<FeaturesPage />} />
          </Route>

          {/* Tenant Routes */}
          <Route
            path="/"
            element={
              <AuthGuard>
                <RoleGuard allowedRoles={['TENANT_ADMIN', 'TENANT_USER']}>
                  <TenantLayout />
                </RoleGuard>
              </AuthGuard>
            }
          >
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="dashboard" element={<TenantDashboard />} />
            <Route path="projects" element={<ProjectsPage />} />
            <Route path="subscription" element={<SubscriptionPage />} />
            
            {/* Placeholder routes for features */}
            <Route
              path="analytics"
              element={
                <div className="flex items-center justify-center h-96">
                  <div className="text-center">
                    <h2 className="text-2xl font-bold mb-2">Analytics</h2>
                    <p className="text-muted-foreground">Coming soon...</p>
                  </div>
                </div>
              }
            />
            <Route
              path="team"
              element={
                <div className="flex items-center justify-center h-96">
                  <div className="text-center">
                    <h2 className="text-2xl font-bold mb-2">Team Management</h2>
                    <p className="text-muted-foreground">Coming soon...</p>
                  </div>
                </div>
              }
            />
            <Route
              path="settings"
              element={
                <div className="flex items-center justify-center h-96">
                  <div className="text-center">
                    <h2 className="text-2xl font-bold mb-2">Settings</h2>
                    <p className="text-muted-foreground">Coming soon...</p>
                  </div>
                </div>
              }
            />
          </Route>

          {/* Catch all - redirect to login */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>

        <Toaster />
      </TenantProvider>
    </AuthProvider>
  );
}

export default App;
