import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { useToast } from '../hooks/use-toast';

export function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      console.log('🔐 Attempting login...');
      const result = await login(email, password);
      console.log('✅ Login successful!');

      toast({
        title: 'Login successful',
        description: `Welcome back, ${result.user.email}!`,
        duration: 5000, // Show for 5 seconds
      });

      // Navigate based on role
      if (result.user.role === 'SUPER_ADMIN') {
        navigate('/admin/dashboard');
      } else {
        navigate('/dashboard');
      }
    } catch (error: any) {
      console.error('❌ Login failed:', error);
      toast({
        title: 'Login failed',
        description: error.message || error.response?.data?.message || 'Invalid credentials',
        variant: 'destructive',
        duration: 5000, // Show for 5 seconds
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1">
          <CardTitle className="text-2xl font-bold">Welcome back</CardTitle>
          <CardDescription>
            Enter your credentials to access your account
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="user@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={isLoading}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                disabled={isLoading}
              />
            </div>
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? 'Signing in...' : 'Sign in'}
            </Button>
          </form>

          <div className="mt-6 p-4 bg-slate-100 dark:bg-slate-800 rounded-md">
            <p className="text-xs font-semibold mb-2 text-slate-700 dark:text-slate-300">Test Accounts:</p>
            <div className="text-xs space-y-1 font-mono text-slate-600 dark:text-slate-400">
              <p>🔱 Super Admin: superadmin@example.com</p>
              <p>👑 Tenant Admin: admin@acme.test</p>
              <p>👤 Tenant User: user@acme.test</p>
              <p className="mt-3 font-bold text-green-600 dark:text-green-400">🔑 Password: 123</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
