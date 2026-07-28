import { NextRequest, NextResponse } from 'next/server';
import { and, eq } from 'drizzle-orm';
import { z } from 'zod';
import { db } from '@/db';
import { userSubscriptions } from '@/db/schema';
import { getUserIdFromSession } from '@/lib/auth';
import { USER_SUBSCRIPTION_STATUS } from '@/utils/constants';

const patchSchema = z.object({
  customNameForUser: z.string().trim().min(1).max(120).nullable().optional(),
  userTags: z.array(z.string().trim().min(1).max(40)).max(50).optional(),
  isFavorite: z.boolean().optional(),
  status: z.enum(USER_SUBSCRIPTION_STATUS).optional(),
});

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const userId = await getUserIdFromSession();
  if (!userId) {
    return NextResponse.json({ success: false, error: { message: 'Unauthorized', code: 401 } }, { status: 401 });
  }

  const { id } = await params;

  const body = await request.json().catch(() => null);
  const parsed = patchSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { success: false, error: { message: 'Invalid request body', code: 400 } },
      { status: 400 }
    );
  }
  if (Object.keys(parsed.data).length === 0) {
    return NextResponse.json(
      { success: false, error: { message: 'No fields to update', code: 400 } },
      { status: 400 }
    );
  }

  try {
    const [updated] = await db
      .update(userSubscriptions)
      .set(parsed.data)
      .where(and(eq(userSubscriptions.id, id), eq(userSubscriptions.userId, userId)))
      .returning();

    if (!updated) {
      return NextResponse.json(
        { success: false, error: { message: 'Subscription not found', code: 404 } },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data: updated }, { status: 200 });
  } catch {
    return NextResponse.json(
      { success: false, error: { message: 'Failed to update subscription', code: 500 } },
      { status: 500 }
    );
  }
}
