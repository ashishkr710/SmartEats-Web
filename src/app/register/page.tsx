'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { User, Mail, Lock, Utensils, ArrowRight, Store } from 'lucide-react';
import { useAuthStore } from '@/features/auth/store/auth.store';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

export default function RegisterPage() {
  const router = useRouter();
  const setAuth = useAuthStore((s) => s.setAuth);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'CUSTOMER' | 'RESTAURANT_OWNER'>('CUSTOMER');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !password) {
      toast.error('Please fill in all required fields.');
      return;
    }

    setLoading(true);

    setTimeout(() => {
      setAuth(
        {
          id: `usr-${Date.now()}`,
          email,
          name,
          role,
        },
        `mock-jwt-token-${Date.now()}`
      );

      setLoading(false);
      toast.success('Account created successfully!');
      if (role === 'RESTAURANT_OWNER') {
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
          <h1 className="text-3xl font-extrabold tracking-tight">Create Account</h1>
          <p className="text-sm text-muted-foreground">Join SmartEats food platform</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Account Role Selector */}
          <div className="grid grid-cols-2 gap-3 pb-2">
            <button
              type="button"
              onClick={() => setRole('CUSTOMER')}
              className={`p-3 rounded-2xl border text-xs font-bold flex flex-col items-center gap-1 transition-all ${
                role === 'CUSTOMER' ? 'border-primary bg-primary/10 text-primary ring-2 ring-primary/20' : 'border-border text-muted-foreground'
              }`}
            >
              <User className="h-4 w-4" /> Customer
            </button>
            <button
              type="button"
              onClick={() => setRole('RESTAURANT_OWNER')}
              className={`p-3 rounded-2xl border text-xs font-bold flex flex-col items-center gap-1 transition-all ${
                role === 'RESTAURANT_OWNER' ? 'border-primary bg-primary/10 text-primary ring-2 ring-primary/20' : 'border-border text-muted-foreground'
              }`}
            >
              <Store className="h-4 w-4" /> Restaurant Owner
            </button>
          </div>

          <div className="space-y-1.5 text-sm">
            <label className="font-semibold text-xs text-muted-foreground">Full Name</label>
            <div className="relative">
              <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="John Doe"
                className="w-full h-10 pl-9 pr-3 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm"
              />
            </div>
          </div>

          <div className="space-y-1.5 text-sm">
            <label className="font-semibold text-xs text-muted-foreground">Email Address</label>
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
            {loading ? 'Creating account...' : 'Create Account'} <ArrowRight className="h-4 w-4 ml-1" />
          </Button>
        </form>

        <div className="text-center text-xs text-muted-foreground pt-2 border-t">
          Already registered?{' '}
          <Link href="/login" className="font-bold text-primary hover:underline">
            Sign in
          </Link>
        </div>
      </div>
    </div>
  );
}
