'use client';

import { useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { RefreshCw } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { fetchAPI } from '@/utils/fetchAPI';
import { DEFAULT_SCAN_SETTINGS } from '@/utils/constants';
import { useScanner } from '@/components/onboarding/use-scanner';

export function ScanSection() {
  const { startScan, isScanning, scanResponse } = useScanner();

  const { data: latest, refetch } = useQuery({
    queryKey: ['scan', 'latest'],
    queryFn: async () => {
      const res = await fetchAPI<ScanJob | null>('/api/scan/latest');
      return res.success ? (res.data ?? null) : null;
    },
  });

  // Refresh the last-scan summary once a scan finishes.
  useEffect(() => {
    if (scanResponse?.status === 'COMPLETED') refetch();
  }, [scanResponse?.status, refetch]);

  const processed = scanResponse?.emailsProcessedCount ?? 0;
  const total = scanResponse?.totalEmailsToScan ?? 0;
  const percent = total > 0 ? Math.min(100, Math.round((processed / total) * 100)) : 0;

  return (
    <section className="bg-card rounded-xl border">
      <div className="border-b p-5">
        <h2 className="font-semibold">Inbox scan</h2>
        <p className="text-muted-foreground text-sm">Re-scan your inbox to pick up newly arrived newsletters.</p>
      </div>
      <div className="space-y-4 p-5">
        {latest ? (
          <dl className="grid grid-cols-3 gap-4 text-sm">
            <div>
              <dt className="text-muted-foreground text-xs">Last scan</dt>
              <dd className="font-medium">
                {latest.updatedAt ? formatDistanceToNow(new Date(latest.updatedAt), { addSuffix: true }) : '—'}
              </dd>
            </div>
            <div>
              <dt className="text-muted-foreground text-xs">Emails scanned</dt>
              <dd className="font-medium">{latest.emailsProcessedCount ?? 0}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground text-xs">Newsletters found</dt>
              <dd className="font-medium">{latest.newslettersFoundCount ?? 0}</dd>
            </div>
          </dl>
        ) : (
          <p className="text-muted-foreground text-sm">No scans yet.</p>
        )}

        {isScanning && (
          <div className="space-y-2">
            <div className="text-muted-foreground flex justify-between text-xs">
              <span>{scanResponse?.status === 'PREPARING' ? 'Preparing…' : `Scanning ${processed}/${total}`}</span>
              <span>{percent}%</span>
            </div>
            <Progress value={percent} />
          </div>
        )}

        <Button onClick={() => startScan(DEFAULT_SCAN_SETTINGS)} disabled={isScanning}>
          <RefreshCw className={isScanning ? 'animate-spin' : ''} />
          {isScanning ? 'Scanning…' : 'Re-scan inbox'}
        </Button>
      </div>
    </section>
  );
}
