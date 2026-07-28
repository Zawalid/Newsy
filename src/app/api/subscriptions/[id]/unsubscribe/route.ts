import { NextResponse } from 'next/server';
import { and, eq } from 'drizzle-orm';
import { db } from '@/db';
import { userSubscriptions } from '@/db/schema';
import { getUserIdFromSession } from '@/lib/auth';

// unsubscribeUrl originates from attacker-controllable email headers, so only ever
// hand back http(s)/mailto links — never javascript: or other unexpected schemes.
const isSafeUnsubscribeUrl = (url: string): boolean => {
  try {
    const { protocol } = new URL(url);
    return protocol === 'https:' || protocol === 'http:' || protocol === 'mailto:';
  } catch {
    return false;
  }
};

export async function POST(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const userId = await getUserIdFromSession();
  if (!userId) {
    return NextResponse.json({ success: false, error: { message: 'Unauthorized', code: 401 } }, { status: 401 });
  }

  const { id } = await params;

  try {
    const subscription = await db.query.userSubscriptions.findFirst({
      where: and(eq(userSubscriptions.id, id), eq(userSubscriptions.userId, userId)),
    });

    if (!subscription) {
      return NextResponse.json(
        { success: false, error: { message: 'Subscription not found', code: 404 } },
        { status: 404 }
      );
    }

    await db
      .update(userSubscriptions)
      .set({ status: 'UNSUBSCRIBED_BY_USER' })
      .where(and(eq(userSubscriptions.id, id), eq(userSubscriptions.userId, userId)));

    const unsubscribeUrl =
      subscription.unsubscribeUrl && isSafeUnsubscribeUrl(subscription.unsubscribeUrl)
        ? subscription.unsubscribeUrl
        : null;

    return NextResponse.json({ success: true, data: { unsubscribeUrl } }, { status: 200 });
  } catch {
    return NextResponse.json(
      { success: false, error: { message: 'Failed to unsubscribe', code: 500 } },
      { status: 500 }
    );
  }
}
