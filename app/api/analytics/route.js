import { NextResponse } from 'next/server';
import { getAnalytics } from '@/lib/services/analyticsService';

export const dynamic = 'force-dynamic';

/**
 * GET /api/analytics
 * Returns aggregate game statistics and session analytics.
 */
export async function GET() {
  try {
    const analytics = getAnalytics();
    return NextResponse.json(analytics);
  } catch (error) {
    console.error("Analytics API error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
