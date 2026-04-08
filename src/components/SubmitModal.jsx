import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function SubmitModal({ onConfirm, onCancel }) {
  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center p-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        
        <motion.div
          className="absolute inset-0"
          style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)' }}
          onClick={onCancel}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        />

       
        <motion.div
          className="glass-card relative z-10 max-w-sm w-full p-8 text-center"
          initial={{ scale: 0.85, opacity: 0, y: 30 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.85, opacity: 0, y: 30 }}
          transition={{ type: 'spring', damping: 22, stiffness: 280 }}
        >
          <div className="text-5xl mb-5">📬</div>
          <h3 className="text-white font-bold text-2xl mb-2">Submit Feedback?</h3>
          <p className="text-white/50 text-sm mb-8 leading-relaxed">
            You're about to submit your survey.<br />
            This action cannot be undone.
          </p>

          <div className="flex gap-3">
            <button
              onClick={onCancel}
              className="flex-1 py-3 rounded-xl font-semibold text-white/70 border border-white/15 bg-white/5 hover:bg-white/10 transition-all"
            >
              Go Back
            </button>
            <motion.button
              onClick={onConfirm}
              className="flex-1 py-3 rounded-xl font-bold text-white"
              style={{ background: 'linear-gradient(135deg, #6366f1, #ec4899)', boxShadow: '0 4px 20px rgba(99,102,241,0.4)' }}
              whileHover={{ scale: 1.03, boxShadow: '0 6px 28px rgba(99,102,241,0.6)' }}
              whileTap={{ scale: 0.97 }}
            >
              Submit ✓
            </motion.button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
