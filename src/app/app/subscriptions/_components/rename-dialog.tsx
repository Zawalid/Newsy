'use client';

import { useEffect, useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface RenameDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  subscription: UserSubscriptionWithNewsletter | null;
  onRename: (id: string, name: string | null) => void;
}

export function RenameDialog({ open, onOpenChange, subscription, onRename }: RenameDialogProps) {
  const [name, setName] = useState('');

  // Seed the input with the current name whenever the dialog opens.
  useEffect(() => {
    if (open && subscription) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setName(subscription.customNameForUser || subscription.newsletter.name);
    }
  }, [open, subscription]);

  if (!subscription) return null;

  const handleSave = () => {
    const trimmed = name.trim();
    // Clearing the field (or matching the original) resets to the newsletter's own name.
    const next = !trimmed || trimmed === subscription.newsletter.name ? null : trimmed;
    onRename(subscription.id, next);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Rename newsletter</DialogTitle>
          <DialogDescription>
            Set a custom name for {subscription.newsletter.name}. Leave blank to use the original name.
          </DialogDescription>
        </DialogHeader>
        <Input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={subscription.newsletter.name}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              handleSave();
            }
          }}
        />
        <DialogFooter className="mt-4">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSave}>Save</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
