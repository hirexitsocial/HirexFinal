// components/dashboard/StatCard.tsx
'use client';

import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  trend: string;
  trendUp: boolean;
  Icon: LucideIcon;
  delay?: number;
}

export const StatCard = ({ title, value, trend, trendUp, Icon, delay = 0 }: StatCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className="p-6 bg-black border border-mono hover:border-white transition-colors duration-300 group flex flex-col justify-between h-40"
    >
      <div className="flex justify-between items-start">
        <Icon size={20} className="text-neutral-400 group-hover:text-white transition-colors" />
        
        {/* Stark black and white trend indicator */}
        <div className="flex items-center gap-1 text-xs font-bold font-mono">
          <span className={trendUp ? "text-white" : "text-neutral-500"}>
            {trendUp ? '↑' : '↓'} {trend}%
          </span>
        </div>
      </div>

      <div>
        <h3 className="text-neutral-500 text-xs font-bold uppercase tracking-widest mb-2">
          {title}
        </h3>
        <p className="text-4xl font-light text-white tracking-tighter">
          {value}
        </p>
      </div>
    </motion.div>
  );
};