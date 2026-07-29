import { Newspaper } from 'lucide-react';
import { cn } from '@/lib/utils';

/**
 * Newsy brand mark. Uses theme tokens (not ad-hoc colors) so it stays cohesive
 * across the marketing site and the app shell.
 */
export function Logo({ className, showWordmark = true }: { className?: string; showWordmark?: boolean }) {
  return (
    <span className={cn('flex items-center gap-2', className)}>
      <span className="bg-primary text-primary-foreground flex size-8 items-center justify-center rounded-lg shadow-sm">
        <Newspaper className="size-5" />
      </span>
      {showWordmark && <span className="text-foreground text-xl font-bold tracking-tight">Newsy</span>}
    </span>
  );
}
