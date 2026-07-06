import { env } from '@/lib/env';
import { ENDPOINTS, request } from '@/services/api';
import { mockResponse } from '@/services/api/mock';

const mockReplies = [
  "Great question! Let's break it down step by step.",
  'Think of it this way: isolate the variable first, then simplify.',
  'Here is a hint — try substituting the known values before solving.',
  'Exactly. Would you like me to generate a practice quiz on this topic?',
];

/** Sends a chat message and returns the assistant reply. */
export async function sendChatMessage(content: string): Promise<string> {
  if (env.ENABLE_MOCK_API) {
    const reply = mockReplies[Math.floor(Math.random() * mockReplies.length)];
    return mockResponse(reply, 900);
  }
  const res = await request<{ reply: string }>({
    method: 'POST',
    url: ENDPOINTS.ai.chat,
    data: { content },
  });
  return res.reply;
}
