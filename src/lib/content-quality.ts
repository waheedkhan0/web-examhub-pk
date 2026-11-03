import type { CollectionEntry } from 'astro:content';

const MIN_QUESTIONS_FOR_SEARCH = 10;
const MIN_EXPLANATION_WORDS = 20;
const MIN_EXPLANATION_SHARE = 0.8;

/**
 * Keep weak or very small legacy question sets accessible to students through
 * the site's subject/topic navigation, but don't promote them in search or the
 * sitemap until an editor has improved them. This is a conservative editorial
 * screen, not a claim that word count alone measures quality.
 */
export function isSearchWorthyMCQSet(set: CollectionEntry<'mcqs'>): boolean {
  const questions = set.data.questions;
  if (questions.length < MIN_QUESTIONS_FOR_SEARCH) return false;

  const substantiveExplanations = questions.filter((question) => {
    const explanation = question.explanation.trim();
    const wordCount = explanation.split(/\s+/).filter(Boolean).length;
    const usesBoilerplate = /items of this type are drawn from|this question is standard in competitive examination syllabi|is the correct answer to/i.test(explanation);
    return wordCount >= MIN_EXPLANATION_WORDS && !usesBoilerplate;
  }).length;

  return substantiveExplanations / questions.length >= MIN_EXPLANATION_SHARE;
}

/** Unsourced legacy blog posts stay reachable, but out of search until cited. */
export function isSearchWorthyBlogPost(post: CollectionEntry<'blog'>): boolean {
  const body = post.body ?? '';
  const sourceLinks = body.match(/https?:\/\//g)?.length ?? 0;
  return post.data.editoriallyReviewed && sourceLinks > 0;
}

/** Keep guides out of search until their claims have been fact-checked. */
export function isSearchWorthyGuide(guide: CollectionEntry<'guides'>): boolean {
  const body = guide.body ?? '';
  const sourceLinks = body.match(/https?:\/\//g)?.length ?? 0;
  return guide.data.editoriallyReviewed && sourceLinks > 0;
}
