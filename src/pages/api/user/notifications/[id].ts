import type { APIRoute } from 'astro';
import { extractUserFromRequest, getUserState, jsonResponse, optionsResponse } from '../../../../lib/api-helpers';

export const prerender = false;

export const PATCH: APIRoute = async ({ params, request }) => {
  try {
    const decoded = extractUserFromRequest(request);
    if (!decoded) {
      return jsonResponse({ error: 'Authentication required' }, 401);
    }

    const notifId = (params.id || '').trim();
    const state = getUserState(decoded.userId);
    const found = state.notifications.find((n) => n.id === notifId);
    if (!found) {
      return jsonResponse({ error: 'Notification not found' }, 404);
    }
    found.isRead = true;
    return jsonResponse({ success: true, data: found });
  } catch (err: any) {
    return jsonResponse({ error: 'Failed to update notification: ' + err.message }, 500);
  }
};

export const OPTIONS: APIRoute = async () => optionsResponse();
