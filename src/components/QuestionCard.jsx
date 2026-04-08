import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

function StarIcon({ filled }) {
  return (
    <svg viewBox="0 0 24 24" className="w-full h-full" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth={1.8}>
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  );
}

function StarRating({ value, onChange }) {
  const [hover, setHover] = React.useState(null);
  const active = hover ?? value;
  return (
    <div className="flex items-center justify-center gap-2 mt-2">
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          aria-label={`Star ${n}`}
          onClick={() => onChange(n)}
          onMouseEnter={() => setHover(n)}
          onMouseLeave={() => setHover(null)}
          className={`rating-btn w-14 h-14 transition-colors duration-150 ${
            active !== null && n <= active ? 'text-yellow-400' : 'text-white/20'
          } ${active !== null && n <= active && value !== null ? 'selected' : ''}`}
        >
          <StarIcon filled={active !== null && n <= active} />
        </button>
      ))}
    </div>
  );
}

function RatingScale10({ value, onChange }) {
  const colors = [
    'from-red-600 to-red-500',
    'from-red-500 to-orange-500',
    'from-orange-500 to-orange-400',
    'from-orange-400 to-yellow-400',
    'from-yellow-400 to-yellow-300',
    'from-yellow-300 to-lime-400',
    'from-lime-400 to-green-400',
    'from-green-400 to-green-500',
    'from-green-500 to-emerald-500',
    'from-emerald-400 to-teal-400',
  ];
  return (
    <div className="flex items-center justify-center gap-2 flex-wrap mt-2">
      {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => {
        const selected = value === n;
        return (
          <button
            key={n}
            aria-label={`Score ${n}`}
            onClick={() => onChange(n)}
            className={`rating-btn-10 w-12 h-12 rounded-xl flex items-center justify-center font-bold text-sm border-2 transition-all ${
              selected
                ? `bg-gradient-to-br ${colors[n - 1]} border-transparent text-white selected`
                : 'bg-white/5 border-white/10 text-white/60 hover:border-white/30 hover:text-white'
            }`}
          >
            {n}
          </button>
        );
      })}
    </div>
  );
}

const variants = {
  enter: (dir) => ({ x: dir > 0 ? 80 : -80, opacity: 0, scale: 0.97 }),
  center: { x: 0, opacity: 1, scale: 1 },
  exit: (dir) => ({ x: dir > 0 ? -80 : 80, opacity: 0, scale: 0.97 }),
};

export default function QuestionCard({ question, value, onChange, direction }) {
  return (
    <AnimatePresence mode="wait" custom={direction}>
      <motion.div
        key={question.id}
        custom={direction}
        variants={variants}
        initial="enter"
        animate="center"
        exit="exit"
        transition={{ duration: 0.38, ease: [0.4, 0, 0.2, 1] }}
        className="glass-card w-full p-8 md:p-10"
      >
        {/* Emoji badge */}
        <div
          className="inline-flex items-center justify-center w-14 h-14 rounded-2xl mb-6 text-3xl"
          style={{ background: 'linear-gradient(135deg, rgba(99,102,241,0.3), rgba(236,72,153,0.2))', border: '1px solid rgba(255,255,255,0.15)' }}
        >
          {question.emoji}
        </div>

        <h2 className="text-white font-bold mb-2" style={{ fontSize: 'clamp(1.1rem, 3vw, 1.5rem)', lineHeight: 1.35 }}>
          {question.question}
        </h2>
        <p className="text-white/45 text-sm mb-8">{question.subtitle}</p>

        {question.type === 'rating' && question.scale === 5 && (
          <StarRating value={value} onChange={onChange} />
        )}
        {question.type === 'rating' && question.scale === 10 && (
          <RatingScale10 value={value} onChange={onChange} />
        )}
        {question.type === 'text' && (
          <textarea
            rows={4}
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            placeholder={question.placeholder}
            className="w-full bg-white/5 border border-white/15 rounded-xl p-4 text-white placeholder-white/25 resize-none text-base leading-relaxed"
            style={{ transition: 'border-color 0.2s, box-shadow 0.2s' }}
            onFocus={(e) => (e.target.style.borderColor = 'rgba(99,102,241,0.6)')}
            onBlur={(e) => (e.target.style.borderColor = 'rgba(255,255,255,0.15)')}
          />
        )}
      </motion.div>
    </AnimatePresence>
  );
}
