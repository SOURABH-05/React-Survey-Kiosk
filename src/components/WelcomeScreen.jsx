import React from 'react';
import { motion } from 'framer-motion';

export default function WelcomeScreen({ onStart }) {
  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)',
      }}
    >
      {/* Glowing orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          style={{
            position: 'absolute', top: '-10%', left: '-10%', width: '55%', aspectRatio: '1',
            background: 'radial-gradient(circle, rgba(99,102,241,0.35) 0%, transparent 70%)',
            filter: 'blur(40px)',
          }}
        />
        <div
          style={{
            position: 'absolute', bottom: '-15%', right: '-10%', width: '60%', aspectRatio: '1',
            background: 'radial-gradient(circle, rgba(236,72,153,0.3) 0%, transparent 70%)',
            filter: 'blur(50px)',
          }}
        />
        <div
          style={{
            position: 'absolute', top: '40%', left: '50%', width: '40%', aspectRatio: '1',
            background: 'radial-gradient(circle, rgba(139,92,246,0.2) 0%, transparent 70%)',
            filter: 'blur(60px)',
            transform: 'translateX(-50%)',
          }}
        />
      </div>

      <motion.div
        className="glass-card relative z-10 max-w-lg w-full mx-6 p-10 text-center"
        initial={{ opacity: 0, y: 40, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        
        <motion.div
          className="flex items-center justify-center mx-auto mb-6"
          style={{ width: 80, height: 80 }}
          initial={{ scale: 0, rotate: -20 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: 0.3, duration: 0.6, type: 'spring', stiffness: 200 }}
        >
          <div
            className="w-full h-full rounded-2xl flex items-center justify-center text-4xl"
            style={{
              background: 'linear-gradient(135deg, #6366f1, #ec4899)',
              boxShadow: '0 8px 30px rgba(99,102,241,0.5)',
            }}
          >
            🛒
          </div>
        </motion.div>

        <motion.p
          className="text-white/60 text-sm font-semibold tracking-[0.25em] uppercase mb-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45, duration: 0.5 }}
        >
          Customer Feedback
        </motion.p>

        <motion.h1
          className="text-white font-bold mb-4"
          style={{ fontSize: 'clamp(1.6rem, 5vw, 2.4rem)', lineHeight: 1.2 }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.5 }}
        >
          Welcome! We'd love<br />
          <span style={{ background: 'linear-gradient(90deg, #818cf8, #ec4899)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            your feedback
          </span>
        </motion.h1>

        <motion.p
          className="text-white/50 text-base mb-10 leading-relaxed"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.65, duration: 0.5 }}
        >
          Take 60 seconds to share your experience.<br />
          Your opinion shapes how we serve you better.
        </motion.p>

        <motion.button
          onClick={onStart}
          className="w-full py-4 px-8 rounded-2xl font-bold text-white text-lg relative overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, #6366f1, #8b5cf6, #ec4899)',
            boxShadow: '0 4px 30px rgba(99,102,241,0.5)',
          }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75, duration: 0.5 }}
          whileHover={{ scale: 1.03, boxShadow: '0 8px 40px rgba(99,102,241,0.7)' }}
          whileTap={{ scale: 0.97 }}
        >
          <span className="relative z-10 flex items-center justify-center gap-2">
            Start Survey
            <motion.span
              animate={{ x: [0, 4, 0] }}
              transition={{ repeat: Infinity, duration: 1.4, ease: 'easeInOut' }}
            >
              →
            </motion.span>
          </span>
        </motion.button>

        <motion.p
          className="text-white/30 text-xs mt-5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
        >
          5 quick questions  ·  Anonymous
        </motion.p>
      </motion.div>
    </div>
  );
}
