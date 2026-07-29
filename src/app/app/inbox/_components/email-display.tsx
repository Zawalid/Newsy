'use client';

import { useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { format } from 'date-fns';
import { Clock } from 'lucide-react';
import root from 'react-shadow';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { EmailActions } from './email-actions';
import { sanitize } from '@/lib/utils';
import { formatEmailText, getFaviconFromAddress } from '@/lib/gmail/utils';

// Rough reading time from the email body, assuming ~200 words per minute.
const estimateReadMinutes = (body?: Email['body']): number => {
  if (!body) return 0;
  const raw = body.text || body.html || '';
  const words = raw
    .replace(/<(style|script)[^>]*>[\s\S]*?<\/(style|script)>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  return words > 0 ? Math.max(1, Math.round(words / 200)) : 0;
};

export function EmailDisplay({ email }: { email: Email }) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  const faviconUrl = email.from?.address ? getFaviconFromAddress(email.from.address) : null;
  const readMinutes = useMemo(() => estimateReadMinutes(email.body), [email.body]);

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const max = el.scrollHeight - el.clientHeight;
    setProgress(max > 0 ? Math.min(100, (el.scrollTop / max) * 100) : 0);
  };

  return (
    <>
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className='relative flex h-full flex-col overflow-auto [&_img]:inline-block'
      >
        <div className='bg-muted sticky top-0 z-10 h-0.5 w-full'>
          <div className='bg-primary h-full transition-[width] duration-150' style={{ width: `${progress}%` }} />
        </div>
        <div className='flex flex-1 flex-col'>
          <div className='flex items-baseline justify-between gap-10 p-4'>
            <div className='flex items-start gap-5'>
              <div className='grid gap-4'>
                <h3 className='text-xl font-medium'>{email.subject}</h3>
                <div className='flex items-center gap-3'>
                  <Avatar>
                    <AvatarImage src={faviconUrl || undefined} alt={email.from?.name} />
                    <AvatarFallback>
                      {email.from?.name
                        ?.split(' ')
                        .map((chunk) => chunk[0])
                        .join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className='flex items-center gap-2'>
                      <p className='line-clamp-1 text-sm font-bold'>{email.from?.name}</p>
                      <span className='text-xs font-medium'>{`<${email.from?.address}>`}</span>
                    </div>
                    <div className='text-muted-foreground line-clamp-1 text-xs'>
                      <span className='font-medium'>To:</span> {email.to?.address}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className='text-muted-foreground flex flex-col items-end gap-1 text-xs font-medium text-nowrap'>
              {email.date && <span>{format(new Date(email.date), 'PPpp')}</span>}
              {readMinutes > 0 && (
                <span className='flex items-center gap-1'>
                  <Clock className='h-3 w-3' /> {readMinutes} min read
                </span>
              )}
            </div>
          </div>
          <Separator />
          <div className='mx-auto w-full max-w-[720px] flex-1 px-4 py-4'>
            <EmailBody body={email.body} />
          </div>
        </div>
      </div>
      {createPortal(<EmailActions email={email} />, document.getElementById('actions') as HTMLElement)}
    </>
  );
}

export default function EmailBody({ body }: { body: Email['body'] }) {
  if (!body) return null;

  if (body.html)
    return (
      <root.div>
        <div dangerouslySetInnerHTML={{ __html: sanitize(body.html) || '' }} />
      </root.div>
    );

  if (body.text)
    return (
      <div
        dangerouslySetInnerHTML={{ __html: sanitize(formatEmailText(body.text || '')) }}
        className='text-foreground text-base leading-relaxed break-words whitespace-pre-wrap'
      ></div>
    );

  return <div className='text-muted-foreground'>No content</div>;
}
