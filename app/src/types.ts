export interface Question {
  q: string;
  options: string[];
  correct: number;
  why?: string;
  // Bookkeeping for the weekly question-bank agent; the UI doesn't read these.
  source?: string;
  added?: string;
  checked?: string;
  reviewBy?: string;
}

export interface Topic {
  id: string;
  name: string;
  questions: Question[];
}

export interface QuizData {
  topics: Topic[];
}

export interface Best {
  score: number;
  total: number;
}
