import React, { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { QUESTIONS } from '../data/questions';
import { saveAnswer, completeSession } from '../utils/session';
import QuestionCard from './QuestionCard';
import ProgressBar from './ProgressBar';
import SubmitModal from './SubmitModal';

export default function Survey({ session, onComplete }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState(session.answers || {});
  const [direction, setDirection] = useState(1);
  const [showModal, setShowModal] = useState(false);

  const question = QUESTIONS[currentIndex];
  const isFirst = currentIndex === 0;
  const isLast = currentIndex === QUESTIONS.length - 1;
  const currentAnswer = answers[question.id] ?? null;
  const isAnswered = currentAnswer !== null && currentAnswer !== '';

  const handleAnswer = useCallback(
    (value) => {
      const updated = { ...answers, [question.id]: value };
      setAnswers(updated);
      saveAnswer(session.sessionId, question.id, value);
    },
    [answers, question.id, session.sessionId]
  );

  const goNext = () => {
    if (isLast) {
      setShowModal(true);
      return;
    }
    setDirection(1);
    setCurrentIndex((i) => i + 1);
  };

  const goPrev = () => {
    if (isFirst) return;
    setDirection(-1);
    setCurrentIndex((i) => i - 1);
  };

  const handleSkip = () => {
    if (isLast) {
      setShowModal(true);
      return;
    }
    setDirection(1);
    setCurrentIndex((i) => i + 1);
  };

  const handleConfirmSubmit = () => {
    completeSession();
    setShowModal(false);
    onComplete();
  };

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ background: 'linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)' }}
    >
     
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div style={{ position: 'absolute', top: '-5%', right: '-5%', width: '45%', aspectRatio: '1', background: 'radial-gradient(circle, rgba(99,102,241,0.25) 0%, transparent 70%)', filter: 'blur(50px)' }} />
        <div style={{ position: 'absolute', bottom: '0%', left: '-5%', width: '45%', aspectRatio: '1', background: 'radial-gradient(circle, rgba(236,72,153,0.2) 0%, transparent 70%)', filter: 'blur(50px)' }} />
      </div>

      
      <ProgressBar current={currentIndex + 1} total={QUESTIONS.length} />

      
      <div className="flex items-center justify-between px-6 pt-1 pb-4">
        <motion.span
          key={currentIndex}
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-white/60 text-sm font-semibold"
        >
          Question {currentIndex + 1} of {QUESTIONS.length}
        </motion.span>
        {question.optional && (
          <span className="text-white/35 text-xs border border-white/15 rounded-full px-3 py-0.5">
            Optional
          </span>
        )}
      </div>

      <div className="flex-1 flex flex-col justify-center px-4 sm:px-8 max-w-2xl w-full mx-auto pb-32">
        <QuestionCard
          question={question}
          value={currentAnswer}
          onChange={handleAnswer}
          direction={direction}
        />
      </div>

      {/* Sticky bottom navigation */}
      <div
        className="fixed bottom-0 left-0 right-0 z-30 pb-safe"
        style={{
          background: 'rgba(23,18,56,0.8)',
          backdropFilter: 'blur(20px)',
          borderTop: '1px solid rgba(255,255,255,0.08)',
        }}
      >
        <div className="max-w-2xl mx-auto px-6 py-4 flex items-center gap-3">
        
          <motion.button
            onClick={goPrev}
            disabled={isFirst}
            className="flex-none px-5 py-3 rounded-xl font-semibold text-white/60 border border-white/10 bg-white/5 disabled:opacity-25 disabled:cursor-not-allowed"
            whileHover={isFirst ? {} : { scale: 1.03, background: 'rgba(255,255,255,0.1)' }}
            whileTap={isFirst ? {} : { scale: 0.97 }}
          >
            ← Prev
          </motion.button>

       
          <motion.button
            onClick={handleSkip}
            className="flex-none px-5 py-3 rounded-xl font-semibold text-white/45 hover:text-white/70 transition-colors text-sm"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Skip
          </motion.button>

        
          <motion.button
            onClick={goNext}
            className="flex-1 py-3 rounded-xl font-bold text-white text-base"
            style={{
              background: isAnswered
                ? 'linear-gradient(135deg, #6366f1, #ec4899)'
                : 'rgba(255,255,255,0.1)',
              boxShadow: isAnswered ? '0 4px 20px rgba(99,102,241,0.4)' : 'none',
              border: isAnswered ? 'none' : '1px solid rgba(255,255,255,0.15)',
              transition: 'background 0.3s, box-shadow 0.3s',
            }}
            whileHover={isAnswered ? { scale: 1.02, boxShadow: '0 6px 28px rgba(99,102,241,0.55)' } : { scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
          >
            {isLast ? 'Submit Survey ✓' : 'Next →'}
          </motion.button>
        </div>
      </div>

      
      {showModal && (
        <SubmitModal
          onConfirm={handleConfirmSubmit}
          onCancel={() => setShowModal(false)}
        />
      )}
    </div>
  );
}
