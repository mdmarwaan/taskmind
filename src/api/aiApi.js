// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// FILE: src/api/aiApi.js
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
import { generateAISuggestions, generateAIInsights } from '../utils/aiEngine';

export const getSuggestions = (tasks) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(generateAISuggestions(tasks));
    }, 1200);
  });
};

export const getInsights = (tasks) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(generateAIInsights(tasks));
    }, 800);
  });
};
