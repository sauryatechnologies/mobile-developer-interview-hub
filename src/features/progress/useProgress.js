import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "mobile-interview-hub-progress-v1";

function readProgress() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : {};
  } catch {
    return {};
  }
}

export default function useProgress(moduleId) {
  const [progress, setProgress] = useState(readProgress);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (error) {
      console.error("Unable to save progress:", error);
    }
  }, [progress]);

  const moduleProgress = progress[moduleId] || {};

  const toggleQuestion = useCallback(
    (questionId) => {
      setProgress((previous) => {
        const currentModule = previous[moduleId] || {};

        return {
          ...previous,
          [moduleId]: {
            ...currentModule,
            [questionId]: !currentModule[questionId],
          },
        };
      });
    },
    [moduleId],
  );

  const isCompleted = useCallback(
    (questionId) => Boolean(moduleProgress[questionId]),
    [moduleProgress],
  );

  const getStats = useCallback(
    (questions) => {
      const total = questions.length;

      const completed = questions.filter(
        (question) => moduleProgress[question.id],
      ).length;

      return {
        total,
        completed,
        remaining: total - completed,
        percentage: total ? Math.round((completed / total) * 100) : 0,
        isCompleted: total > 0 && completed === total,
      };
    },
    [moduleProgress],
  );

  return {
    toggleQuestion,
    isCompleted,
    getStats,
  };
}
