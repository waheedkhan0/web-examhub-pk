import fs from 'node:fs';
import path from 'node:path';
import yaml from 'js-yaml';

const ROOT = process.cwd();
const MCQS_DIR = path.join(ROOT, 'src', 'content', 'mcqs');
const SUBJECTS_DIR = path.join(ROOT, 'src', 'content', 'subjects');
const TODAY = '2026-12-26';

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

function splitFrontmatter(text) {
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---([\s\S]*)$/);
  if (!match) return null;
  return { rawFm: match[1], body: match[2] };
}

// Gather real MCQ sets grouped by subject
const bySubject = new Map();
let totalSets = 0;
let totalQuestions = 0;
let parseErrors = 0;

for (const file of walk(MCQS_DIR)) {
  const text = fs.readFileSync(file, 'utf8');
  const split = splitFrontmatter(text);
  if (!split) {
    console.error(`Missing frontmatter: ${file}`);
    parseErrors++;
    continue;
  }
  let data;
  try {
    data = yaml.load(split.rawFm);
  } catch (err) {
    console.error(`YAML parse error in ${file}: ${err.message}`);
    parseErrors++;
    continue;
  }
  const subject = String(data?.subject || '').trim();
  const topic = String(data?.topic || '').trim();
  const topicName = String(data?.topicName || data?.title || topic).trim();
  const qCount = Array.isArray(data?.questions) ? data.questions.length : 0;
  if (!subject || !topic || qCount === 0) continue;

  totalSets++;
  totalQuestions += qCount;

  if (!bySubject.has(subject)) bySubject.set(subject, new Map());
  const topicMap = bySubject.get(subject);
  const existing = topicMap.get(topic);
  if (existing) {
    existing.questionCount += qCount;
  } else {
    topicMap.set(topic, {
      name: topicName,
      slug: topic,
      questionCount: qCount,
    });
  }
}

// Update every subject markdown file so subtopics strictly reflect existing MCQ files
let updatedSubjects = 0;
for (const entry of fs.readdirSync(SUBJECTS_DIR)) {
  if (!entry.endsWith('.md')) continue;
  const slug = entry.replace(/\.md$/, '');
  const full = path.join(SUBJECTS_DIR, entry);
  const text = fs.readFileSync(full, 'utf8');
  const split = splitFrontmatter(text);
  if (!split) continue;

  const data = yaml.load(split.rawFm);
  const topicMap = bySubject.get(slug);
  const subtopics = topicMap
    ? Array.from(topicMap.values()).sort((a, b) => a.name.localeCompare(b.name))
    : [];

  data.updatedDate = TODAY;
  data.subtopics = subtopics;

  const newFm = yaml.dump(data, {
    lineWidth: -1,
    quotingType: '"',
    forceQuotes: false,
    noRefs: true,
  });
  const nextContent = `---\n${newFm}---${split.body}`;
  fs.writeFileSync(full, nextContent, 'utf8');
  updatedSubjects++;
}

console.log(`Synced ${updatedSubjects} subject hubs from ${totalSets} MCQ sets (${totalQuestions} total questions). Parse errors: ${parseErrors}.`);
if (parseErrors > 0) process.exit(1);
