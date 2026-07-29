import { NextResponse } from 'next/server';
import { eq } from 'drizzle-orm';
import { db } from '@/db';
import { accounts, scanJobs, sessions, userSubscriptions, users } from '@/db/schema';
import { getUserIdFromSession } from '@/lib/auth';

/**
 * Permanently deletes the authenticated user's account and all associated data.
 * There are no DB-level foreign keys, so rows are removed explicitly in dependency order.
 */
export async function DELETE() {
  const userId = await getUserIdFromSession();
  if (!userId) {
    return NextResponse.json({ success: false, error: { message: 'Unauthorized', code: 401 } }, { status: 401 });
  }

  try {
    await db.delete(userSubscriptions).where(eq(userSubscriptions.userId, userId));
    await db.delete(scanJobs).where(eq(scanJobs.userId, userId));
    await db.delete(sessions).where(eq(sessions.userId, userId));
    await db.delete(accounts).where(eq(accounts.userId, userId));
    await db.delete(users).where(eq(users.id, userId));

    return NextResponse.json({ success: true }, { status: 200 });
  } catch {
    return NextResponse.json(
      { success: false, error: { message: 'Failed to delete account', code: 500 } },
      { status: 500 }
    );
  }
}
