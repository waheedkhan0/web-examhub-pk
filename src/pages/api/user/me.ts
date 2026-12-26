import type { APIRoute } from 'astro';
import { extractUserFromRequest, getUserState, jsonResponse, optionsResponse } from '../../../lib/api-helpers';

export const prerender = false;

export const GET: APIRoute = async ({ request }) => {
  try {
    const decoded = extractUserFromRequest(request);
    if (!decoded) {
      return jsonResponse({ error: 'Authentication required' }, 401);
    }

    const state = getUserState(decoded.userId);

    return jsonResponse({
      id: decoded.userId,
      name: decoded.name,
      email: decoded.email,
      image: decoded.image,
      role: 'user',
      subscription: 'free',
      subscriptionEnd: null,
      createdAt: '2026-01-01T00:00:00.000Z',
      stats: {
        quizzesAttempted: state.quizzesAttempted,
        bookmarkedMCQs: state.bookmarkedMCQs,
        mcqsVoted: state.mcqsVoted,
      },
    });
  } catch (err: any) {
    return jsonResponse({ error: 'Failed to fetch user profile: ' + err.message }, 500);
  }
};

export const OPTIONS: APIRoute = async () => optionsResponse();
