import { useCallback, useState } from 'react';

import type { ChatMessage } from '@/types';
import { createId } from '@/utils';

import { sendChatMessage } from '../api';

/** Manages the in-memory chat transcript and assistant round-trips. */
export function useChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isSending, setIsSending] = useState(false);

  const send = useCallback(
    async (content: string) => {
      const trimmed = content.trim();
      if (!trimmed || isSending) return;

      const userMessage: ChatMessage = {
        id: createId('msg'),
        role: 'user',
        content: trimmed,
        createdAt: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, userMessage]);
      setIsSending(true);

      try {
        const reply = await sendChatMessage(trimmed);
        setMessages((prev) => [
          ...prev,
          {
            id: createId('msg'),
            role: 'assistant',
            content: reply,
            createdAt: new Date().toISOString(),
          },
        ]);
      } finally {
        setIsSending(false);
      }
    },
    [isSending],
  );

  return { messages, isSending, send };
}
