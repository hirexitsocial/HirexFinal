// app/page.tsx
'use client';

import { Briefcase, Calendar, ShieldCheck, TrendingUp } from 'lucide-react';
import { StatCard } from '@/components/dashboard/StatCard';
import { useEcosystemStore } from '@/store/useEcosystemStore';

export default function DashboardPage() {
  const { userName, trustScore, userRank } = useEcosystemStore();

  return (
    <div className="max-w-7xl mx-auto space-y-12 py-6 animate-in fade-in duration-700">
      
      {/* Header Section */}
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-mono">
        <div>
          <h1 className="text-4xl lg:text-5xl font-light text-white tracking-tighter mb-2">
            Welcome, <span className="font-bold">{userName}</span>.
          </h1>
          <p className="text-neutral-500 text-sm tracking-wide">
            YOUR PROFESSIONAL ECOSYSTEM OVERVIEW
          </p>
        </div>
        
        {/* Brutalist Trust Badge */}
        <div className="flex items-center gap-3 px-5 py-2 border border-mono hover:border-white transition-colors bg-black">
          <ShieldCheck className="text-white" size={18} strokeWidth={1.5} />
          <div className="flex flex-col">
            <span className="text-[10px] text-neutral-500 font-bold uppercase tracking-[0.2em] leading-none mb-1">
              {userRank}
            </span>
            <span className="text-sm font-bold text-white leading-none">
              Score: {trustScore}
            </span>
          </div>
        </div>
      </header>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-mono border border-mono">
        {/* The grid gap-px and bg-mono trick creates perfect 1px borders between items */}
        <StatCard title="Job Matches" value="24" trend="12" trendUp={true} Icon={Briefcase} delay={0.1} />
        <StatCard title="Events" value="03" trend="8" trendUp={true} Icon={Calendar} delay={0.2} />
        <StatCard title="Profile Views" value="1.2k" trend="24" trendUp={true} Icon={TrendingUp} delay={0.3} />
        <StatCard title="Trust Index" value={trustScore} trend="5" trendUp={true} Icon={ShieldCheck} delay={0.4} />
      </div>

      {/* Main Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column (Wider) */}
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-xs font-bold text-neutral-500 uppercase tracking-[0.2em]">Activity Feed</h2>
          <div className="border border-mono h-96 flex items-center justify-center p-8">
             <p className="text-neutral-600 font-mono text-sm uppercase tracking-widest">[ Chart Data Pending ]</p>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-4">
          <h2 className="text-xs font-bold text-neutral-500 uppercase tracking-[0.2em]">AI Insights</h2>
          <div className="border border-mono h-96 flex items-center justify-center p-8">
            <p className="text-neutral-600 font-mono text-sm uppercase tracking-widest">[ Logic Engine Idle ]</p>
          </div>
        </div>

      </div>
    </div>
  );
}