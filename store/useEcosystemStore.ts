import { create } from 'zustand';

interface EcosystemState {
  trustScore: number;
  userName: string;
  userRank: string;
  isAuthenticated: boolean;
  isVerified: boolean;
  login: (name: string) => void;
  verifyIdentity: () => void;
  updateScore: (points: number) => void;
}

export const useEcosystemStore = create<EcosystemState>((set) => ({
  trustScore: 42,
  userName: "", 
  userRank: "Guest",
  isAuthenticated: false, // Locks the app by default
  isVerified: false,
  
  login: (name) => set({ isAuthenticated: true, userName: name }),
  
  verifyIdentity: () => set((state) => {
    if (state.isVerified) return state; // Only give points once
    const newScore = Math.min(state.trustScore + 25, 100); // Massive trust boost for face verification
    return { isVerified: true, trustScore: newScore, userRank: newScore >= 60 ? "Trusted Pro" : "Contributor" };
  }),

  updateScore: (points) => set((state) => {
    const newScore = Math.min(state.trustScore + points, 100);
    let newRank = "New Member";
    if (newScore >= 80) newRank = "Elite Verified";
    else if (newScore >= 60) newRank = "Trusted Pro";
    else if (newScore >= 40) newRank = "Contributor";
    
    return { trustScore: newScore, userRank: newRank };
  }),
}));