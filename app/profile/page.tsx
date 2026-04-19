'use client';

import { useRef, useState, useEffect } from 'react';
import { Camera, Shield, CheckCircle2, UserCircle } from 'lucide-react';
import { useEcosystemStore } from '@/store/useEcosystemStore';

export default function ProfilePage() {
  const { userName, trustScore, isVerified, verifyIdentity } = useEcosystemStore();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [stream, setStream] = useState<MediaStream | null>(null);

  // Stop camera when component unmounts to save resources
  useEffect(() => {
    return () => {
      if (stream) stream.getTracks().forEach(track => track.stop());
    };
  }, [stream]);

  
  const startVerification = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({ video: true });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
      setIsCameraActive(true);
    } catch (err) {
      // THIS IS THE NEW LINE:
      console.error("Camera Error:", err);
      alert("Camera access denied. Check your console (F12) for details.");
    }
  };
  const captureAndVerify = () => {
    // In a real app, you'd draw the video frame to a canvas and send it to an AI backend.
    // For the hackathon, we simulate the biometric scan processing.
    setTimeout(() => {
      if (stream) stream.getTracks().forEach(track => track.stop());
      setIsCameraActive(false);
      verifyIdentity();
    }, 1500);
  };

  return (
    <div className="max-w-4xl mx-auto py-6 space-y-12 animate-in fade-in duration-700">
      
      <header className="pb-8 border-b border-mono">
        <h1 className="text-4xl lg:text-5xl font-light text-white tracking-tighter mb-2">
          Identity <span className="font-bold">Matrix</span>.
        </h1>
        <p className="text-neutral-500 text-sm tracking-wide uppercase">
          TRUST & REPUTATION MANAGEMENT
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* User Data Panel */}
        <div className="space-y-6">
          <div className="p-8 border border-mono bg-black">
            <UserCircle size={48} className="text-neutral-700 mb-6" strokeWidth={1} />
            <h2 className="text-xs font-bold text-neutral-500 uppercase tracking-[0.2em] mb-1">Registered Name</h2>
            <p className="text-2xl text-white font-light tracking-tight mb-6">{userName || 'Unknown Entity'}</p>
            
            <h2 className="text-xs font-bold text-neutral-500 uppercase tracking-[0.2em] mb-1">Global Trust Score</h2>
            <p className="text-4xl text-white font-bold tracking-tighter">{trustScore}</p>
          </div>

          <div className={`p-4 border ${isVerified ? 'border-emerald-500/30 bg-emerald-500/5' : 'border-mono bg-black'} flex items-center gap-4 transition-colors duration-500`}>
             {isVerified ? <CheckCircle2 className="text-emerald-400" /> : <Shield className="text-neutral-500" />}
             <div>
               <p className={`text-sm font-bold uppercase tracking-widest ${isVerified ? 'text-emerald-400' : 'text-neutral-400'}`}>
                 {isVerified ? 'Biometrics Verified' : 'Unverified Status'}
               </p>
               <p className="text-xs text-neutral-500 mt-1">
                 {isVerified ? '+25 Trust Score awarded.' : 'Verify face to unlock Marketplace.'}
               </p>
             </div>
          </div>
        </div>

        {/* Biometric Camera Panel */}
        <div className="border border-mono p-6 bg-black relative">
          <div className="flex justify-between items-center mb-4">
             <h2 className="text-xs font-bold text-neutral-500 uppercase tracking-[0.2em] flex items-center gap-2">
               <Camera size={14} /> Biometric Scan
             </h2>
             {isCameraActive && (
               <span className="flex items-center gap-2 text-[10px] text-red-500 uppercase tracking-widest font-bold animate-pulse">
                 <div className="w-2 h-2 bg-red-500 rounded-full" /> Live
               </span>
             )}
          </div>

          <div className="aspect-square w-full border border-mono bg-neutral-950 relative overflow-hidden mb-6 flex items-center justify-center">
            {isVerified ? (
              <div className="text-center text-emerald-500">
                <CheckCircle2 size={48} className="mx-auto mb-2" />
                <p className="text-xs uppercase tracking-widest font-bold">Identity Confirmed</p>
              </div>
            ) : isCameraActive ? (
              <>
                <video 
                  ref={videoRef} 
                  autoPlay 
                  playsInline 
                  muted 
                  className="w-full h-full object-cover grayscale opacity-80"
                />
                {/* Simulated scan line over the video */}
                <div className="absolute top-0 left-0 w-full h-1 bg-white/50 shadow-[0_0_20px_rgba(255,255,255,0.8)] animate-[scan_2s_ease-in-out_infinite]" />
              </>
            ) : (
              <p className="text-neutral-700 text-xs font-mono uppercase tracking-widest text-center px-8">
                [ Camera hardware inactive. Click below to initialize handshake. ]
              </p>
            )}
          </div>

          {!isVerified && (
            <button 
              onClick={isCameraActive ? captureAndVerify : startVerification}
              className={`w-full py-4 text-xs font-bold uppercase tracking-[0.2em] transition-all ${
                isCameraActive ? 'bg-white text-black hover:bg-neutral-200' : 'bg-neutral-900 text-white hover:bg-neutral-800'
              }`}
            >
              {isCameraActive ? 'Capture & Verify' : 'Initialize Camera'}
            </button>
          )}
        </div>

      </div>
    </div>
  );
}