import { NextResponse } from 'next/server';
import { desc, eq } from 'drizzle-orm';
import { db } from '@/db';
import { scanJobs } from '@/db/schema';
import { getUserIdFromSession } from '@/lib/auth';

export async function GET() {
  const userId = await getUserIdFromSession();
  if (!userId) {
    return NextResponse.json({ success: false, error: { message: 'Unauthorized', code: 401 } }, { status: 401 });
  }

  try {
    const latest = await db.query.scanJobs.findFirst({
      where: eq(scanJobs.userId, userId),
      orderBy: [desc(scanJobs.updatedAt)],
    });

    return NextResponse.json({ success: true, data: latest ?? null }, { status: 200 });
  } catch {
    return NextResponse.json(
      { success: false, error: { message: 'Failed to load scan info', code: 500 } },
      { status: 500 }
    );
  }
}
