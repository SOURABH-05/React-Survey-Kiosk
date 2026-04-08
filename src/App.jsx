import React, { useState, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import WelcomeScreen from './components/WelcomeScreen';
import Survey from './components/Survey';
import ThankYouScreen from './components/ThankYouScreen';
import { createSession, clearSession } from './utils/session';

const SCREENS = { WELCOME: 'WELCOME', SURVEY: 'SURVEY', THANKYOU: 'THANKYOU' };

const screenVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.4 } },
  exit: { opacity: 0, transition: { duration: 0.3 } },
};

export default function App() {
  const [screen, setScreen] = useState(SCREENS.WELCOME);
  const [session, setSession] = useState(null);

  const handleStart = useCallback(() => {
    const s = createSession();
    setSession(s);
    setScreen(SCREENS.SURVEY);
  }, []);

  const handleComplete = useCallback(() => {
    setScreen(SCREENS.THANKYOU);
  }, []);

  const handleRestart = useCallback(() => {
    clearSession();
    setSession(null);
    setScreen(SCREENS.WELCOME);
  }, []);

  return (
    <AnimatePresence mode="wait">
      {screen === SCREENS.WELCOME && (
        <motion.div key="welcome" {...screenVariants}>
          <WelcomeScreen onStart={handleStart} />
        </motion.div>
      )}
      {screen === SCREENS.SURVEY && session && (
        <motion.div key="survey" {...screenVariants}>
          <Survey session={session} onComplete={handleComplete} />
        </motion.div>
      )}
      {screen === SCREENS.THANKYOU && (
        <motion.div key="thankyou" {...screenVariants}>
          <ThankYouScreen onRestart={handleRestart} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
