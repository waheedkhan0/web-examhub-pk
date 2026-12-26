import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { jsonResponse, optionsResponse } from '../../../lib/api-helpers';

export const prerender = false;

export const GET: APIRoute = async () => {
  try {
    const [mcqSets, subjects, exams, guides, blog] = await Promise.all([
      getCollection('mcqs'),
      getCollection('subjects'),
      getCollection('exams'),
      getCollection('guides'),
      getCollection('blog'),
    ]);

    const totalMcqs = mcqSets.reduce((sum, s) => sum + (s.data.questions?.length || 0), 0);

    return jsonResponse({
      totalMcqs,
      totalSets: mcqSets.length,
      totalSubjects: subjects.length,
      totalExams: exams.length,
      totalGuides: guides.length,
      totalBlogPosts: blog.length,
      updatedAt: new Date().toISOString(),
    });
  } catch (err: any) {
    return jsonResponse({ error: 'Failed to fetch stats: ' + err.message }, 500);
  }
};

export const OPTIONS: APIRoute = async () => optionsResponse();
