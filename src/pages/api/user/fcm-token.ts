import type { APIRoute } from 'astro';
import { extractUserFromRequest, getUserState, jsonResponse, optionsResponse } from '../../../lib/api-helpers';

export const prerender = false;

export const PUT: APIRoute = async ({ request }) => {
  try {
    const decoded = extractUserFromRequest(request);
    if (!decoded) {
      return jsonResponse({ error: 'Authentication required' }, 401);
    }
    const body = await request.json();
    const fcmToken = String(body.fcmToken || '').trim();
    if (!fcmToken) {
      return jsonResponse({ error: 'fcmToken is required' }, 400);
    }
    getUserState(decoded.userId).fcmToken = fcmToken;
    return jsonResponse({ success: true });
  } catch (err: any) {
    return jsonResponse({ error: 'Failed to save FCM token: ' + err.message }, 500);
  }
};

export const DELETE: APIRoute = async ({ request }) => {
  try {
    const decoded = extractUserFromRequest(request);
    if (!decoded) {
      return jsonResponse({ error: 'Authentication required' }, 401);
    }
    getUserState(decoded.userId).fcmToken = null;
    return jsonResponse({ success: true });
  } catch (err: any) {
    return jsonResponse({ error: 'Failed to remove FCM token: ' + err.message }, 500);
  }
};

export const OPTIONS: APIRoute = async () => optionsResponse();
