import fs from 'node:fs';
import path from 'node:path';
import yaml from 'js-yaml';

const ROOT = process.cwd();
const CONTENT_DIR = path.join(ROOT, 'src', 'content');

function walk(dir) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else if (entry.name.endsWith('.md') || entry.name.endsWith('.mdx')) out.push(full);
  }
  return out;
}

function readCollection(name) {
  return walk(path.join(CONTENT_DIR, name)).map((file) => {
    const text = fs.readFileSync(file, 'utf8');
    const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
    const data = match ? yaml.load(match[1]) : {};
    const rel = path.relative(path.join(CONTENT_DIR, name), file).replace(/\.(md|mdx)$/, '');
    return { slug: rel, data };
  });
}

const subjects = readCollection('subjects').sort((a, b) => a.data.title.localeCompare(b.data.title));
const mcqs = readCollection('mcqs');
const exams = readCollection('exams').sort((a, b) => a.data.title.localeCompare(b.data.title));
const guides = readCollection('guides').sort((a, b) => a.data.title.localeCompare(b.data.title));
const blog = readCollection('blog').sort((a, b) => new Date(b.data.publishDate) - new Date(a.data.publishDate));

const subjectCounts = new Map();
let totalQuestions = 0;
for (const m of mcqs) {
  const count = Array.isArray(m.data.questions) ? m.data.questions.length : 0;
  totalQuestions += count;
  const s = m.data.subject;
  subjectCounts.set(s, (subjectCounts.get(s) || 0) + count);
}

const formattedTotal = totalQuestions.toLocaleString('en-US');

const llmsTxt = `# ExamHub.pk — Pakistani Competitive Exam Preparation Platform

> ExamHub.pk is an independent educational website and Android app (com.examhub.app) for candidates preparing for competitive civil service, departmental, university admission, and recruitment examinations in Pakistan. It hosts ${formattedTotal} practice multiple-choice questions (MCQs) across ${mcqs.length} topic sets, ${subjects.length} academic subject hubs, ${exams.length} exam preparation guides, ${guides.length} long-form study guides, and ${blog.length} exam analysis articles covering FPSC, PPSC, KPPSC, SPSC, BPSC, CSS, PMS, MDCAT, and NTS.

## Core Preparation Modules

- [Take Syllabus Mock Tests](https://examhub.pk/practice): Timed mock test engine simulating competitive exam blueprints.
- [Exam Preparation Guides by Post](https://examhub.pk/jobs): Syllabus breakdowns and targeted modules for federal and provincial posts.
- [Complete Subject MCQ Library](https://examhub.pk/mcqs): Searchable repository of ${formattedTotal} practice MCQs with worked explanations, key concepts, and exam tips.
- [Subject Portals](https://examhub.pk/subjects): ${subjects.length} academic subject hubs with topic indices and modular practice series.
- [Competitive Exams Hub](https://examhub.pk/exams): ${exams.length} dedicated exam portals covering paper formats and preparation strategies.
- [Academic Study Guides](https://examhub.pk/guides): ${guides.length} in-depth preparation guides.
- [Exam Preparation Blog](https://examhub.pk/blog): ${blog.length} source-cited articles on syllabus changes and screening strategies.
- [ExamHub Android App](https://play.google.com/store/apps/details?id=com.examhub.app): Native Android app for offline bookmarks, timed quizzes, and instant practice.

## All Academic Subject Hubs (${subjects.length} Subjects)

${subjects
  .map((s) => {
    const q = subjectCounts.get(s.slug) || 0;
    return `- [${s.data.title}](https://examhub.pk/subjects/${s.slug}): ${q.toLocaleString('en-US')} MCQs — ${s.data.description}`;
  })
  .join('\n')}

## Public JSON APIs

- \`GET https://examhub.pk/api/stats\`: Live counts of MCQs, topic sets, subjects, exams, guides, and blog posts.
- \`GET https://examhub.pk/api/categories\`: All ${subjects.length} subject categories and ${exams.length} exam hubs with live MCQ counts.
- \`GET https://examhub.pk/api/public-mcqs?subject=<slug>&page=1&limit=20&random=false&q=\`: Filterable, paginated MCQ feed with explanations, key concepts, and exam tips.
- \`GET https://examhub.pk/api/quizzes?categoryId=<slug>&tag=<exam>&q=&page=1&limit=20\`: Paginated topic quiz sets.
- \`GET https://examhub.pk/api/mock-test?exam=<slug>&count=30\`: Dynamic syllabus-weighted mock test generator.
- \`GET https://examhub.pk/api/guides\`: Structured study guides metadata and full markdown endpoint at \`/api/guides/<slug>\`.
- \`GET https://examhub.pk/api/blog\`: Source-cited exam articles.

## Editorial Standards & Policies

ExamHub.pk is an independent educational resource and is not affiliated with any government department, commission, or testing service. Practice questions are study aids, not official commission answer keys. Report corrections via support@examhub.pk.

## Optional Resources

- [Sitemap](https://examhub.pk/sitemap.xml)
- [Full LLM Reference](https://examhub.pk/llms-full.txt)
- [About ExamHub.pk](https://examhub.pk/about)
- [Contact](https://examhub.pk/contact)
- [Privacy Policy](https://examhub.pk/privacy-policy)
- [Terms of Service](https://examhub.pk/terms)
- [Disclaimer](https://examhub.pk/disclaimer)
`;

const llmsFullTxt = `# ExamHub.pk — Complete Academic Knowledge Base & Directory

> Verified snapshot generated on 2026-12-26: ${formattedTotal} MCQs · ${mcqs.length} Topic Sets · ${subjects.length} Subjects · ${exams.length} Exam Hubs · ${guides.length} Study Guides · ${blog.length} Blog Articles.

## Subject Directory (${subjects.length} Subjects)

${subjects
  .map((s) => {
    const q = subjectCounts.get(s.slug) || 0;
    const examsList = (s.data.relatedExams || []).join(', ');
    return `### ${s.data.title} (${q.toLocaleString('en-US')} MCQs)\n- URL: https://examhub.pk/subjects/${s.slug}\n- Syllabus Weightage: ${s.data.syllabusWeightage}\n- Target Exams: ${examsList}\n- Summary: ${s.data.description}`;
  })
  .join('\n\n')}

## Competitive Exam Hubs (${exams.length} Exams)

${exams
  .map((e) => `- [${e.data.title} — ${e.data.fullName}](https://examhub.pk/exams/${e.slug}): ${e.data.description}`)
  .join('\n')}

## In-Depth Study Guides (${guides.length} Guides)

${guides
  .map((g) => `- [${g.data.title}](https://examhub.pk/guides/${g.slug}): ${g.data.description}`)
  .join('\n')}

## Recent Blog Articles (${blog.length} Articles)

${blog
  .map((b) => `- [${b.data.title}](https://examhub.pk/blog/${b.slug}): ${b.data.description}`)
  .join('\n')}
`;

fs.writeFileSync(path.join(ROOT, 'public', 'llms.txt'), llmsTxt, 'utf8');
fs.writeFileSync(path.join(ROOT, 'public', 'llms-full.txt'), llmsFullTxt, 'utf8');
console.log(`Generated public/llms.txt and public/llms-full.txt (${formattedTotal} MCQs, ${mcqs.length} sets, ${subjects.length} subjects).`);
