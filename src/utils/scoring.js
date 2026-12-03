import { BADGES } from '../data/badges';

export const MARKING_SCHEME = {
  CORRECT: 4,
  WRONG: -1,
  UNATTEMPTED: 0,
};

export const calculateTestResults = ({ userAnswers, questions, timeSpentSeconds, difficulty }) => {
  let correctCount = 0;
  let wrongCount = 0;
  let skippedCount = 0;
  let score = 0;

  const totalQuestions = questions.length;
  const maxPossibleScore = totalQuestions * MARKING_SCHEME.CORRECT;

  const questionBreakdown = questions.map((q) => {
    const userSelected = userAnswers[q.id];
    let status = 'skipped';
    let marksAwarded = MARKING_SCHEME.UNATTEMPTED;

    if (userSelected !== undefined && userSelected !== null) {
      if (userSelected === q.correctIndex) {
        status = 'correct';
        marksAwarded = MARKING_SCHEME.CORRECT;
        correctCount += 1;
      } else {
        status = 'wrong';
        marksAwarded = MARKING_SCHEME.WRONG;
        wrongCount += 1;
      }
    } else {
      skippedCount += 1;
    }

    score += marksAwarded;

    return {
      questionId: q.id,
      question: q.question,
      codeSnippet: q.codeSnippet,
      options: q.options,
      correctIndex: q.correctIndex,
      selectedIndex: userSelected,
      explanation: q.explanation,
      status,
      marksAwarded,
    };
  });

  // Calculate percentage and accuracy
  const percentage = Math.max(0, Math.round((score / maxPossibleScore) * 100));
  const accuracy = totalQuestions - skippedCount > 0 
    ? Math.round((correctCount / (correctCount + wrongCount)) * 100) 
    : 0;

  // Grade calculation
  let grade = 'D';
  if (percentage >= 90) grade = 'S';
  else if (percentage >= 80) grade = 'A';
  else if (percentage >= 70) grade = 'B';
  else if (percentage >= 50) grade = 'C';

  // XP calculation
  const diffMultiplier = difficulty === 'hard' ? 1.5 : difficulty === 'medium' ? 1.25 : 1.0;
  const baseXp = correctCount * 10 + 50;
  const accuracyBonus = accuracy >= 80 ? 30 : 0;
  const xpEarned = Math.round((baseXp + accuracyBonus) * diffMultiplier);

  // Percentile Estimation formula
  const estimatedPercentile = Math.min(99.9, Math.max(10, Math.round((percentage * 0.85) + 14.5)));

  return {
    score,
    maxPossibleScore,
    totalQuestions,
    correctCount,
    wrongCount,
    skippedCount,
    percentage,
    accuracy,
    grade,
    xpEarned,
    estimatedPercentile,
    questionBreakdown,
  };
};

export const checkNewlyUnlockedBadges = (user, attemptData, userAttemptsHistory = []) => {
  const currentUnlocked = new Set(user.unlockedBadges || []);
  const newlyUnlocked = [];

  const totalAttempts = userAttemptsHistory.length + 1;
  const totalUserXp = (user.totalXp || 0) + attemptData.xpEarned;

  // Rule 1: First Blood (First test completion)
  if (totalAttempts >= 1 && !currentUnlocked.has('first_blood')) {
    newlyUnlocked.push('first_blood');
  }

  // Rule 2: Accuracy Master (90%+ accuracy)
  if (attemptData.accuracy >= 90 && !currentUnlocked.has('accuracy_master')) {
    newlyUnlocked.push('accuracy_master');
  }

  // Rule 3: Speed Demon (finished in under half allotted time with >75% accuracy)
  const isSpeedDemon = attemptData.timeSpentSeconds < 600 && attemptData.accuracy >= 75;
  if (isSpeedDemon && !currentUnlocked.has('speed_demon')) {
    newlyUnlocked.push('speed_demon');
  }

  // Rule 4: Streak Master (3+ streak)
  if (user.streak >= 3 && !currentUnlocked.has('streak_master')) {
    newlyUnlocked.push('streak_master');
  }

  // Rule 5: Hardcore Champ (Hard difficulty with 80%+ accuracy)
  if (attemptData.difficulty === 'hard' && attemptData.accuracy >= 80 && !currentUnlocked.has('hardcore_champ')) {
    newlyUnlocked.push('hardcore_champ');
  }

  // Rule 6: Grandmaster (1000+ XP)
  if (totalUserXp >= 1000 && !currentUnlocked.has('grandmaster')) {
    newlyUnlocked.push('grandmaster');
  }

  // Rule 7: Perfectionist (100% correct)
  if (attemptData.correctCount === attemptData.totalQuestions && !currentUnlocked.has('perfectionist')) {
    newlyUnlocked.push('perfectionist');
  }

  // Rule 8: Polyglot (5 different categories)
  const categoriesAttempted = new Set(userAttemptsHistory.map((a) => a.categoryId));
  categoriesAttempted.add(attemptData.categoryId);
  if (categoriesAttempted.size >= 5 && !currentUnlocked.has('full_stack_expert')) {
    newlyUnlocked.push('full_stack_expert');
  }

  return newlyUnlocked;
};
