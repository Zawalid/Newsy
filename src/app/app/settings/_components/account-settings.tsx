'use client';

import { useState } from 'react';
import { LogOut, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { signOut, useSession } from '@/lib/auth/client';
import { fetchAPI } from '@/utils/fetchAPI';
import { getInitials } from '@/lib/utils';

export function AccountSettings() {
  const { data: session } = useSession();
  const [confirmText, setConfirmText] = useState('');
  const [deleting, setDeleting] = useState(false);

  const user = session?.user;

  const handleSignOut = () =>
    signOut({ fetchOptions: { onSuccess: () => {
          window.location.href = '/signin';
        } } });

  const handleDelete = async () => {
    setDeleting(true);
    const res = await fetchAPI('/api/user/delete', { method: 'DELETE' });
    if (res.success) {
      await signOut({ fetchOptions: { onSuccess: () => {
          window.location.href = '/signin';
        } } });
    } else {
      setDeleting(false);
      toast.error('Failed to delete your account. Please try again.');
    }
  };

  return (
    <section className="bg-card rounded-xl border">
      <div className="border-b p-5">
        <h2 className="font-semibold">Account</h2>
        <p className="text-muted-foreground text-sm">Your connected Google account.</p>
      </div>
      <div className="space-y-6 p-5">
        <div className="flex items-center gap-3">
          <Avatar className="size-10">
            <AvatarImage src={user?.image || undefined} alt={user?.name || ''} />
            <AvatarFallback>{getInitials(user?.name || '?')}</AvatarFallback>
          </Avatar>
          <div className="min-w-0">
            <p className="truncate font-medium">{user?.name}</p>
            <p className="text-muted-foreground truncate text-sm">{user?.email}</p>
          </div>
          <Button variant="outline" className="ml-auto" onClick={handleSignOut}>
            <LogOut /> Sign out
          </Button>
        </div>

        <div className="border-destructive/30 rounded-lg border p-4">
          <h3 className="text-destructive font-medium">Danger zone</h3>
          <p className="text-muted-foreground mt-1 text-sm">
            Permanently delete your account and all Newsy data. This cannot be undone.
          </p>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="destructive" className="mt-3">
                <Trash2 /> Delete account
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Delete your account?</AlertDialogTitle>
                <AlertDialogDescription>
                  This permanently deletes your account, subscriptions, and scan history. Type{' '}
                  <span className="text-foreground font-semibold">DELETE</span> to confirm.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <Input
                value={confirmText}
                onChange={(e) => setConfirmText(e.target.value)}
                placeholder="DELETE"
                autoComplete="off"
              />
              <AlertDialogFooter>
                <AlertDialogCancel onClick={() => setConfirmText('')}>Cancel</AlertDialogCancel>
                <AlertDialogAction
                  disabled={confirmText !== 'DELETE' || deleting}
                  onClick={(e) => {
                    e.preventDefault();
                    handleDelete();
                  }}
                  className="bg-destructive hover:bg-destructive/90 text-white"
                >
                  {deleting ? 'Deleting…' : 'Delete account'}
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </div>
    </section>
  );
}
