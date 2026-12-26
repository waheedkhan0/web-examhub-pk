import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { jsonResponse, optionsResponse } from '../../../lib/api-helpers';

export const prerender = false;

export const GET: APIRoute = async () => {
  try {
    const guides = await getCollection('guides');
    const sorted = guides.sort(
      (a, b) => new Date(b.data.updatedDate || b.data.publishDate).getTime() - new Date(a.data.updatedDate || a.data.publishDate).getTime()
    );

    const payload = sorted.map((g) => ({
      id: g.slug,
      slug: g.slug,
      title: g.data.title,
      description: g.data.description,
      author: g.data.author || 'ExamHub.pk',
      publishDate: g.data.publishDate,
      updatedDate: g.data.updatedDate,
      readingTime: g.data.readingTime || '8 min read',
      category: g.data.category,
      targetExams: g.data.targetExams || [],
      tags: g.data.tags || [],
      featured: Boolean(g.data.featured),
    }));

    return jsonResponse(payload);
  } catch (err: any) {
    return jsonResponse({ error: 'Failed to fetch guides: ' + err.message }, 500);
  }
};

export const OPTIONS: APIRoute = async () => optionsResponse();
