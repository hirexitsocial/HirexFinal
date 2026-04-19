'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldAlert, ScanFace, CheckCircle, Lock, IdCard, FileSearch, ArrowRight, Scan, XCircle } from 'lucide-react';
import { useEcosystemStore } from '@/store/useEcosystemStore';

type VerificationState = 
  | 'idle' 
  | 'id_upload' 
  | 'id_processing' 
  | 'rejected' 
  | 'camera_init' 
  | 'liveness_check' 
  | 'cross_matching' 
  | 'verified';

export const VerificationGate = () => {
  const { isVerified, verifyIdentity, login } = useEcosystemStore();
  const [step, setStep] = useState<VerificationState>('idle');
  const [name, setName] = useState('');
  const [idImage, setIdImage] = useState<string | null>(null);
  const [matchScore, setMatchScore] = useState(0);
  const [rejectReason, setRejectReason] = useState('');
  
  // Fraud Detection Flags
  const [isPortrait, setIsPortrait] = useState(false);

  const videoRef = useRef<HTMLVideoElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);

  useEffect(() => {
    return () => {
      if (stream) stream.getTracks().forEach(track => track.stop());
    };
  }, [stream]);

  if (isVerified) return null;

  const handleNameSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.length > 1) {
      setStep('id_upload');
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setIdImage(imageUrl);

      // FRONTEND FRAUD DETECTION: Check Aspect Ratio
      const img = new Image();
      img.onload = () => {
        // If height is greater than width, it's likely a phone screenshot, not a physical ID card
        if (img.height > img.width) {
          setIsPortrait(true);
        } else {
          setIsPortrait(false);
        }
      };
      img.src = imageUrl;
    }
  };

  const processDocument = () => {
    setStep('id_processing');
    
    setTimeout(() => {
      // 1. Check for Screenshot / Aspect Ratio Fraud
      if (isPortrait) {
        setRejectReason("DOCUMENT_REJECTED: Digital screenshot detected. Please upload a physical ID card.");
        setStep('rejected');
        return;
      }

      // 2. Mock OCR Name Validation (For demo purposes, require a specific presentation name)
      // Change 'Shaurya' to whatever name you plan to type during the demo!
      const validDemoNames = ['shaurya', 'demo user', 'admin', 'shende shreya chandrakant'];
      if (!validDemoNames.includes(name.toLowerCase().trim())) {
        setRejectReason(`OCR_MISMATCH: Name on document does not match "${name}".`);
        setStep('rejected');
        return;
      }

      // If it passes frontend heuristics, move to camera
      startCamera();
    }, 3500);
  };

  const startCamera = async () => {
    setStep('camera_init');
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({ video: { width: 720, height: 720 } });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
      
      setTimeout(() => setStep('liveness_check'), 2000);
      
      setTimeout(() => {
        setStep('cross_matching');
        let currentScore = 0;
        const interval = setInterval(() => {
          currentScore += 3;
          if (currentScore >= 98) {
            clearInterval(interval);
            setMatchScore(98.4);
            setTimeout(() => completeVerification(mediaStream), 1500);
          } else {
            setMatchScore(currentScore);
          }
        }, 30);
      }, 6000);

    } catch (err) {
      setRejectReason("HARDWARE_ERROR: Live camera feed required for biometric match.");
      setStep('rejected');
    }
  };

  const completeVerification = (mediaStream: MediaStream) => {
    setStep('verified');
    mediaStream.getTracks().forEach(track => track.stop());
    setTimeout(() => {
      login(name); // Only officially log them in if they pass everything
      verifyIdentity();
    }, 2000);
  };

  const resetFlow = () => {
    setIdImage(null);
    setIsPortrait(false);
    setStep('id_upload');
  };

  return (
    <div className="fixed inset-0 z-[100] bg-black flex items-center justify-center p-4">
      <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at center, #333 1px, transparent 1px)', backgroundSize: '24px 24px' }} />

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className={`max-w-md w-full bg-black border p-8 relative overflow-hidden z-10 transition-colors duration-500 ${step === 'rejected' ? 'border-red-500' : 'border-mono'}`}
      >
        <AnimatePresence mode="wait">
          
          {/* STATE 1: IDLE */}
          {step === 'idle' && (
            <motion.div key="idle" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="flex flex-col gap-8">
              <div className="flex justify-center">
                <Lock size={48} className="text-white" strokeWidth={1} />
              </div>
              <div className="text-center space-y-2">
                <h2 className="text-2xl font-light tracking-tighter text-white">KYC PROTOCOL</h2>
                <p className="text-neutral-500 text-[10px] tracking-[0.2em] uppercase leading-relaxed">
                  Government ID and live biometric cross-matching required.
                </p>
              </div>
              <form onSubmit={handleNameSubmit} className="space-y-4">
                <input 
                  type="text" 
                  placeholder="Legal Name (As on ID)..."
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-transparent border-b border-mono text-white text-center py-3 text-lg focus:outline-none focus:border-white transition-colors"
                  autoFocus
                />
                <button type="submit" disabled={name.length < 2} className="w-full py-4 text-xs font-bold uppercase tracking-[0.2em] flex items-center justify-center gap-2 bg-white text-black hover:bg-neutral-200 disabled:opacity-50">
                  Initialize Handshake <ArrowRight size={16} />
                </button>
              </form>
            </motion.div>
          )}

          {/* STATE 2: ID UPLOAD */}
          {step === 'id_upload' && (
            <motion.div key="upload" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="flex flex-col gap-6 text-center">
              <h2 className="text-lg font-bold text-white tracking-widest uppercase mb-2">Upload Identity Document</h2>
              <input type="file" accept="image/*" className="hidden" ref={fileInputRef} onChange={handleImageUpload} />
              
              <div 
                onClick={() => fileInputRef.current?.click()}
                className="w-full h-48 border border-dashed border-neutral-600 hover:border-white transition-colors flex flex-col items-center justify-center cursor-pointer relative overflow-hidden bg-neutral-950"
              >
                {idImage ? (
                  <img src={idImage} alt="ID Preview" className="w-full h-full object-contain opacity-80" />
                ) : (
                  <>
                    <IdCard size={32} className="text-neutral-500 mb-2" />
                    <span className="text-xs text-neutral-500 uppercase tracking-widest px-4">Tap to capture Passport or License (Landscape)</span>
                  </>
                )}
              </div>

              <button 
                onClick={processDocument}
                disabled={!idImage}
                className="w-full py-4 text-xs font-bold uppercase tracking-[0.2em] flex items-center justify-center gap-2 bg-white text-black hover:bg-neutral-200 disabled:opacity-50"
              >
                <FileSearch size={16} /> Extract Document Data
              </button>
            </motion.div>
          )}

          {/* STATE 3: ID PROCESSING */}
          {step === 'id_processing' && (
            <motion.div key="processing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col items-center gap-6 py-8">
              <div className="relative w-48 h-32 border border-mono overflow-hidden">
                 <img src={idImage!} alt="Processing" className="w-full h-full object-cover grayscale opacity-50" />
                 <motion.div 
                    initial={{ top: 0 }} animate={{ top: '100%' }} transition={{ duration: 1.5, repeat: Infinity }}
                    className="absolute left-0 right-0 h-1 bg-white shadow-[0_0_20px_rgba(255,255,255,1)] z-10"
                  />
              </div>
              <div className="text-center space-y-2">
                <h3 className="text-sm font-bold text-white uppercase tracking-widest animate-pulse">Running OCR Engine...</h3>
                <p className="text-xs text-neutral-500 font-mono">Verifying Document Integrity.</p>
                <p className="text-xs text-neutral-500 font-mono">Cross-referencing Name Records.</p>
              </div>
            </motion.div>
          )}

          {/* STATE: REJECTED (FRAUD DETECTED) */}
          {step === 'rejected' && (
            <motion.div key="rejected" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center justify-center gap-6 py-6">
              <XCircle size={64} className="text-red-500" strokeWidth={1} />
              <div className="text-center space-y-4">
                <h2 className="text-2xl font-bold text-red-500 tracking-tighter uppercase">Fraud Prevented</h2>
                <div className="p-4 bg-red-500/10 border border-red-500/30 inline-block text-left">
                  <p className="text-xs text-red-400 font-mono uppercase tracking-widest leading-relaxed">
                    {rejectReason}
                  </p>
                </div>
              </div>
              <button 
                onClick={resetFlow}
                className="w-full mt-4 py-4 text-xs font-bold uppercase tracking-[0.2em] flex items-center justify-center gap-2 bg-neutral-900 text-white hover:bg-neutral-800 border border-mono"
              >
                Restart Protocol
              </button>
            </motion.div>
          )}

          {/* STATE 4: CAMERA & MATCHING */}
          {(step === 'camera_init' || step === 'liveness_check' || step === 'cross_matching') && (
            <motion.div key="camera" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, scale: 0.9 }} className="flex flex-col items-center gap-6">
              <div className="text-center">
                <h2 className="text-lg font-bold text-white tracking-widest uppercase mb-1">
                  {step === 'camera_init' && 'Initializing Optics'}
                  {step === 'liveness_check' && 'Active Liveness Check'}
                  {step === 'cross_matching' && 'Cryptographic Cross-Match'}
                </h2>
                <p className="text-xs text-neutral-500 font-mono h-4 text-amber-400">
                  {step === 'liveness_check' && 'Prove liveness: Blink twice.'}
                  {step === 'cross_matching' && `Calculating Facial Nodes: ${Math.floor(matchScore)}%`}
                </p>
              </div>

              <div className="flex items-center gap-4 w-full">
                <div className={`w-1/2 aspect-square border border-mono relative overflow-hidden transition-all duration-1000 ${step === 'cross_matching' ? 'opacity-100' : 'opacity-30'}`}>
                  <img src={idImage!} alt="ID" className="absolute inset-0 w-full h-full object-cover grayscale" />
                  <div className="absolute top-2 left-2 text-[8px] bg-black/80 px-1 text-white border border-mono">SOURCE: ID</div>
                </div>

                <div className="w-1/2 aspect-square border border-mono relative overflow-hidden">
                  <video ref={videoRef} autoPlay playsInline muted className="absolute inset-0 w-full h-full object-cover grayscale" />
                  <div className="absolute top-2 left-2 text-[8px] bg-black/80 px-1 text-white border border-mono">SOURCE: LIVE</div>
                  
                  {step === 'cross_matching' && (
                    <svg className="absolute inset-0 w-full h-full z-20 pointer-events-none" preserveAspectRatio="none">
                      <line x1="20%" y1="30%" x2="40%" y2="50%" stroke="#fbbf24" strokeWidth="1" />
                      <line x1="80%" y1="30%" x2="60%" y2="50%" stroke="#fbbf24" strokeWidth="1" />
                      <circle cx="40%" cy="50%" r="2" fill="#fbbf24" />
                      <circle cx="60%" cy="50%" r="2" fill="#fbbf24" />
                    </svg>
                  )}
                </div>
              </div>
            </motion.div>
          )}

          {/* STATE 5: VERIFIED */}
          {step === 'verified' && (
            <motion.div key="success" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center justify-center gap-6 py-8">
              <CheckCircle size={64} className="text-emerald-400" strokeWidth={1} />
              <div className="text-center">
                <h2 className="text-2xl font-light text-white tracking-tighter mb-2">MATCH CONFIRMED</h2>
                <p className="text-xs text-neutral-500 uppercase tracking-widest font-mono">
                  Live biometrics match ID proof.<br/>Identity locked to ecosystem.
                </p>
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </motion.div>
    </div>
  );
};