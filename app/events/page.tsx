'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Users, Clock, Ticket } from 'lucide-react';
import { useEcosystemStore } from '@/store/useEcosystemStore';

// --- MOCK DATA ---
const MOCK_EVENTS = [
  {
    id: 1,
    title: 'Global AI Hackathon 2026',
    category: 'Hackathon',
    date: 'Oct 24, 2026 • 9:00 AM',
    location: 'Virtual',
    spotsTotal: 500,
    spotsFilled: 482,
    description: 'Build the next generation of autonomous agents. $50k prize pool.'
  },
  {
    id: 2,
    title: 'React Server Components Deep Dive',
    category: 'Tech Talk',
    date: 'Nov 02, 2026 • 6:00 PM',
    location: 'San Francisco, CA',
    spotsTotal: 150,
    spotsFilled: 150, // Sold out scenario
    description: 'An exclusive architectural breakdown of modern Next.js rendering.'
  },
  {
    id: 3,
    title: 'Startup Pitch Night',
    category: 'Networking',
    date: 'Nov 15, 2026 • 7:30 PM',
    location: 'New York, NY',
    spotsTotal: 100,
    spotsFilled: 45,
    description: 'Connect with YC alumni and top-tier angel investors.'
  },
  {
    id: 4,
    title: 'System Design Interview Prep',
    category: 'Workshop',
    date: 'Dec 01, 2026 • 10:00 AM',
    location: 'Virtual',
    spotsTotal: 50,
    spotsFilled: 12,
    description: 'Intensive whiteboard session focusing on scalable microservices.'
  }
];

// --- EVENT CARD COMPONENT ---
const EventCard = ({ event, index }: { event: typeof MOCK_EVENTS[0], index: number }) => {
  const { updateScore } = useEcosystemStore();
  const [rsvp, setRsvp] = useState(false);

  const isSoldOut = event.spotsFilled >= event.spotsTotal;
  const capacityPercent = (event.spotsFilled / event.spotsTotal) * 100;

  const handleRSVP = () => {
    if (!isSoldOut && !rsvp) {
      setRsvp(true);
      updateScore(10); // Event participation is worth 10 Trust Score points!
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="p-6 bg-black border border-mono hover:border-white transition-colors duration-300 group flex flex-col"
    >
      {/* Category Tag */}
      <div className="mb-6">
        <span className="text-[10px] font-bold uppercase tracking-[0.2em] px-3 py-1 border border-mono text-neutral-400 group-hover:text-white group-hover:border-white transition-colors">
          {event.category}
        </span>
      </div>

      {/* Main Info */}
      <div className="mb-8 flex-grow">
        <h3 className="text-2xl font-bold text-white tracking-tight mb-3 leading-snug">
          {event.title}
        </h3>
        <p className="text-sm text-neutral-500 font-light leading-relaxed">
          {event.description}
        </p>
      </div>

      {/* Meta Details */}
      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="flex flex-col gap-1">
          <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-neutral-600">
            <Calendar size={14} /> Date
          </span>
          <span className="text-sm text-white font-mono">{event.date}</span>
        </div>
        <div className="flex flex-col gap-1">
          <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-neutral-600">
            <MapPin size={14} /> Venue
          </span>
          <span className="text-sm text-white font-mono">{event.location}</span>
        </div>
      </div>

      {/* Capacity & Action */}
      <div className="pt-6 border-t border-mono flex items-end justify-between gap-4">
        <div className="flex-grow">
          <div className="flex justify-between items-center mb-2">
            <span className="flex items-center gap-1 text-xs font-bold text-neutral-500 uppercase tracking-widest">
              <Users size={14} /> Capacity
            </span>
            <span className="text-xs font-mono text-white">
              {event.spotsFilled} / {event.spotsTotal}
            </span>
          </div>
          <div className="w-full bg-neutral-900 h-1 relative overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${capacityPercent}%` }}
              transition={{ duration: 1, delay: 0.5 }}
              className={`absolute top-0 left-0 h-full ${isSoldOut ? 'bg-red-500' : 'bg-white'}`}
            />
          </div>
        </div>

        <button 
          onClick={handleRSVP}
          disabled={isSoldOut || rsvp}
          className={`flex items-center gap-2 px-6 py-3 text-xs font-bold uppercase tracking-widest transition-all whitespace-nowrap ${
            rsvp 
              ? 'bg-neutral-900 text-neutral-500 border border-neutral-800 cursor-not-allowed'
              : isSoldOut
                ? 'bg-red-500/10 text-red-500 border border-red-500/20 cursor-not-allowed'
                : 'bg-white text-black hover:bg-neutral-200'
          }`}
        >
          {rsvp ? <><Ticket size={16} /> Confirmed</> : isSoldOut ? 'Sold Out' : 'Reserve Seat'}
        </button>
      </div>
    </motion.div>
  );
};

// --- MAIN PAGE ---
export default function EventsPage() {
  return (
    <div className="max-w-7xl mx-auto py-6 space-y-8 animate-in fade-in duration-700">
      
      {/* Header Section */}
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-mono">
        <div>
          <h1 className="text-4xl lg:text-5xl font-light text-white tracking-tighter mb-2">
            Professional <span className="font-bold">Events</span>.
          </h1>
          <p className="text-neutral-500 text-sm tracking-wide uppercase">
            COMMUNITY & KNOWLEDGE SHARING
          </p>
        </div>
      </header>

      {/* Events Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-px bg-mono border border-mono">
        {MOCK_EVENTS.map((event, index) => (
          <EventCard key={event.id} event={event} index={index} />
        ))}
      </div>
    </div>
  );
}