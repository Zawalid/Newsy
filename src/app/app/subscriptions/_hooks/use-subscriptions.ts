import { useQuery } from '@tanstack/react-query';
import { fetchAPI } from '@/utils/fetchAPI';

// Timestamps arrive as JSON strings; revive them so date sorting/formatting works.
const normalizeSubscription = (sub: UserSubscriptionWithNewsletter): UserSubscriptionWithNewsletter => ({
  ...sub,
  createdAt: new Date(sub.createdAt),
  updatedAt: new Date(sub.updatedAt),
});

export const useSubscriptions = () => {
  const { data, isPending, error } = useQuery({
    queryKey: ['subscriptions'],
    queryFn: async () => {
      const res = await fetchAPI<UserSubscriptionWithNewsletter[]>('/api/subscriptions');
      if (!res.success) throw new Error(res.error.message);
      return (res.data ?? []).map(normalizeSubscription);
    },
  });

  return {
    subscriptions: data ?? [],
    isLoading: isPending,
    error: error ? { message: error.message, code: 500 } : null,
  };
};
