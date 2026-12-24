export interface Question {
  q: string;
  options: string[];
  correct: number;
  why?: string;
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
