import type {
  Achievement,
  AiSolution,
  FlashcardDeck,
  ProgressStat,
  Quiz,
  StudyActivity,
  Subject,
} from '@/types';

export const subjectMeta: Record<
  Subject,
  { label: string; icon: string; color: string }
> = {
  math: { label: 'Math', icon: 'calculator-outline', color: '#6366F1' },
  science: { label: 'Science', icon: 'flask-outline', color: '#22C55E' },
  history: { label: 'History', icon: 'time-outline', color: '#F59E0B' },
  language: { label: 'Language', icon: 'language-outline', color: '#EC4899' },
  geography: { label: 'Geography', icon: 'earth-outline', color: '#3B82F6' },
  other: { label: 'Other', icon: 'book-outline', color: '#8A8A94' },
};

export const mockDecks: FlashcardDeck[] = [
  {
    id: 'deck_algebra',
    title: 'Algebra Basics',
    subject: 'math',
    description: 'Equations, inequalities and functions',
    cardCount: 24,
    masteredCount: 16,
    color: '#6366F1',
  },
  {
    id: 'deck_biology',
    title: 'Cell Biology',
    subject: 'science',
    description: 'Organelles and cellular processes',
    cardCount: 30,
    masteredCount: 9,
    color: '#22C55E',
  },
  {
    id: 'deck_history',
    title: 'World War II',
    subject: 'history',
    description: 'Key events and dates',
    cardCount: 18,
    masteredCount: 18,
    color: '#F59E0B',
  },
  {
    id: 'deck_spanish',
    title: 'Spanish Verbs',
    subject: 'language',
    description: 'Common conjugations',
    cardCount: 40,
    masteredCount: 12,
    color: '#EC4899',
  },
];

export const mockCards = [
  {
    id: 'c1',
    deckId: 'deck_algebra',
    front: 'What is the quadratic formula?',
    back: 'x = (-b ± √(b² - 4ac)) / 2a',
    mastered: true,
  },
  {
    id: 'c2',
    deckId: 'deck_algebra',
    front: 'Slope-intercept form?',
    back: 'y = mx + b',
    mastered: true,
  },
  {
    id: 'c3',
    deckId: 'deck_algebra',
    front: 'What is a function?',
    back: 'A relation where each input has exactly one output.',
    mastered: false,
  },
  {
    id: 'c4',
    deckId: 'deck_algebra',
    front: 'Define a variable.',
    back: 'A symbol representing an unknown value.',
    mastered: false,
  },
];

export const mockQuizzes: Quiz[] = [
  {
    id: 'quiz_algebra',
    title: 'Algebra Warm-up',
    subject: 'math',
    difficulty: 'easy',
    estimatedMinutes: 5,
    questions: [
      {
        id: 'q1',
        prompt: 'Solve for x: 2x + 4 = 10',
        options: [
          { id: 'a', text: 'x = 2' },
          { id: 'b', text: 'x = 3' },
          { id: 'c', text: 'x = 4' },
          { id: 'd', text: 'x = 5' },
        ],
        correctOptionId: 'b',
        explanation: '2x = 6, so x = 3.',
      },
      {
        id: 'q2',
        prompt: 'What is the slope of y = 3x + 1?',
        options: [
          { id: 'a', text: '1' },
          { id: 'b', text: '3' },
          { id: 'c', text: '0' },
          { id: 'd', text: '-3' },
        ],
        correctOptionId: 'b',
        explanation: 'In y = mx + b, m is the slope.',
      },
      {
        id: 'q3',
        prompt: 'Simplify: (x²)³',
        options: [
          { id: 'a', text: 'x⁵' },
          { id: 'b', text: 'x⁶' },
          { id: 'c', text: 'x⁹' },
          { id: 'd', text: 'x²' },
        ],
        correctOptionId: 'b',
        explanation: 'Multiply the exponents: 2 × 3 = 6.',
      },
    ],
  },
  {
    id: 'quiz_biology',
    title: 'Cell Structures',
    subject: 'science',
    difficulty: 'medium',
    estimatedMinutes: 8,
    questions: [
      {
        id: 'q1',
        prompt: 'The powerhouse of the cell is the…',
        options: [
          { id: 'a', text: 'Nucleus' },
          { id: 'b', text: 'Ribosome' },
          { id: 'c', text: 'Mitochondria' },
          { id: 'd', text: 'Golgi body' },
        ],
        correctOptionId: 'c',
        explanation: 'Mitochondria produce ATP energy.',
      },
      {
        id: 'q2',
        prompt: 'Which organelle handles protein synthesis?',
        options: [
          { id: 'a', text: 'Ribosome' },
          { id: 'b', text: 'Lysosome' },
          { id: 'c', text: 'Vacuole' },
          { id: 'd', text: 'Membrane' },
        ],
        correctOptionId: 'a',
      },
    ],
  },
];

export const mockSolution: AiSolution = {
  id: 'sol_1',
  subject: 'math',
  problem: 'Solve for x: 3x - 7 = 14',
  finalAnswer: 'x = 7',
  createdAt: new Date().toISOString(),
  steps: [
    {
      title: 'Isolate the variable term',
      detail: 'Add 7 to both sides: 3x = 21.',
    },
    { title: 'Divide both sides', detail: 'Divide by 3: x = 21 / 3.' },
    { title: 'Simplify', detail: 'x = 7.' },
  ],
};

export const mockProgressStats: ProgressStat[] = [
  { label: 'Study time', value: 320, unit: 'min', deltaPercent: 12 },
  { label: 'Accuracy', value: 87, unit: '%', deltaPercent: 4 },
  { label: 'Cards mastered', value: 148, deltaPercent: 9 },
  { label: 'Quizzes done', value: 23, deltaPercent: -2 },
];

export const mockActivity: StudyActivity[] = [
  { date: 'Mon', minutes: 35 },
  { date: 'Tue', minutes: 50 },
  { date: 'Wed', minutes: 20 },
  { date: 'Thu', minutes: 65 },
  { date: 'Fri', minutes: 40 },
  { date: 'Sat', minutes: 80 },
  { date: 'Sun', minutes: 30 },
];

export const mockAchievements: Achievement[] = [
  {
    id: 'a1',
    title: '7-Day Streak',
    description: 'Studied 7 days in a row',
    icon: 'flame',
    unlocked: true,
  },
  {
    id: 'a2',
    title: 'Quiz Master',
    description: 'Scored 100% on a quiz',
    icon: 'trophy',
    unlocked: true,
  },
  {
    id: 'a3',
    title: 'Century',
    description: 'Master 100 flashcards',
    icon: 'ribbon',
    unlocked: true,
  },
  {
    id: 'a4',
    title: 'Night Owl',
    description: 'Study after midnight',
    icon: 'moon',
    unlocked: false,
  },
  {
    id: 'a5',
    title: 'Scholar',
    description: 'Complete 50 quizzes',
    icon: 'school',
    unlocked: false,
  },
  {
    id: 'a6',
    title: 'Polyglot',
    description: 'Study 3 languages',
    icon: 'globe',
    unlocked: false,
  },
];
