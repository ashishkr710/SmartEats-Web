'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Lock, Mail, ArrowRight, Utensils } from 'lucide-react';
import { useAuthStore } from '@/features/auth/store/auth.store';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

export default function LoginPage() {
  const router = useRouter();
  const setAuth = useAuthStore((s) => s.setAuth);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error('Please fill in both email and password.');
      return;
    }

    setLoading(true);

    setTimeout(() => {
      setAuth(
        {
          id: `usr-${Date.now()}`,
          email,
          name: email.split('@')[0] || 'User',
          role: email.includes('owner') ? 'RESTAURANT_OWNER' : 'CUSTOMER',
        },
        `mock-jwt-token-${Date.now()}`
      );

      setLoading(false);
      toast.success('Successfully logged in!');
      if (email.includes('owner')) {
        router.push('/dashboard');
      } else {
        router.push('/');
      }
    }, 800);
  };

  return (
    <div className="flex flex-1 items-center justify-center px-4 py-16 bg-muted/20">
      <div className="mx-auto max-w-md w-full p-8 rounded-3xl border border-border bg-card shadow-xl space-y-6">
        <div className="text-center space-y-2">
          <div className="h-12 w-12 rounded-2xl bg-gradient-to-tr from-primary to-orange-500 mx-auto flex items-center justify-center text-white font-bold shadow-md">
            <Utensils className="h-6 w-6" />
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight">Welcome back</h1>
          <p className="text-sm text-muted-foreground">Sign in to your SmartEats account</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5 text-sm">
            <label className="font-semibold text-xs text-muted-foreground">Email address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full h-10 pl-9 pr-3 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm"
              />
            </div>
          </div>

          <div className="space-y-1.5 text-sm">
            <label className="font-semibold text-xs text-muted-foreground">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full h-10 pl-9 pr-3 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm"
              />
            </div>
          </div>

          <Button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-primary to-orange-500 text-white font-bold py-3 rounded-xl shadow-md"
          >
            {loading ? 'Signing in...' : 'Sign In'} <ArrowRight className="h-4 w-4 ml-1" />
          </Button>
        </form>

        <div className="text-center text-xs text-muted-foreground pt-2 border-t">
          Don't have an account?{' '}
          <Link href="/register" className="font-bold text-primary hover:underline">
            Create account
          </Link>
        </div>
      </div>
    </div>
  );
}
