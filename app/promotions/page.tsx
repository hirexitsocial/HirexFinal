'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, MousePointerClick, Eye, Rocket, Activity, BarChart3 } from 'lucide-react';
import { useEcosystemStore } from '@/store/useEcosystemStore';

// --- MOCK DATA ---
const ACTIVE_CAMPAIGNS = [
  {
    id: 1,
    name: 'Audio Deepfake Shield API',
    status: 'Active',
    budget: '$50.00 / day',
    metrics: {
      impressions: '124.5k',
      clicks: '8,432',
      ctr: '6.7%',
      conversions: 412,
    },
    progress: 78,
  },
  {
    id: 2,
    name: 'Jeevandhaara Telehealth Expansion',
    status: 'Optimizing',
    budget: '$120.00 / day',
    metrics: {
      impressions: '84.2k',
      clicks: '3,104',
      ctr: '3.6%',
      conversions: 189,
    },
    progress: 45,
  },
  {
    id: 3,
    name: 'Devkraft Verified Pro Subscription',
    status: 'Learning',
    budget: '$25.00 / day',
    metrics: {
      impressions: '12.1k',
      clicks: '845',
      ctr: '6.9%',
      conversions: 84,
    },
    progress: 15,
  }
];

// --- CAMPAIGN CARD COMPONENT ---
const CampaignCard = ({ campaign, index }: { campaign: typeof ACTIVE_CAMPAIGNS[0], index: number }) => {
  const { updateScore } = useEcosystemStore();
  const [boosted, setBoosted] = useState(false);

  const handleBoost = () => {
    if (!boosted) {
      setBoosted(true);
      updateScore(20); // Investing in the ecosystem gives a massive +20 Trust Score!
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="p-6 bg-black border border-mono hover:border-white transition-colors duration-300 group flex flex-col"
    >
      {/* Header */}
      <div className="flex justify-between items-start mb-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-400">
              {campaign.status}
            </span>
          </div>
          <h3 className="text-xl font-bold text-white tracking-tight leading-snug">
            {campaign.name}
          </h3>
        </div>
        <div className="text-right">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-500 block mb-1">
            Spend Limit
          </span>
          <span className="text-sm font-mono text-white">{campaign.budget}</span>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 gap-px bg-mono border border-mono mb-6">
        <div className="bg-black p-4">
          <div className="flex items-center gap-1.5 text-neutral-500 text-[10px] uppercase tracking-widest font-bold mb-2">
            <Eye size={12} /> Reach
          </div>
          <span className="text-2xl font-light tracking-tighter text-white">{campaign.metrics.impressions}</span>
        </div>
        <div className="bg-black p-4">
          <div className="flex items-center gap-1.5 text-neutral-500 text-[10px] uppercase tracking-widest font-bold mb-2">
            <MousePointerClick size={12} /> Clicks
          </div>
          <span className="text-2xl font-light tracking-tighter text-white">{campaign.metrics.clicks}</span>
        </div>
        <div className="bg-black p-4">
          <div className="flex items-center gap-1.5 text-neutral-500 text-[10px] uppercase tracking-widest font-bold mb-2">
            <Activity size={12} /> CTR
          </div>
          <span className="text-2xl font-light tracking-tighter text-white">{campaign.metrics.ctr}</span>
        </div>
        <div className="bg-black p-4">
          <div className="flex items-center gap-1.5 text-neutral-500 text-[10px] uppercase tracking-widest font-bold mb-2">
            <TrendingUp size={12} /> Conversions
          </div>
          <span className="text-2xl font-light tracking-tighter text-white">{campaign.metrics.conversions}</span>
        </div>
      </div>

      {/* Budget Progress */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-500">
            Daily Budget Exhaustion
          </span>
          <span className="text-xs font-mono text-white">{campaign.progress}%</span>
        </div>
        <div className="w-full bg-neutral-900 h-1 relative overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${campaign.progress}%` }}
            transition={{ duration: 1, delay: 0.5 + (index * 0.1) }}
            className="absolute top-0 left-0 h-full bg-white"
          />
        </div>
      </div>

      {/* Action Footer */}
      <div className="pt-4 mt-auto">
        <button 
          onClick={handleBoost}
          disabled={boosted}
          className={`w-full flex items-center justify-center gap-2 py-3 text-xs font-bold uppercase tracking-[0.2em] transition-all ${
            boosted 
              ? 'bg-neutral-900 text-neutral-500 border border-neutral-800 cursor-not-allowed'
              : 'bg-white text-black hover:bg-neutral-200'
          }`}
        >
          {boosted ? 'Algorithm Boosted' : <><Rocket size={14} /> Inject Capital</>}
        </button>
      </div>
    </motion.div>
  );
};

// --- MAIN PAGE ---
export default function PromotionsPage() {
  return (
    <div className="max-w-7xl mx-auto py-6 space-y-8 animate-in fade-in duration-700">
      
      {/* Header Section */}
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-mono">
        <div>
          <h1 className="text-4xl lg:text-5xl font-light text-white tracking-tighter mb-2">
            Campaign <span className="font-bold">Command</span>.
          </h1>
          <p className="text-neutral-500 text-sm tracking-wide uppercase">
            ALGORITHMIC REACH & CONVERSION TRACKING
          </p>
        </div>
        
        <button className="flex items-center gap-2 px-6 py-3 border border-mono text-white text-xs font-bold uppercase tracking-widest hover:border-white transition-colors bg-black">
          <BarChart3 size={16} /> Global Analytics
        </button>
      </header>

      {/* Campaigns Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-px bg-mono border border-mono">
        {ACTIVE_CAMPAIGNS.map((campaign, index) => (
          <CampaignCard key={campaign.id} campaign={campaign} index={index} />
        ))}
        
        {/* Empty State / Create New Card */}
        <div className="p-6 bg-black border border-mono hover:border-white transition-colors duration-300 flex flex-col items-center justify-center min-h-[400px] cursor-pointer group">
          <div className="w-12 h-12 rounded-full border border-neutral-700 flex items-center justify-center mb-4 group-hover:bg-white group-hover:text-black transition-colors text-neutral-500">
            <span className="text-2xl font-light">+</span>
          </div>
          <h3 className="text-sm font-bold text-white uppercase tracking-widest mb-1">
            New Campaign
          </h3>
          <p className="text-xs text-neutral-500 uppercase tracking-[0.2em] text-center px-4">
            Deploy capital to scale your ecosystem presence
          </p>
        </div>
      </div>
    </div>
  );
}