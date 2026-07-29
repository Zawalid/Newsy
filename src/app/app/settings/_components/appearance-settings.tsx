'use client';

import { Monitor, Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';
import { cn } from '@/lib/utils';

const OPTIONS = [
  { value: 'light', label: 'Light', icon: Sun },
  { value: 'dark', label: 'Dark', icon: Moon },
  { value: 'system', label: 'System', icon: Monitor },
] as const;

export function AppearanceSettings() {
  const { theme, setTheme } = useTheme();
  const current = theme ?? 'system';

  return (
    <section className="bg-card rounded-xl border">
      <div className="border-b p-5">
        <h2 className="font-semibold">Appearance</h2>
        <p className="text-muted-foreground text-sm">Choose how Newsy looks to you.</p>
      </div>
      <div className="grid grid-cols-3 gap-3 p-5">
        {OPTIONS.map((opt) => {
          const active = current === opt.value;
          return (
            <button
              key={opt.value}
              type="button"
              onClick={() => setTheme(opt.value)}
              aria-pressed={active}
              className={cn(
                'flex flex-col items-center gap-2 rounded-lg border p-4 text-sm transition-colors',
                active
                  ? 'border-primary bg-primary/5 text-foreground'
                  : 'text-muted-foreground hover:bg-accent hover:text-foreground'
              )}
            >
              <opt.icon className="size-5" />
              {opt.label}
            </button>
          );
        })}
      </div>
    </section>
  );
}
