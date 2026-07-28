import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { fetchAPI } from '@/utils/fetchAPI';

const SUBSCRIPTIONS_KEY = ['subscriptions'];

type SubscriptionPatch = {
  customNameForUser?: string | null;
  userTags?: string[];
  isFavorite?: boolean;
  status?: UserSubscription['status'];
};

/**
 * Mutations for the subscriptions list, each applying an optimistic cache update
 * and rolling back on failure. All operate on the ['subscriptions'] query.
 */
export function useSubscriptionActions() {
  const queryClient = useQueryClient();

  const snapshot = () => queryClient.getQueryData<UserSubscriptionWithNewsletter[]>(SUBSCRIPTIONS_KEY);

  const applyPatch = (id: string, patch: SubscriptionPatch) => {
    queryClient.setQueryData<UserSubscriptionWithNewsletter[]>(SUBSCRIPTIONS_KEY, (old) =>
      old?.map((sub) => (sub.id === id ? { ...sub, ...patch } : sub))
    );
  };

  const updateMutation = useMutation({
    mutationFn: async ({ id, patch }: { id: string; patch: SubscriptionPatch }) => {
      const res = await fetchAPI<UserSubscription>(`/api/subscriptions/${id}`, {
        method: 'PATCH',
        body: JSON.stringify(patch),
      });
      if (!res.success) throw new Error(res.error.message);
      return res.data;
    },
    onMutate: async ({ id, patch }) => {
      await queryClient.cancelQueries({ queryKey: SUBSCRIPTIONS_KEY });
      const previous = snapshot();
      applyPatch(id, patch);
      return { previous };
    },
    onError: (_error, _vars, context) => {
      if (context?.previous) queryClient.setQueryData(SUBSCRIPTIONS_KEY, context.previous);
      toast.error('Something went wrong. Please try again.');
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: SUBSCRIPTIONS_KEY }),
  });

  const unsubscribeMutation = useMutation({
    mutationFn: async (id: string) => {
      const res = await fetchAPI<{ unsubscribeUrl: string | null }>(`/api/subscriptions/${id}/unsubscribe`, {
        method: 'POST',
      });
      if (!res.success) throw new Error(res.error.message);
      return res.data ?? { unsubscribeUrl: null };
    },
    onMutate: async (id: string) => {
      await queryClient.cancelQueries({ queryKey: SUBSCRIPTIONS_KEY });
      const previous = snapshot();
      applyPatch(id, { status: 'UNSUBSCRIBED_BY_USER' });
      return { previous };
    },
    onError: (_error, _id, context) => {
      if (context?.previous) queryClient.setQueryData(SUBSCRIPTIONS_KEY, context.previous);
      toast.error('Failed to unsubscribe. Please try again.');
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: SUBSCRIPTIONS_KEY }),
  });

  return {
    toggleFavorite: (id: string, isFavorite: boolean) => updateMutation.mutate({ id, patch: { isFavorite } }),
    rename: (id: string, customNameForUser: string | null) =>
      updateMutation.mutate({ id, patch: { customNameForUser } }),
    updateTags: (id: string, userTags: string[]) => updateMutation.mutate({ id, patch: { userTags } }),
    setStatus: (id: string, status: UserSubscription['status']) => updateMutation.mutate({ id, patch: { status } }),
    unsubscribe: (id: string) => unsubscribeMutation.mutateAsync(id),
  };
}
