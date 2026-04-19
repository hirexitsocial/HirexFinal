'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, MapPin, DollarSign, Zap, CheckCircle2, XCircle } from 'lucide-react';
import { useEcosystemStore } from '@/store/useEcosystemStore';

// --- MOCK DATA ---
const MOCK_JOBS = [
  { 
    id: 1, 
    title: 'Senior Frontend Engineer', 
    company: 'Vercel', 
    location: 'Remote', 
    salary: '$120k - $160k', 
    match: 94, 
    matchedSkills: ['React', 'Next.js', 'TypeScript'], 
    missingSkills: ['GraphQL'] 
  },
  { 
    id: 2, 
    title: 'Product Designer', 
    company: 'Linear', 
    location: 'San Francisco, CA', 
    salary: '$110k - $150k', 
    match: 82, 
    matchedSkills: ['Figma', 'Prototyping', 'UI/UX'], 
    missingSkills: ['Framer Motion'] 
  },
  { 
    id: 3, 
    title: 'Full Stack Developer', 
    company: 'Stripe', 
    location: 'Remote', 
    salary: '$130k - $170k', 
    match: 76, 
    matchedSkills: ['Node.js', 'React'], 
    missingSkills: ['PostgreSQL', 'Go'] 
  },
  { 
    id: 4, 
    title: 'Backend Engineer', 
    company: 'Supabase', 
    location: 'Remote', 
    salary: '$140k - $180k', 
    match: 55, 
    matchedSkills: ['PostgreSQL'], 
    missingSkills: ['Rust', 'Docker', 'Kubernetes'] 
  },
];

// --- JOB CARD COMPONENT ---
const JobCard = ({ job, index }: { job: typeof MOCK_JOBS[0], index: number }) => {
  const { updateScore } = useEcosystemStore();
  const [applied, setApplied] = useState(false);

  const handleApply = () => {
    setApplied(true);
    updateScore(5); // Applying gives you +5 Trust Score!
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="p-6 bg-black border border-mono hover:border-white transition-colors duration-300 group flex flex-col gap-6"
    >
      {/* Header: Title & AI Score */}
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-xl font-bold text-white tracking-tight mb-1">{job.title}</h3>
          <p className="text-neutral-500 font-mono text-xs uppercase tracking-widest">{job.company}</p>
        </div>
        <div className="flex flex-col items-end">
          <div className="flex items-center gap-1 text-xs font-bold text-neutral-500 uppercase tracking-widest mb-1">
            <Zap size={14} className={job.match >= 80 ? "text-white" : "text-neutral-600"} />
            AI Match
          </div>
          <span className={`text-3xl font-light tracking-tighter ${job.match >= 80 ? 'text-white' : 'text-neutral-400'}`}>
            {job.match}%
          </span>
        </div>
      </div>

      {/* Visual Match Bar */}
      <div className="w-full bg-neutral-900 h-1 relative overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${job.match}%` }}
          transition={{ duration: 1, delay: 0.5 + (index * 0.1), ease: "easeOut" }}
          className="absolute top-0 left-0 h-full bg-white"
        />
      </div>

      {/* Skills Analysis */}
      <div className="grid grid-cols-2 gap-4 text-sm">
        <div>
          <span className="text-neutral-500 text-[10px] uppercase tracking-[0.2em] font-bold block mb-2">Verified</span>
          <div className="flex flex-wrap gap-2">
            {job.matchedSkills.map(skill => (
              <span key={skill} className="flex items-center gap-1 text-white bg-white/5 px-2 py-1 border border-white/10 text-xs">
                <CheckCircle2 size={12} className="text-neutral-400" /> {skill}
              </span>
            ))}
          </div>
        </div>
        <div>
          <span className="text-neutral-500 text-[10px] uppercase tracking-[0.2em] font-bold block mb-2">Missing</span>
          <div className="flex flex-wrap gap-2">
            {job.missingSkills.map(skill => (
              <span key={skill} className="flex items-center gap-1 text-neutral-500 border border-mono px-2 py-1 text-xs">
                <XCircle size={12} className="text-neutral-600" /> {skill}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Footer: Metadata & Action */}
      <div className="flex items-center justify-between pt-4 border-t border-mono mt-auto">
        <div className="flex gap-4">
          <div className="flex items-center gap-1 text-neutral-500 text-xs font-mono">
            <MapPin size={14} /> {job.location}
          </div>
          <div className="flex items-center gap-1 text-neutral-500 text-xs font-mono">
            <DollarSign size={14} /> {job.salary}
          </div>
        </div>
        
        <button 
          onClick={handleApply}
          disabled={applied}
          className={`px-6 py-2 text-xs font-bold uppercase tracking-widest transition-all ${
            applied 
              ? 'bg-neutral-900 text-neutral-500 border border-neutral-800 cursor-not-allowed' 
              : 'bg-white text-black hover:bg-neutral-200'
          }`}
        >
          {applied ? 'Applied' : 'One-Click Apply'}
        </button>
      </div>
    </motion.div>
  );
};

// --- MAIN PAGE ---
export default function JobsPage() {
  const [searchQuery, setSearchQuery] = useState('');

  // Simple mock filter
  const filteredJobs = MOCK_JOBS.filter(job => 
    job.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    job.company.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto py-6 space-y-8 animate-in fade-in duration-700">
      
      {/* Header Section */}
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-mono">
        <div>
          <h1 className="text-4xl lg:text-5xl font-light text-white tracking-tighter mb-2">
            AI Job <span className="font-bold">Board</span>.
          </h1>
          <p className="text-neutral-500 text-sm tracking-wide">
            ALGORITHMIC MATCHING ENGINE
          </p>
        </div>
        
        {/* Search Bar */}
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500" size={16} />
          <input 
            type="text"
            placeholder="Search roles or companies..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-black border border-mono text-white text-sm py-2 pl-9 pr-4 focus:outline-none focus:border-white transition-colors"
          />
        </div>
      </header>

      {/* Results Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-px bg-mono border border-mono">
        {filteredJobs.length > 0 ? (
          filteredJobs.map((job, index) => (
            <JobCard key={job.id} job={job} index={index} />
          ))
        ) : (
          <div className="col-span-full p-12 bg-black flex flex-col items-center justify-center text-center">
            <Zap size={32} className="text-neutral-700 mb-4" />
            <p className="text-white font-bold tracking-tight">No matches found</p>
            <p className="text-neutral-500 text-sm mt-1">Try adjusting your search criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
}