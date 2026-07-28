import { NextRequest } from 'next/server';
import { env } from '@/env';

/**
 * Internal-only API routes (e.g. /api/scan/process) are invoked server-to-server
 * rather than from the browser, so they cannot rely on a user session cookie. They
 * authenticate instead with a shared secret that only our own server knows.
 *
 * We reuse BETTER_AUTH_SECRET so no additional env var has to be provisioned in every
 * environment. The secret is never exposed to clients.
 */
const INTERNAL_SECRET_HEADER = 'x-internal-secret';

/** Headers to attach to server-to-server calls targeting internal-only API routes. */
export const internalRequestHeaders = (): Record<string, string> => ({
  'Content-Type': 'application/json',
  [INTERNAL_SECRET_HEADER]: env.BETTER_AUTH_SECRET,
});

/** True when a request carries the shared internal secret (i.e. originates from our server). */
export const isInternalRequest = (request: NextRequest): boolean => {
  const provided = request.headers.get(INTERNAL_SECRET_HEADER);
  return !!provided && provided === env.BETTER_AUTH_SECRET;
};
