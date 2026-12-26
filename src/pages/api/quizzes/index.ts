import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { jsonResponse, optionsResponse, slugifyTag } from '../../../lib/api-helpers';

export const prerender = false;

export const GET: APIRoute = async ({ url }) => {
  try {
    const page = Math.max(1, parseInt(url.searchParams.get('page') || '1', 10));
    const limit = Math.max(1, Math.min(100, parseInt(url.searchParams.get('limit') || '20', 10)));
    const categoryId = url.searchParams.get('categoryId')?.trim().toLowerCase().replace(/^exam-/, '');
    const tag = url.searchParams.get('tag')?.trim();
    const searchQuery = (url.searchParams.get('q') || url.searchParams.get('search'))?.trim().toLowerCase();

    const mcqSets = await getCollection('mcqs');
    let sets = [...mcqSets];

    if (categoryId) {
      sets = sets.filter(
        (s) =>
          s.data.subject.toLowerCase() === categoryId ||
          s.slug.toLowerCase().includes(categoryId)
      );
    }

    if (tag) {
      const targetSlug = slugifyTag(tag);
      sets = sets.filter((s) =>
        (s.data.targetExams || []).some((t) => {
          const tSlug = slugifyTag(t);
          return tSlug === targetSlug || tSlug.includes(targetSlug);
        })
      );
    }

    if (searchQuery) {
      sets = sets.filter((s) =>
        s.data.title.toLowerCase().includes(searchQuery) ||
        s.data.description.toLowerCase().includes(searchQuery) ||
        s.data.subjectName.toLowerCase().includes(searchQuery) ||
        s.data.topicName.toLowerCase().includes(searchQuery) ||
        (s.data.targetExams || []).some((t) => t.toLowerCase().includes(searchQuery))
      );
    }

    // Order newest updated sets first, then alphabetical for deterministic pagination
    sets.sort((a, b) => {
      const dateDiff = new Date(b.data.updatedDate).getTime() - new Date(a.data.updatedDate).getTime();
      if (dateDiff !== 0) return dateDiff;
      return a.data.title.localeCompare(b.data.title);
    });

    const total = sets.length;
    const totalPages = Math.ceil(total / limit) || 1;
    const startIndex = (page - 1) * limit;
    const paginated = sets.slice(startIndex, startIndex + limit);

    const quizzes = paginated.map((s) => {
      const qCount = s.data.questions.length;
      return {
        id: s.slug.replace(/\//g, '-'),
        title: s.data.title,
        slug: s.slug,
        description: s.data.description,
        categoryId: s.data.subject,
        category: {
          id: s.data.subject,
          name: s.data.subjectName,
          slug: s.data.subject,
        },
        timeLimit: Math.max(10, Math.ceil(qCount * 0.8)),
        _count: {
          mcqs: qCount,
        },
        tags: (s.data.targetExams || ['FPSC', 'KPPSC']).map((t) => ({
          id: slugifyTag(t),
          name: t,
          slug: slugifyTag(t),
          quizCount: 1,
        })),
      };
    });

    return jsonResponse({
      data: quizzes,
      total,
      page,
      limit,
      totalPages,
    });
  } catch (err: any) {
    return jsonResponse({ error: 'Failed to fetch quizzes: ' + err.message }, 500);
  }
};

export const OPTIONS: APIRoute = async () => optionsResponse();
