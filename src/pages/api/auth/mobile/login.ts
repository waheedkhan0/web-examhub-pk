import type { APIRoute } from 'astro';
import { jsonResponse, optionsResponse } from '../../../../lib/api-helpers';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  try {
    const body = await request.json();
    const { email, password } = body;

    if (!email || !password) {
      return jsonResponse({ error: 'Email and password are required' }, 400);
    }

    const normalizedEmail = String(email).trim().toLowerCase();
    const userId = `usr_${Buffer.from(normalizedEmail).toString('hex').substring(0, 12)}`;
    const displayName = normalizedEmail.split('@')[0] || 'Candidate';
    const token = `eh_jwt_${Buffer.from(
      JSON.stringify({
        userId,
        email: normalizedEmail,
        name: displayName,
        image: null,
        exp: Date.now() + 30 * 86400 * 1000,
      })
    ).toString('base64')}`;

    const user = {
      id: userId,
      email: normalizedEmail,
      name: displayName,
      image: '',
      role: 'user',
    };

    return jsonResponse({
      token,
      user,
    });
  } catch (err: any) {
    return jsonResponse({ error: 'Login failed: ' + err.message }, 500);
  }
};

export const OPTIONS: APIRoute = async () => optionsResponse();
