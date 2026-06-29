import { useMutation } from '@tanstack/react-query';
import api from '../lib/api';

export const useAI = () => {
  const chatMutation = useMutation({
    mutationFn: async ({ contentId, message, aiContext }: { contentId: string, message: string, aiContext?: string }) => {
      const { data } = await api.post('/ai/chat', { contentId, message, aiContext });
      return data;
    }
  });

  const twinMutation = useMutation({
    mutationFn: async ({ twinName, message }: { twinName: string, message: string }) => {
      const { data } = await api.post('/ai/twin', { twinName, message });
      return data;
    }
  });

  return {
    chat: chatMutation.mutateAsync,
    isChatting: chatMutation.isPending,
    chatTwin: twinMutation.mutateAsync,
    isTwinChatting: twinMutation.isPending,
  };
};
