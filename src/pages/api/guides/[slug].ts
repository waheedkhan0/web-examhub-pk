import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { jsonResponse, optionsResponse } from '../../../lib/api-helpers';

export const prerender = false;

export const GET: APIRoute = async ({ params }) => {
  try {
    const slug = (params.slug || '').trim().toLowerCase();
    const guides = await getCollection('guides');
    const guide = guides.find((g) => g.slug.toLowerCase() === slug);

    if (!guide) {
      return jsonResponse({ error: 'Guide not found' }, 404);
    }

    return jsonResponse({
      id: guide.slug,
      slug: guide.slug,
      title: guide.data.title,
      description: guide.data.description,
      content: guide.body,
      author: guide.data.author || 'ExamHub.pk',
      publishDate: guide.data.publishDate,
      updatedDate: guide.data.updatedDate,
      readingTime: guide.data.readingTime || '8 min read',
      category: guide.data.category,
      targetExams: guide.data.targetExams || [],
      tags: guide.data.tags || [],
      featured: Boolean(guide.data.featured),
    });
  } catch (err: any) {
    return jsonResponse({ error: 'Failed to fetch guide: ' + err.message }, 500);
  }
};

export const OPTIONS: APIRoute = async () => optionsResponse();
