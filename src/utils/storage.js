import { INITIAL_LEADERBOARD } from '../data/leaderboardData';

const KEYS = {
  CURRENT_USER: 'quizarena_current_user',
  USERS: 'quizarena_users',
  ATTEMPTS: 'quizarena_attempts',
  THEME: 'quizarena_theme',
};

// Seed default demo candidate if no users exist
const DEFAULT_DEMO_USER = {
  id: 'demo_user_1',
  name: 'Alex Rivera',
  username: '@alex_dev',
  email: 'demo@quizarena.com',
  password: 'demo',
  avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
  bio: 'Full-stack developer preparing for competitive technical assessments and system design.',
  targetStack: ['React', 'JavaScript', 'DSA', 'DBMS'],
  totalXp: 850,
  streak: 5,
  lastActiveDate: new Date().toISOString().split('T')[0],
  unlockedBadges: ['first_blood', 'accuracy_master', 'streak_master'],
  createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
};

// Default initial test attempt history for demo candidate so charts look rich
const SEED_ATTEMPTS = [
  {
    id: 'att_seed_1',
    userId: 'demo_user_1',
    categoryId: 'javascript',
    categoryName: 'JavaScript',
    difficulty: 'medium',
    score: 68,
    totalMarks: 68,
    maxPossibleScore: 80,
    correctCount: 17,
    wrongCount: 3,
    skippedCount: 0,
    totalQuestions: 20,
    timeSpentSeconds: 710,
    timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    accuracy: 85,
  },
  {
    id: 'att_seed_2',
    userId: 'demo_user_1',
    categoryId: 'react',
    categoryName: 'React.js',
    difficulty: 'easy',
    score: 76,
    totalMarks: 76,
    maxPossibleScore: 80,
    correctCount: 19,
    wrongCount: 1,
    skippedCount: 0,
    totalQuestions: 20,
    timeSpentSeconds: 520,
    timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    accuracy: 95,
  },
  {
    id: 'att_seed_3',
    userId: 'demo_user_1',
    categoryId: 'dsa',
    categoryName: 'Data Structures & Algorithms',
    difficulty: 'hard',
    score: 52,
    totalMarks: 52,
    maxPossibleScore: 80,
    correctCount: 14,
    wrongCount: 4,
    skippedCount: 2,
    totalQuestions: 20,
    timeSpentSeconds: 1100,
    timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    accuracy: 77.7,
  },
];

export const initStorage = () => {
  const users = localStorage.getItem(KEYS.USERS);
  if (!users) {
    localStorage.setItem(KEYS.USERS, JSON.stringify([DEFAULT_DEMO_USER]));
  }
  const attempts = localStorage.getItem(KEYS.ATTEMPTS);
  if (!attempts) {
    localStorage.setItem(KEYS.ATTEMPTS, JSON.stringify(SEED_ATTEMPTS));
  }
};

export const getCurrentUser = () => {
  const data = localStorage.getItem(KEYS.CURRENT_USER);
  return data ? JSON.parse(data) : null;
};

export const setCurrentUserSession = (user) => {
  if (user) {
    localStorage.setItem(KEYS.CURRENT_USER, JSON.stringify(user));
  } else {
    localStorage.removeItem(KEYS.CURRENT_USER);
  }
};

export const getUsers = () => {
  const data = localStorage.getItem(KEYS.USERS);
  return data ? JSON.parse(data) : [DEFAULT_DEMO_USER];
};

export const saveUsers = (users) => {
  localStorage.setItem(KEYS.USERS, JSON.stringify(users));
};

export const registerUser = ({ name, email, password, avatar, targetStack }) => {
  const users = getUsers();
  const existing = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
  if (existing) {
    throw new Error('An account with this email address already exists.');
  }

  const username = `@${name.toLowerCase().replace(/\s+/g, '_')}_${Math.floor(100 + Math.random() * 900)}`;
  const newUser = {
    id: `user_${Date.now()}`,
    name,
    username,
    email,
    password, // stored locally
    avatar: avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
    bio: 'Competitive QuizArena Aspirant',
    targetStack: targetStack || ['JavaScript', 'React'],
    totalXp: 0,
    streak: 1,
    lastActiveDate: new Date().toISOString().split('T')[0],
    unlockedBadges: [],
    createdAt: new Date().toISOString(),
  };

  users.push(newUser);
  saveUsers(users);
  setCurrentUserSession(newUser);
  return newUser;
};

export const loginUser = (email, password) => {
  const users = getUsers();
  const user = users.find(
    (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
  );
  if (!user) {
    throw new Error('Invalid email or password credentials.');
  }

  // Update streak logic
  const today = new Date().toISOString().split('T')[0];
  const lastActive = user.lastActiveDate;
  
  if (lastActive) {
    const yesterday = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString().split('T')[0];
    if (lastActive === yesterday) {
      user.streak = (user.streak || 0) + 1;
    } else if (lastActive !== today) {
      user.streak = 1;
    }
  } else {
    user.streak = 1;
  }
  user.lastActiveDate = today;

  // Save updated user
  const updatedUsers = users.map((u) => (u.id === user.id ? user : u));
  saveUsers(updatedUsers);
  setCurrentUserSession(user);
  return user;
};

export const logoutUser = () => {
  setCurrentUserSession(null);
};

export const updateUserProfile = (userId, updates) => {
  const users = getUsers();
  const updatedUsers = users.map((u) => {
    if (u.id === userId) {
      return { ...u, ...updates };
    }
    return u;
  });
  saveUsers(updatedUsers);

  const currentUser = getCurrentUser();
  if (currentUser && currentUser.id === userId) {
    const updated = { ...currentUser, ...updates };
    setCurrentUserSession(updated);
    return updated;
  }
  return null;
};

export const saveAttempt = (attemptData) => {
  const attempts = getAttempts();
  attempts.unshift(attemptData); // newer attempts first
  localStorage.setItem(KEYS.ATTEMPTS, JSON.stringify(attempts));
  return attemptData;
};

export const getAttempts = () => {
  const data = localStorage.getItem(KEYS.ATTEMPTS);
  return data ? JSON.parse(data) : SEED_ATTEMPTS;
};

export const getUserAttempts = (userId) => {
  const attempts = getAttempts();
  return attempts.filter((a) => a.userId === userId);
};

export const getAttemptById = (attemptId) => {
  const attempts = getAttempts();
  return attempts.find((a) => a.id === attemptId);
};

export const getThemePreference = () => {
  return localStorage.getItem(KEYS.THEME) || 'dark';
};

export const setThemePreference = (theme) => {
  localStorage.setItem(KEYS.THEME, theme);
};
