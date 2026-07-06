export type Subject =
  'math' | 'science' | 'history' | 'language' | 'geography' | 'other';

export interface Flashcard {
  id: string;
  deckId: string;
  front: string;
  back: string;
  mastered: boolean;
}

export interface FlashcardDeck {
  id: string;
  title: string;
  subject: Subject;
  description?: string;
  cardCount: number;
  masteredCount: number;
  color: string;
}

export interface QuizOption {
  id: string;
  text: string;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: QuizOption[];
  correctOptionId: string;
  explanation?: string;
}

export interface Quiz {
  id: string;
  title: string;
  subject: Subject;
  difficulty: 'easy' | 'medium' | 'hard';
  questions: QuizQuestion[];
  estimatedMinutes: number;
}

export interface QuizResult {
  quizId: string;
  score: number;
  total: number;
  completedAt: string;
}

export type ChatRole = 'user' | 'assistant';

export interface ChatMessage {
  id: string;
  role: ChatRole;
  content: string;
  createdAt: string;
  pending?: boolean;
}

export interface AiSolution {
  id: string;
  subject: Subject;
  problem: string;
  steps: SolutionStep[];
  finalAnswer: string;
  createdAt: string;
}

export interface SolutionStep {
  title: string;
  detail: string;
}

export interface ProgressStat {
  label: string;
  value: number;
  unit?: string;
  deltaPercent?: number;
}

export interface StudyActivity {
  date: string;
  minutes: number;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
}
