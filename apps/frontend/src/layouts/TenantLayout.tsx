import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useTenant } from '../contexts/TenantContext';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import {
  FolderKanban,
  LayoutDashboard,
  Users,
  CreditCard,
  LogOut,
  Menu,
  X,
  BarChart3,
  UserCircle,
  Settings,
} from 'lucide-react';
import { useState } from 'react';

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard, feature: null },
  { name: 'Projects', href: '/projects', icon: FolderKanban, feature: 'PROJECTS' },
  { name: 'Analytics', href: '/analytics', icon: BarChart3, feature: 'ANALYTICS' },
  { name: 'Team', href: '/team', icon: Users, feature: 'TEAM_MANAGEMENT' },
  { name: 'Subscription', href: '/subscription', icon: CreditCard, feature: null },
];

export function TenantLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { currentTenant, hasFeature } = useTenant();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 z-50 h-full w-64 bg-card border-r transition-transform duration-200 ease-in-out
          ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
          lg:translate-x-0
        `}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b">
            <div className="flex-1 min-w-0">
              <h2 className="text-lg font-bold truncate">{currentTenant?.name}</h2>
              <p className="text-xs text-muted-foreground">
                {currentTenant?.slug}
              </p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setIsSidebarOpen(false)}
            >
              <X className="h-5 w-5" />
            </Button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
            {navigation.map((item) => {
              const isActive = location.pathname === item.href;
              const hasAccess = !item.feature || hasFeature(item.feature);

              return (
                <div key={item.name} className="relative">
                  <Link
                    to={item.href}
                    className={`
                      flex items-center gap-3 px-3 py-2 rounded-lg transition-colors
                      ${
                        isActive
                          ? 'bg-primary text-primary-foreground'
                          : hasAccess
                          ? 'hover:bg-accent'
                          : 'opacity-50 cursor-not-allowed'
                      }
                    `}
                    onClick={(e) => {
                      if (!hasAccess) {
                        e.preventDefault();
                        return;
                      }
                      setIsSidebarOpen(false);
                    }}
                  >
                    <item.icon className="h-5 w-5" />
                    <span className="font-medium">{item.name}</span>
                    {!hasAccess && (
                      <Badge variant="secondary" className="ml-auto text-xs">
                        Pro
                      </Badge>
                    )}
                  </Link>
                </div>
              );
            })}

            <div className="pt-4 mt-4 border-t">
              <Link
                to="/settings"
                className={`
                  flex items-center gap-3 px-3 py-2 rounded-lg transition-colors
                  ${
                    location.pathname === '/settings'
                      ? 'bg-primary text-primary-foreground'
                      : 'hover:bg-accent'
                  }
                `}
                onClick={() => setIsSidebarOpen(false)}
              >
                <Settings className="h-5 w-5" />
                <span className="font-medium">Settings</span>
              </Link>
            </div>
          </nav>

          {/* User Info */}
          <div className="p-4 border-t">
            <div className="flex items-center gap-3 mb-3">
              <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                <UserCircle className="h-6 w-6 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{user?.email}</p>
                <p className="text-xs text-muted-foreground capitalize">
                  {user?.role?.toLowerCase().replace('tenant_', '')}
                </p>
              </div>
            </div>
            <Button
              variant="outline"
              size="sm"
              className="w-full"
              onClick={handleLogout}
            >
              <LogOut className="mr-2 h-4 w-4" />
              Logout
            </Button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="lg:pl-64">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 bg-background border-b">
          <div className="flex items-center justify-between px-4 py-3">
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setIsSidebarOpen(true)}
            >
              <Menu className="h-5 w-5" />
            </Button>
            <div className="flex-1" />
            {currentTenant && (
              <Badge variant="outline">
                {currentTenant.status}
              </Badge>
            )}
          </div>
        </header>

        {/* Page Content */}
        <main className="p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
