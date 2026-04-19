'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Star, ShieldCheck, ArrowRight, Filter } from 'lucide-react';
import { useEcosystemStore } from '@/store/useEcosystemStore';

// --- MOCK DATA ---
const CATEGORIES = ['All', 'Development', 'Design', 'Marketing', 'AI Tools'];

const MOCK_SERVICES = [
  {
    id: 1,
    title: 'Custom Next.js SaaS Architecture',
    provider: 'Alex Chen',
    providerScore: 92,
    category: 'Development',
    price: '$1,200',
    rating: 4.9,
    reviews: 128,
  },
  {
    id: 2,
    title: 'Minimalist Brand Identity & Logo',
    provider: 'Sarah Jenkins',
    providerScore: 85,
    category: 'Design',
    price: '$850',
    rating: 4.8,
    reviews: 94,
  },
  {
    id: 3,
    title: 'Fine-tuned LLM Deployment',
    provider: 'Neural Labs',
    providerScore: 98,
    category: 'AI Tools',
    price: '$2,500',
    rating: 5.0,
    reviews: 42,
  },
  {
    id: 4,
    title: 'Go-to-Market Growth Strategy',
    provider: 'Marcus Webb',
    providerScore: 76,
    category: 'Marketing',
    price: '$600',
    rating: 4.6,
    reviews: 56,
  },
  {
    id: 5,
    title: 'React Native Mobile App MVP',
    provider: 'Alex Chen',
    providerScore: 92,
    category: 'Development',
    price: '$3,000',
    rating: 4.9,
    reviews: 88,
  },
  {
    id: 6,
    title: 'Framer Motion UI Animations',
    provider: 'Elena Rodriguez',
    providerScore: 88,
    category: 'Design',
    price: '$400',
    rating: 4.7,
    reviews: 112,
  }
];

// --- SERVICE CARD COMPONENT ---
const ServiceCard = ({ service, index }: { service: typeof MOCK_SERVICES[0], index: number }) => {
  const { updateScore } = useEcosystemStore();
  const [purchased, setPurchased] = useState(false);

  const handlePurchase = () => {
    if (!purchased) {
      setPurchased(true);
      updateScore(15); // Transactions give a massive +15 Trust Score!
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="p-6 bg-black border border-mono hover:border-white transition-colors duration-300 group flex flex-col h-full justify-between"
    >
      <div>
        {/* Provider Meta */}
        <div className="flex justify-between items-start mb-6 pb-6 border-b border-mono">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-500 block mb-1">
              Provider
            </span>
            <span className="text-sm font-mono text-white">{service.provider}</span>
          </div>
          
          <div className="flex items-center gap-1.5 bg-white/5 border border-white/10 px-2 py-1">
            <ShieldCheck size={14} className={service.providerScore >= 90 ? "text-white" : "text-neutral-500"} />
            <span className="text-xs font-bold text-white">{service.providerScore}</span>
          </div>
        </div>

        {/* Service Details */}
        <div className="mb-6">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-500 block mb-3">
            {service.category}
          </span>
          <h3 className="text-xl font-bold text-white tracking-tight leading-snug mb-4">
            {service.title}
          </h3>
          
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 text-white text-sm font-bold">
              <Star size={14} className="fill-white" />
              {service.rating.toFixed(1)}
            </div>
            <span className="text-neutral-600 text-xs font-mono">({service.reviews} verified)</span>
          </div>
        </div>
      </div>

      {/* Footer Action */}
      <div className="pt-6 mt-4 border-t border-mono flex items-center justify-between">
        <span className="text-2xl font-light tracking-tighter text-white">
          {service.price}
        </span>
        
        <button 
          onClick={handlePurchase}
          disabled={purchased}
          className={`flex items-center gap-2 px-5 py-2 text-xs font-bold uppercase tracking-widest transition-all ${
            purchased 
              ? 'bg-neutral-900 text-neutral-500 border border-neutral-800 cursor-not-allowed'
              : 'bg-white text-black hover:bg-neutral-200'
          }`}
        >
          {purchased ? 'Initiated' : 'Procure'} <ArrowRight size={14} />
        </button>
      </div>
    </motion.div>
  );
};

// --- MAIN PAGE ---
export default function MarketplacePage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Filter Logic
  const filteredServices = MOCK_SERVICES.filter(service => {
    const matchesCategory = activeCategory === 'All' || service.category === activeCategory;
    const matchesSearch = service.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          service.provider.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto py-6 space-y-8 animate-in fade-in duration-700">
      
      {/* Header Section */}
      <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-mono">
        <div>
          <h1 className="text-4xl lg:text-5xl font-light text-white tracking-tighter mb-2">
            Service <span className="font-bold">Marketplace</span>.
          </h1>
          <p className="text-neutral-500 text-sm tracking-wide uppercase">
            B2B FREELANCE & DIGITAL ASSETS
          </p>
        </div>
        
        <div className="relative w-full lg:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500" size={16} />
          <input 
            type="text"
            placeholder="Search services or providers..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-black border border-mono text-white text-sm py-2 pl-9 pr-4 focus:outline-none focus:border-white transition-colors placeholder:text-neutral-600"
          />
        </div>
      </header>

      {/* Filter Navigation */}
      <div className="flex items-center gap-2 overflow-x-auto pb-4 scrollbar-hide">
        <Filter size={16} className="text-neutral-500 mr-2 shrink-0" />
        {CATEGORIES.map(category => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`px-4 py-1.5 text-xs font-bold uppercase tracking-widest whitespace-nowrap transition-colors border ${
              activeCategory === category 
                ? 'bg-white text-black border-white' 
                : 'bg-black text-neutral-500 border-mono hover:text-white hover:border-neutral-500'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-mono border border-mono">
        {filteredServices.length > 0 ? (
          filteredServices.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))
        ) : (
          <div className="col-span-full p-16 bg-black flex flex-col items-center justify-center text-center">
            <Search size={32} className="text-neutral-700 mb-4" />
            <p className="text-white font-bold tracking-tight">No services found</p>
            <p className="text-neutral-500 text-sm mt-1">Adjust your filters or try a different search term.</p>
          </div>
        )}
      </div>
    </div>
  );
}