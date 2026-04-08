import { v4 as uuidv4 } from 'uuid';

const STORAGE_KEY = 'survey_session';

export const createSession = () => {
  const session = {
    sessionId: uuidv4(),
    answers: {},
    isCompleted: false,
    startedAt: new Date().toISOString(),
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
  return session;
};

export const loadSession = () => {
  try {
    const rawData = localStorage.getItem(STORAGE_KEY);
    return rawData ? JSON.parse(rawData) : null;
  } catch (error) {
    console.error('Error parsing session data:', error);
    return null;
  }
};

export const saveAnswer = (sessionId, questionId, value) => {
  const session = loadSession() || { sessionId, answers: {}, isCompleted: false };
  session.answers[questionId] = value;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
};

export const completeSession = () => {
  const session = loadSession();
  if (session) {
    session.isCompleted = true;
    session.completedAt = new Date().toISOString();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
  }
};

export const clearSession = () => {
  localStorage.removeItem(STORAGE_KEY);
};
