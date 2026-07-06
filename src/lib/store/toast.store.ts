import { create } from 'zustand';

import { createId } from '@/utils';

export type ToastVariant = 'success' | 'error' | 'info' | 'warning';

export interface Toast {
  id: string;
  message: string;
  variant: ToastVariant;
  duration: number;
}

interface ToastState {
  toasts: Toast[];
  show: (
    message: string,
    options?: { variant?: ToastVariant; duration?: number },
  ) => string;
  dismiss: (id: string) => void;
  clear: () => void;
}

/** Imperative, decoupled toast queue consumed by the <ToastViewport />. */
export const useToastStore = create<ToastState>((set) => ({
  toasts: [],

  show: (message, options) => {
    const toast: Toast = {
      id: createId('toast'),
      message,
      variant: options?.variant ?? 'info',
      duration: options?.duration ?? 3000,
    };
    set((state) => ({ toasts: [...state.toasts, toast] }));
    return toast.id;
  },

  dismiss: (id) =>
    set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) })),

  clear: () => set({ toasts: [] }),
}));

/** Convenience API for firing toasts outside React components. */
export const toast = {
  success: (message: string) =>
    useToastStore.getState().show(message, { variant: 'success' }),
  error: (message: string) =>
    useToastStore.getState().show(message, { variant: 'error' }),
  info: (message: string) =>
    useToastStore.getState().show(message, { variant: 'info' }),
  warning: (message: string) =>
    useToastStore.getState().show(message, { variant: 'warning' }),
};
