import React from 'react';
import { motion } from 'framer-motion';

export default function ProgressBar({ current, total }) {
  const pct = ((current) / total) * 100;

  return (
    <div className="w-full px-6 pt-5 pb-2 flex items-center gap-3">
      <span className="text-white/50 text-xs font-semibold tracking-widest uppercase whitespace-nowrap">
        {current} / {total}
      </span>
      <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{
            background: 'linear-gradient(90deg, #6366f1, #ec4899)',
          }}
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
        />
      </div>
      <span className="text-white/50 text-xs font-semibold whitespace-nowrap">
        {Math.round(pct)}%
      </span>
    </div>
  );
}
