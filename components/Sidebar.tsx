// components/Sidebar.tsx
'use client';

import { LayoutDashboard, Briefcase, Calendar, ShoppingBag, Megaphone, User } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navItems = [
  { name: 'Dashboard', icon: LayoutDashboard, href: '/' },
  { name: 'Jobs', icon: Briefcase, href: '/jobs' },
  { name: 'Events', icon: Calendar, href: '/events' },
  { name: 'Marketplace', icon: ShoppingBag, href: '/marketplace' },
  { name: 'Promotions', icon: Megaphone, href: '/promotions' },
  { name: 'Profile', icon: User, href: '/profile' },
];

export const Sidebar = () => {
  const pathname = usePathname();

  return (
    <aside className="w-64 border-r border-mono bg-black p-6 flex flex-col h-screen sticky top-0">
      
      {/* Brutalist Logo */}
      <div className="flex items-center gap-3 mb-12">
        <div className="h-8 w-8 bg-white text-black flex items-center justify-center font-black text-lg">
          D
        </div>
        <span className="text-xl font-bold tracking-tighter text-white uppercase">Devkraft</span>
      </div>
      
      <nav className="space-y-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link 
              key={item.name} 
              href={item.href} 
              className={`flex items-center gap-4 px-3 py-3 transition-colors ${
                isActive 
                  ? 'bg-white text-black' 
                  : 'text-neutral-500 hover:text-white'
              }`}
            >
              <item.icon 
                size={18} 
                className={isActive ? 'stroke-[2.5px]' : 'stroke-2'} 
              />
              <span className={`text-sm tracking-wide ${isActive ? 'font-bold' : 'font-medium'}`}>
                {item.name}
              </span>
            </Link>
          );
        })}
      </nav>

      {/* Minimal Status Indicator */}
      <div className="mt-auto pt-6 border-t border-mono">
        <div className="text-[10px] text-neutral-500 font-bold uppercase tracking-[0.2em] mb-2">
          System Status
        </div>
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></div>
          <span className="text-xs font-medium text-neutral-300 tracking-wide">Operational</span>
        </div>
      </div>
    </aside>
  );
};