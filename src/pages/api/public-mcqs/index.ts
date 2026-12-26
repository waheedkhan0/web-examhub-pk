import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { getMCQStore, jsonResponse, optionsResponse, slugifyTag, type EnrichedMCQ } from '../../../lib/api-helpers';

export const prerender = false;

function shuffleArray<T>(array: T[]): T[] {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export const GET: APIRoute = async ({ url }) => {
  try {
    const page = Math.max(1, parseInt(url.searchParams.get('page') || '1', 10));
    const limit = Math.max(1, Math.min(100, parseInt(url.searchParams.get('limit') || '10', 10)));

    const rawCategory = (
      url.searchParams.get('subject') ||
      url.searchParams.get('category') ||
      url.searchParams.get('categoryId') ||
      ''
    ).trim().toLowerCase();
    const isExamPrefixed = rawCategory.startsWith('exam-');
    const cleanCategory = rawCategory.replace(/^exam-/, '');

    const topicFilter = url.searchParams.get('topic')?.trim().toLowerCase() || null;
    const examFilter = (url.searchParams.get('exam') || url.searchParams.get('targetExam'))?.trim().toLowerCase() || null;
    const difficultyFilter = url.searchParams.get('difficulty')?.trim().toLowerCase() || null;
    const searchQuery = (url.searchParams.get('search') || url.searchParams.get('q'))?.trim().toLowerCase() || null;
    const isRandom = ['true', '1', 'yes'].includes(url.searchParams.get('random')?.toLowerCase() || '');

    const store = await getMCQStore();

    let candidates: EnrichedMCQ[];
    if (topicFilter && store.byTopic.has(topicFilter)) {
      candidates = store.byTopic.get(topicFilter)!;
    } else if (cleanCategory && !isExamPrefixed && store.bySubject.has(cleanCategory)) {
      candidates = store.bySubject.get(cleanCategory)!;
    } else {
      candidates = store.all;
    }

    let filtered = candidates;

    if (cleanCategory && (isExamPrefixed || !store.bySubject.has(cleanCategory))) {
      const exams = await getCollection('exams');
      const matchedExam = exams.find((e) => e.slug.toLowerCase() === cleanCategory);

      if (matchedExam) {
        const featuredSet = new Set(
          (matchedExam.data.featuredSubjects || []).map((s) => slugifyTag(s))
        );
        const matchTokens = new Set(
          [matchedExam.slug, matchedExam.data.commission, matchedExam.data.title.split(' ')[0]]
            .filter(Boolean)
            .map((t) => slugifyTag(t as string))
        );
        filtered = filtered.filter((q) =>
          featuredSet.has(slugifyTag(q.subject)) ||
          q.targetExams.some((ex) => matchTokens.has(slugifyTag(ex)))
        );
      } else {
        filtered = filtered.filter((q) =>
          q.subject === cleanCategory ||
          q.topic === cleanCategory ||
          q.targetExams.some((ex) => slugifyTag(ex) === slugifyTag(cleanCategory))
        );
      }
    }

    if (topicFilter && filtered === store.all) {
      filtered = filtered.filter((q) => q.topic === topicFilter);
    }

    if (examFilter) {
      const examSlug = slugifyTag(examFilter);
      filtered = filtered.filter((q) =>
        q.targetExams.some((ex) => slugifyTag(ex).includes(examSlug) || ex.toLowerCase().includes(examFilter))
      );
    }

    if (difficultyFilter) {
      filtered = filtered.filter((q) =>
        q.difficulty.toLowerCase() === difficultyFilter
      );
    }

    if (searchQuery) {
      filtered = filtered.filter((q) =>
        q.question.toLowerCase().includes(searchQuery) ||
        q.options.some((opt) => opt.toLowerCase().includes(searchQuery)) ||
        q.explanation.toLowerCase().includes(searchQuery) ||
        (q.keyConcept && q.keyConcept.toLowerCase().includes(searchQuery)) ||
        (q.topicName && q.topicName.toLowerCase().includes(searchQuery))
      );
    }

    if (isRandom) {
      filtered = shuffleArray(filtered);
    }

    const total = filtered.length;
    const totalPages = Math.ceil(total / limit) || 1;
    const startIndex = (page - 1) * limit;
    const paginated = filtered.slice(startIndex, startIndex + limit);

    return jsonResponse({
      data: paginated,
      total,
      page,
      limit,
      totalPages,
      filters: {
        subject: cleanCategory || null,
        topic: topicFilter,
        exam: examFilter,
        difficulty: difficultyFilter,
        search: searchQuery,
        random: isRandom,
      },
    });
  } catch (err: any) {
    return jsonResponse({ error: 'Failed to fetch public MCQs: ' + err.message }, 500);
  }
};

export const OPTIONS: APIRoute = async () => optionsResponse();
