// Fisher-Yates shuffle helper
export const shuffleArray = (array) => {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
};

export const prepareExamQuestions = (allCategoryQuestions, count = 20) => {
  // Step 1: Shuffle all available questions in pool
  const shuffledQuestions = shuffleArray(allCategoryQuestions);
  const selected = shuffledQuestions.slice(0, Math.min(count, shuffledQuestions.length));

  // Step 2: Shuffle options of each selected question and update correctIndex
  return selected.map((q) => {
    const originalCorrectOption = q.options[q.correctIndex];
    const shuffledOptions = shuffleArray(q.options);
    const newCorrectIndex = shuffledOptions.indexOf(originalCorrectOption);

    return {
      ...q,
      options: shuffledOptions,
      correctIndex: newCorrectIndex,
    };
  });
};
