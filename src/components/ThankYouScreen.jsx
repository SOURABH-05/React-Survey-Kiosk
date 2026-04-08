import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

function Confetti() {
  const [pieces] = useState(() => Array.from({ length: 56 }, (_, i) => ({
    id: i,
    color: ['#6366f1', '#ec4899', '#f59e0b', '#10b981', '#60a5fa', '#a78bfa'][i % 6],
    left: `${Math.random() * 100}%`,
    width: `${6 + Math.random() * 8}px`,
    height: `${10 + Math.random() * 8}px`,
    delay: Math.random() * 1.2,
    duration: 2.5 + Math.random() * 1.5,
    rotate: Math.random() * 360,
    drift: (Math.random() - 0.5) * 120,
  })));

  return (
    <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', overflow: 'hidden', zIndex: 0 }}>
      {pieces.map((p) => (
        <motion.div
          key={p.id}
          style={{
            position: 'absolute',
            top: '-20px',
            left: p.left,
            width: p.width,
            height: p.height,
            background: p.color,
            borderRadius: 3,
            opacity: 0.85,
          }}
          animate={{
            y: ['0px', `${window.innerHeight + 60}px`],
            x: [0, p.drift],
            rotate: [p.rotate, p.rotate + 360],
            opacity: [0.85, 0.5, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            ease: 'linear',
          }}
        />
      ))}
    </div>
  );
}

export default function ThankYouScreen({ onRestart }) {
  const [countdown, setCountdown] = useState(5);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((c) => {
        if (c <= 1) {
          clearInterval(timer);
          onRestart();
          return 0;
        }
        return c - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [onRestart]);

  const circumference = 2 * Math.PI * 24; // r=24

  return (
    <div
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)' }}
    >
     
      <div
        style={{
          position: 'absolute', top: '-10%', right: '-10%', width: '55%', aspectRatio: '1',
          background: 'radial-gradient(circle, rgba(99,102,241,0.3) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />
      <div
        style={{
          position: 'absolute', bottom: '-15%', left: '-10%', width: '55%', aspectRatio: '1',
          background: 'radial-gradient(circle, rgba(236,72,153,0.25) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />

      <Confetti />

      <motion.div
        className="glass-card relative z-10 max-w-md w-full mx-6 p-10 text-center"
        initial={{ opacity: 0, scale: 0.85, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
      
        <motion.div
          className="flex items-center justify-center mx-auto mb-6"
          style={{
            width: 90, height: 90, borderRadius: 28,
            background: 'linear-gradient(135deg, #6366f1, #ec4899)',
            boxShadow: '0 10px 40px rgba(99,102,241,0.5)',
          }}
          initial={{ scale: 0, rotate: -30 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: 0.25, type: 'spring', stiffness: 220, damping: 16 }}
        >
          <motion.svg width="44" height="44" viewBox="0 0 44 44" fill="none">
            <motion.path
              d="M10 22 L19 31 L34 14"
              stroke="white"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ delay: 0.55, duration: 0.5, ease: 'easeOut' }}
            />
          </motion.svg>
        </motion.div>

        <motion.h1
          className="text-white font-bold mb-3"
          style={{ fontSize: 'clamp(1.6rem, 5vw, 2.2rem)' }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          Thank You! 🎉
        </motion.h1>

        <motion.p
          className="text-white/55 text-base leading-relaxed mb-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          Your feedback has been submitted successfully.<br />
          We truly appreciate you taking the time!
        </motion.p>

       
        <motion.div
          className="flex flex-col items-center gap-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.65 }}
        >
          <div className="relative" style={{ width: 60, height: 60 }}>
            <svg width="60" height="60" viewBox="0 0 60 60" style={{ transform: 'rotate(-90deg)' }}>
              <circle cx="30" cy="30" r="24" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="3" />
              <motion.circle
                cx="30" cy="30" r="24"
                fill="none" stroke="url(#cg)" strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray={circumference}
                initial={{ strokeDashoffset: 0 }}
                animate={{ strokeDashoffset: circumference }}
                transition={{ duration: 5, ease: 'linear' }}
              />
              <defs>
                <linearGradient id="cg" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#6366f1" />
                  <stop offset="100%" stopColor="#ec4899" />
                </linearGradient>
              </defs>
            </svg>
            <span
              className="absolute inset-0 flex items-center justify-center text-white font-bold text-lg"
            >
              {countdown}
            </span>
          </div>
          <span className="text-white/40 text-xs">Redirecting to welcome screen…</span>
        </motion.div>

        <motion.button
          onClick={onRestart}
          className="mt-8 w-full py-3.5 rounded-xl font-semibold text-white/70 border border-white/15 bg-white/5 hover:bg-white/10 transition-all text-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          Back to Welcome ↩
        </motion.button>
      </motion.div>
    </div>
  );
}
