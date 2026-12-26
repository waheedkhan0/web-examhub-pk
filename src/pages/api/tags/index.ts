import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { jsonResponse, optionsResponse, slugifyTag } from '../../../lib/api-helpers';

export const prerender = false;

export const GET: APIRoute = async () => {
  try {
    const mcqSets = await getCollection('mcqs');
    const tagMap = new Map<string, { name: string; slug: string; count: number }>();

    mcqSets.forEach((set) => {
      (set.data.targetExams || []).forEach((t) => {
        const name = t.trim();
        const slug = slugifyTag(name);
        if (!slug) return;
        const existing = tagMap.get(slug);
        if (existing) {
          existing.count++;
        } else {
          tagMap.set(slug, { name, slug, count: 1 });
        }
      });
    });

    const tags = Array.from(tagMap.values())
      .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name))
      .map((t) => ({
        id: t.slug,
        name: t.name,
        slug: t.slug,
        quizCount: t.count,
      }));

    return jsonResponse({
      data: tags,
    });
  } catch (err: any) {
    return jsonResponse({ error: 'Failed to fetch tags: ' + err.message }, 500);
  }
};

export const OPTIONS: APIRoute = async () => optionsResponse();
