'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Utensils, ShoppingBag, Settings, Store, Sparkles } from 'lucide-react';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const navItems = [
    { label: 'Overview', href: '/dashboard', icon: LayoutDashboard },
    { label: 'Live Kitchen Kanban', href: '/dashboard/orders', icon: ShoppingBag },
    { label: 'Menu Management', href: '/dashboard/menu', icon: Utensils },
    { label: 'Store Settings', href: '/dashboard/settings', icon: Settings },
  ];

  return (
    <div className="flex flex-1 min-h-[calc(100vh-4rem)]">
      {/* Partner Sidebar */}
      <aside className="w-64 border-r bg-card hidden md:flex flex-col justify-between p-4 shrink-0 shadow-xs">
        <div className="space-y-6">
          <div className="flex items-center gap-3 px-2 py-1 border-b pb-4">
            <div className="h-10 w-10 rounded-xl bg-orange-500/10 text-orange-600 font-bold flex items-center justify-center">
              <Store className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-bold text-sm leading-tight">Artisan Pizza Lab</h3>
              <p className="text-[11px] text-muted-foreground">Partner Portal</p>
            </div>
          </div>

          <nav className="space-y-1 text-sm font-semibold">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-colors ${
                    isActive
                      ? 'bg-primary text-primary-foreground shadow-sm'
                      : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* AI Insight Badge */}
        <div className="p-3 rounded-2xl bg-gradient-to-br from-orange-500/10 to-amber-500/10 border border-orange-500/20 text-xs space-y-1">
          <div className="flex items-center gap-1 text-orange-600 font-bold">
            <Sparkles className="h-3.5 w-3.5" /> AI Revenue Boost
          </div>
          <p className="text-muted-foreground text-[11px]">
            Active recommendations available in Overview.
          </p>
        </div>
      </aside>

      {/* Main Dashboard Content Area */}
      <main className="flex-1 p-6 md:p-8 bg-muted/10 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}
