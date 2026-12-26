import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { jsonResponse, optionsResponse, slugifyTag } from '../../../lib/api-helpers';

export const prerender = false;

const SUBJECT_COLORS: Record<string, string> = {
  accounting: '#0F766E',
  agriculture: '#15803D',
  'analytical-reasoning': '#7C3AED',
  biology: '#16A34A',
  'chemical-engineering': '#EA580C',
  chemistry: '#0891B2',
  'civil-engineering': '#B45309',
  commerce: '#0D9488',
  'computer-science': '#2563EB',
  'current-affairs': '#DC2626',
  economics: '#0284C7',
  'electrical-engineering': '#D97706',
  'electronics-engineering': '#4F46E5',
  english: '#9333EA',
  'environmental-science': '#059669',
  'everyday-science': '#0EA5E9',
  finance: '#047857',
  'general-knowledge': '#0D9488',
  geography: '#0284C7',
  history: '#92400E',
  'international-relations': '#1D4ED8',
  islamiat: '#065F46',
  law: '#475569',
  management: '#6D28D9',
  mathematics: '#2563EB',
  'mechanical-engineering': '#C2410C',
  'metallurgical-engineering': '#64748B',
  'mining-engineering': '#78350F',
  nursing: '#E11D48',
  'pakistan-studies': '#15803D',
  pedagogy: '#7E22CE',
  physics: '#0369A1',
  'political-science': '#1E40AF',
  programming: '#4338CA',
  psychology: '#BE185D',
  sociology: '#A21CAF',
  statistics: '#0E7490',
  urdu: '#0F766E',
};

const EXAM_COLORS = ['#2563EB', '#4F46E5', '#0284C7', '#1D4ED8', '#7C3AED', '#0F766E'];

export const GET: APIRoute = async () => {
  try {
    const [subjects, mcqSets, exams] = await Promise.all([
      getCollection('subjects'),
      getCollection('mcqs'),
      getCollection('exams'),
    ]);

    // Count MCQs and distinct topics per subject
    const subjectCounts = new Map<string, number>();
    const subjectTopics = new Map<string, Set<string>>();
    for (const set of mcqSets) {
      const s = set.data.subject;
      subjectCounts.set(s, (subjectCounts.get(s) ?? 0) + set.data.questions.length);
      if (!subjectTopics.has(s)) subjectTopics.set(s, new Set());
      subjectTopics.get(s)!.add(set.data.topic);
    }

    const sortedSubjects = [...subjects].sort((a, b) =>
      a.data.title.localeCompare(b.data.title)
    );

    const categories = sortedSubjects.map((sub, idx) => {
      const mcqCount = subjectCounts.get(sub.slug) ?? 0;
      const topicsCount = subjectTopics.get(sub.slug)?.size ?? 0;
      return {
        id: sub.slug,
        name: sub.data.title,
        slug: sub.slug,
        description: sub.data.description,
        type: 'SUBJECT',
        icon: sub.data.icon || 'book',
        color: SUBJECT_COLORS[sub.slug] || '#0D9488',
        order: idx + 1,
        topicsCount,
        _count: {
          mcqs: mcqCount,
        },
      };
    });

    // Compute accurate exam MCQ counts from featuredSubjects + targetExams matching
    exams.forEach((exam, idx) => {
      const featuredSet = new Set(
        (exam.data.featuredSubjects || []).map((s) => slugifyTag(s))
      );
      const matchTokens = new Set(
        [exam.slug, exam.data.commission, exam.data.title.split(' ')[0]]
          .filter(Boolean)
          .map((t) => slugifyTag(t as string))
      );

      let examMcqCount = 0;
      let examTopicsCount = 0;
      for (const set of mcqSets) {
        const subjMatch = featuredSet.has(slugifyTag(set.data.subject));
        const tagMatch = (set.data.targetExams || []).some((te) =>
          matchTokens.has(slugifyTag(te))
        );
        if (subjMatch || tagMatch) {
          examMcqCount += set.data.questions.length;
          examTopicsCount++;
        }
      }

      categories.push({
        id: `exam-${exam.slug}`,
        name: exam.data.title,
        slug: exam.slug,
        description: exam.data.description,
        type: 'EXAM',
        icon: 'academic-cap',
        color: EXAM_COLORS[idx % EXAM_COLORS.length],
        order: 100 + idx,
        topicsCount: examTopicsCount,
        _count: {
          mcqs: examMcqCount,
        },
      });
    });

    return jsonResponse(categories);
  } catch (err: any) {
    return jsonResponse({ error: 'Failed to fetch categories: ' + err.message }, 500);
  }
};

export const OPTIONS: APIRoute = async () => optionsResponse();
