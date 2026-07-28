'use client';

import { useState, useMemo } from 'react';
import { toast } from 'sonner';
import { AnimatePresence } from 'framer-motion';

import { EmptyState } from './_components/empty-state';
import { LoadingState } from './_components/loading-state';
import { ErrorState } from './_components/error-state';
import { SubscriptionsToolbar } from './_components/subscriptions-toolbar';
import { SubscriptionsGridView } from './_components/subscriptions-grid-view';
import { SubscriptionsListView } from './_components/subscriptions-list-view';
import { SelectionActions } from './_components/selection-actions';
import { UnsubscribeDialog } from './_components/unsubscribe-dialog';
import { PageHeader } from './_components/page-header';
import { FilteredEmptyState } from './_components/filtered-empty-state';
import { TagManagementDialog } from './_components/tag-management-dialog';
import { RenameDialog } from './_components/rename-dialog';

import { useSubscriptions } from './_hooks/use-subscriptions';
import { useSubscriptionActions } from './_hooks/use-subscription-actions';

export default function SubscriptionsPage() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedSubscriptions, setSelectedSubscriptions] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('name-asc');
  const [unsubscribeDialogOpen, setUnsubscribeDialogOpen] = useState(false);
  const [currentSubscription, setCurrentSubscription] = useState<UserSubscriptionWithNewsletter | null>(null);
  const [tagDialogOpen, setTagDialogOpen] = useState(false);
  const [editingTags, setEditingTags] = useState<string[]>([]);
  const [renameDialogOpen, setRenameDialogOpen] = useState(false);

  const { subscriptions, isLoading, error } = useSubscriptions();
  const actions = useSubscriptionActions();

  const filteredSubscriptions = useMemo(() => {
    let result = [...subscriptions];

    const statusMap = {
      active: 'ACTIVE',
      unsubscribed: 'UNSUBSCRIBED_BY_USER',
      ignored: 'IGNORED_BY_USER',
    };

    if (statusFilter !== 'all') {
      const targetStatus = statusMap[statusFilter as keyof typeof statusMap];
      if (targetStatus) {
        result = result.filter((sub) => sub.status === targetStatus);
      }
    }

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (sub) =>
          sub.newsletter.name.toLowerCase().includes(query) ||
          sub.newsletter.address.toLowerCase().includes(query) ||
          (sub.customNameForUser && sub.customNameForUser.toLowerCase().includes(query)) ||
          (sub.userTags && sub.userTags.some((tag) => tag.toLowerCase().includes(query)))
      );
    }

    const getSortValue = (sub: UserSubscriptionWithNewsletter) => sub.customNameForUser || sub.newsletter.name;

    return result.sort((a, b) => {
      switch (sortBy) {
        case 'name-asc':
          return getSortValue(a).localeCompare(getSortValue(b));
        case 'name-desc':
          return getSortValue(b).localeCompare(getSortValue(a));
        case 'date-added-newest':
          return b.createdAt.getTime() - a.createdAt.getTime();
        case 'date-added-oldest':
          return a.createdAt.getTime() - b.createdAt.getTime();
        default:
          return 0;
      }
    });
  }, [subscriptions, statusFilter, searchQuery, sortBy]);

  // Open the provider's unsubscribe link synchronously within the click to avoid popup blocking.
  const openUnsubscribeUrl = (url?: string | null) => {
    if (!url) return;
    try {
      const { protocol } = new URL(url);
      if (protocol === 'https:' || protocol === 'http:' || protocol === 'mailto:') {
        window.open(url, '_blank', 'noopener,noreferrer');
      }
    } catch {
      // Ignore malformed unsubscribe URLs.
    }
  };

  const handleConfirmUnsubscribe = (bulk: boolean) => {
    setUnsubscribeDialogOpen(false);
    if (bulk) {
      const ids = [...selectedSubscriptions];
      setSelectedSubscriptions([]);
      ids.forEach((id) => actions.unsubscribe(id).catch(() => null));
      toast.success('Unsubscribed', { description: `Unsubscribed from ${ids.length} newsletters` });
    } else {
      if (!currentSubscription) return;
      const { id, newsletter, unsubscribeUrl } = currentSubscription;
      openUnsubscribeUrl(unsubscribeUrl);
      actions.unsubscribe(id).catch(() => null);
      toast.success('Unsubscribed', { description: `You've been unsubscribed from ${newsletter.name}` });
      setCurrentSubscription(null);
    }
  };

  const toggleFavorite = (id: string) => {
    const sub = subscriptions.find((s) => s.id === id);
    if (!sub) return;
    const next = !sub.isFavorite;
    actions.toggleFavorite(id, next);
    toast.success(next ? 'Added to favorites' : 'Removed from favorites', {
      description: `${sub.newsletter.name} ${next ? 'added to' : 'removed from'} favorites`,
    });
  };

  const toggleSelection = (id: string) => {
    setSelectedSubscriptions((prev) => (prev.includes(id) ? prev.filter((subId) => subId !== id) : [...prev, id]));
  };

  const toggleAllSelections = () => {
    setSelectedSubscriptions(
      selectedSubscriptions.length === filteredSubscriptions.length ? [] : filteredSubscriptions.map((sub) => sub.id)
    );
  };

  const clearFilters = () => {
    setSearchQuery('');
    setStatusFilter('all');
  };

  const handleOpenTagDialog = (subscription: UserSubscriptionWithNewsletter) => {
    if (!subscription) return;
    setCurrentSubscription(subscription);
    setEditingTags(subscription.userTags || []);
    setTagDialogOpen(true);
  };

  const handleUpdateTags = (subscriptionId: string, newTags: string[]) => {
    actions.updateTags(subscriptionId, newTags);
    toast.success('Tags updated', {
      description: `Tags have been updated for ${subscriptions.find((s) => s.id === subscriptionId)?.newsletter.name}`,
    });
  };

  const handleOpenRenameDialog = (subscription: UserSubscriptionWithNewsletter) => {
    setCurrentSubscription(subscription);
    setRenameDialogOpen(true);
  };

  const handleRename = (id: string, name: string | null) => {
    actions.rename(id, name);
    toast.success('Renamed', { description: 'Your custom name has been saved.' });
  };

  const handleRemove = (subscription: UserSubscriptionWithNewsletter) => {
    actions.setStatus(subscription.id, 'IGNORED_BY_USER');
    toast.success('Removed', { description: `${subscription.newsletter.name} moved to Ignored.` });
  };

  const toolbarProps = {
    totalCount: subscriptions.length,
    filteredCount: filteredSubscriptions.length,
    viewMode,
    setViewMode,
    statusFilter,
    setStatusFilter,
    sortBy,
    setSortBy,
    searchQuery,
    setSearchQuery,
  };

  if (isLoading) return <LoadingState />;
  if (error) return <ErrorState error={error} />;
  if (subscriptions.length === 0) return <EmptyState />;

  const viewProps = {
    subscriptions: filteredSubscriptions,
    selectedSubscriptions,
    toggleSelection,
    toggleFavorite,
    handleUnsubscribe: (subscription: UserSubscriptionWithNewsletter) => {
      setCurrentSubscription(subscription);
      setUnsubscribeDialogOpen(true);
    },
    handleOpenTagDialog,
    handleRename: handleOpenRenameDialog,
    handleRemove,
  };

  if (filteredSubscriptions.length === 0) {
    return (
      <div className='container mx-auto max-w-7xl px-4 py-6'>
        <PageHeader />
        <SubscriptionsToolbar {...toolbarProps} />
        <FilteredEmptyState onClearFilters={clearFilters} />
      </div>
    );
  }

  return (
    <div className='max-h-[calc(100vh-60px)] px-4 py-6 pb-20'>
      <PageHeader />
      <SubscriptionsToolbar {...toolbarProps} />

      <AnimatePresence mode='wait'>
        {viewMode === 'grid' ? (
          <SubscriptionsGridView {...viewProps} />
        ) : (
          <SubscriptionsListView {...viewProps} toggleAllSelections={toggleAllSelections} />
        )}
      </AnimatePresence>

      <SelectionActions
        selectedCount={selectedSubscriptions.length}
        onUnsubscribe={() => setUnsubscribeDialogOpen(true)}
        onClearSelection={() => setSelectedSubscriptions([])}
      />

      <UnsubscribeDialog
        open={unsubscribeDialogOpen}
        onOpenChange={setUnsubscribeDialogOpen}
        subscription={currentSubscription}
        onConfirm={() => {
          if (currentSubscription) handleConfirmUnsubscribe(false);
          if (selectedSubscriptions.length > 0) handleConfirmUnsubscribe(true);
        }}
        selectedCount={selectedSubscriptions.length}
      />

      <TagManagementDialog
        open={tagDialogOpen}
        onOpenChange={setTagDialogOpen}
        subscription={currentSubscription}
        onUpdateTags={handleUpdateTags}
        userTags={editingTags}
        setUserTags={setEditingTags}
      />

      <RenameDialog
        open={renameDialogOpen}
        onOpenChange={setRenameDialogOpen}
        subscription={currentSubscription}
        onRename={handleRename}
      />
    </div>
  );
}
