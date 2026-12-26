import type { APIRoute } from 'astro';
import { extractUserFromRequest, getUserState, jsonResponse, optionsResponse } from '../../../../lib/api-helpers';

export const prerender = false;

export const GET: APIRoute = async ({ request, url }) => {
  try {
    const decoded = extractUserFromRequest(request);
    if (!decoded) {
      return jsonResponse({ error: 'Authentication required' }, 401);
    }

    const page = Math.max(1, parseInt(url.searchParams.get('page') || '1', 10));
    const limit = Math.max(1, Math.min(50, parseInt(url.searchParams.get('limit') || '20', 10)));
    const unreadOnly = url.searchParams.get('unreadOnly') === 'true';

    const state = getUserState(decoded.userId);
    const unreadCount = state.notifications.filter((n) => !n.isRead).length;
    const filtered = unreadOnly
      ? state.notifications.filter((n) => !n.isRead)
      : state.notifications;

    const total = filtered.length;
    const totalPages = Math.ceil(total / limit) || 1;
    const startIndex = (page - 1) * limit;
    const paginated = filtered.slice(startIndex, startIndex + limit);

    return jsonResponse({
      data: paginated,
      total,
      unreadCount,
      page,
      limit,
      totalPages,
    });
  } catch (err: any) {
    return jsonResponse({ error: 'Failed to fetch notifications: ' + err.message }, 500);
  }
};

export const OPTIONS: APIRoute = async () => optionsResponse();
