/** Backend endpoint paths. Keep relative; base URL comes from the client. */
export const ENDPOINTS = {
  auth: {
    login: '/auth/login',
    register: '/auth/register',
    refresh: '/auth/refresh',
    me: '/auth/me',
    forgotPassword: '/auth/forgot-password',
  },
  flashcards: {
    decks: '/flashcards/decks',
    cards: (deckId: string) => `/flashcards/decks/${deckId}/cards`,
  },
  quiz: {
    list: '/quizzes',
    detail: (id: string) => `/quizzes/${id}`,
    submit: (id: string) => `/quizzes/${id}/submit`,
  },
  ai: {
    solve: '/ai/solve',
    chat: '/ai/chat',
  },
  progress: {
    overview: '/progress/overview',
  },
} as const;
