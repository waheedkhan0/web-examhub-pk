import type { APIRoute } from 'astro';
import { jsonResponse, optionsResponse } from '../../../lib/api-helpers';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  try {
    const body = await request.json();
    const { email, name, image, googleId } = body;

    if (!email) {
      return jsonResponse({ error: 'Email is required' }, 400);
    }

    const userId = googleId || `usr_${Buffer.from(String(email)).toString('hex').substring(0, 12)}`;
    const displayName = name || String(email).split('@')[0] || 'Google User';
    const photoUrl = image || '';
    const token = `eh_jwt_${Buffer.from(
      JSON.stringify({
        userId,
        email,
        name: displayName,
        image: photoUrl || null,
        exp: Date.now() + 30 * 86400 * 1000,
      })
    ).toString('base64')}`;

    const user = {
      id: userId,
      email,
      name: displayName,
      image: photoUrl,
      role: 'user',
    };

    return jsonResponse({
      token,
      user,
    });
  } catch (err: any) {
    return jsonResponse({ error: 'Google authentication failed: ' + err.message }, 500);
  }
};

export const OPTIONS: APIRoute = async () => optionsResponse();
