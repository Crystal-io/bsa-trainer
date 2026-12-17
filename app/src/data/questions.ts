// The single source of truth for the question bank lives in the repo's
// content/ folder and is shared with web/ (see ../../../content/questions.json
// and metro.config.js, which teaches Metro to resolve outside app/).
import data from '../../../content/questions.json';
import type { QuizData } from '../types';

export const quizData = data as QuizData;
