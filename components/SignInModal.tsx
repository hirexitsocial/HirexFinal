'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Fingerprint } from 'lucide-react';
import { useEcosystemStore } from '@/store/useEcosystemStore';

export const SignInModal = () => {
  const [name, setName] = useState('');
  const { isAuthenticated, login } = useEcosystemStore();

  if (isAuthenticated) return null; // Hide modal if logged in

  const handleJoin = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length > 1) {
      login(name);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full bg-black border border-mono p-8 relative overflow-hidden"
      >
        {/* Decorative Grid Lines */}
        <div className="absolute top-0 left-8 w-px h-full bg-white/5" />
        <div className="absolute top-8 left-0 w-full h-px bg-white/5" />

        <div className="relative z-10 flex flex-col gap-8">
          <div className="flex justify-center">
            <Fingerprint size={48} className="text-white" strokeWidth={1} />
          </div>

          <div className="text-center space-y-2">
            <h2 className="text-2xl font-light tracking-tighter text-white">
              INITIALIZE IDENTITY
            </h2>
            <p className="text-neutral-500 text-xs tracking-[0.2em] uppercase">
              Secure professional ecosystem
            </p>
          </div>

          <form onSubmit={handleJoin} className="space-y-4">
            <input 
              type="text" 
              placeholder="Enter your full name..."
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-transparent border-b border-mono text-white text-center py-3 text-lg focus:outline-none focus:border-white transition-colors placeholder:text-neutral-700 font-light tracking-wide"
              autoFocus
            />
            <button 
              type="submit"
              disabled={name.length < 2}
              className="w-full py-4 text-xs font-bold uppercase tracking-[0.2em] flex items-center justify-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed bg-white text-black hover:bg-neutral-200"
            >
              <ShieldCheck size={16} />
              Request Access
            </button>
          </form>
        </div>
      </motion.div>
    </div>
  );
};