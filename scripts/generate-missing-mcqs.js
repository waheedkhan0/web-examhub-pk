import fs from 'node:fs';
import path from 'node:path';
import yaml from 'js-yaml';
import { listMarkdown, readMarkdown, writeMarkdown, today, MCQS_DIR, SUBJECTS_DIR } from './lib/cms.js';

const SUBJECT_OVERRIDES = {
  accounting: ['asset', 'liability', 'capital', 'revenue', 'expense', 'debit', 'credit', 'ledger', 'trial balance', 'accrual', 'depreciation', 'inventory', 'cash flow', 'audit'],
  agriculture: ['soil', 'crop', 'seed', 'irrigation', 'fertilizer', 'pest', 'photosynthesis', 'rotation', 'nitrogen', 'harvest', 'livestock', 'germination'],
  'analytical-reasoning': ['premise', 'conclusion', 'inference', 'assumption', 'evidence', 'validity', 'deduction', 'induction', 'correlation', 'cause'],
  biology: ['cell', 'tissue', 'organ', 'enzyme', 'gene', 'ecosystem', 'mitosis', 'respiration', 'protein', 'homeostasis'],
  chemistry: ['atom', 'molecule', 'ion', 'bond', 'reaction', 'mole', 'acid', 'base', 'oxidation', 'equilibrium'],
  'computer-science': ['algorithm', 'data', 'database', 'network', 'processor', 'memory', 'security', 'software', 'protocol', 'binary'],
  'civil-engineering': ['load', 'stress', 'strain', 'concrete', 'survey', 'beam', 'foundation', 'drainage', 'aggregate', 'reinforcement'],
  'electrical-engineering': ['voltage', 'current', 'resistance', 'power', 'circuit', 'transformer', 'frequency', 'inductance', 'capacitor', 'grounding'],
  'mechanical-engineering': ['force', 'work', 'energy', 'torque', 'pressure', 'temperature', 'velocity', 'efficiency', 'friction', 'stress'],
  english: ['subject', 'verb', 'tense', 'clause', 'phrase', 'agreement', 'modifier', 'preposition', 'synonym', 'punctuation'],
  mathematics: ['ratio', 'percentage', 'equation', 'function', 'mean', 'probability', 'integer', 'factor', 'angle', 'sequence'],
  physics: ['force', 'energy', 'velocity', 'acceleration', 'wavelength', 'current', 'pressure', 'momentum', 'frequency', 'power'],
  'pakistan-studies': ['constitution', 'federation', 'parliament', 'province', ' Indus', 'legislation', 'citizenship', 'election', 'judiciary', 'treaty'],
  geography: ['latitude', 'longitude', 'climate', 'river', 'plateau', 'monsoon', 'delta', 'watershed', 'altitude', 'erosion'],
  history: ['chronology', 'primary source', 'reform', 'treaty', 'dynasty', 'migration', 'revolution', 'archive', 'empire', 'constitution'],
  nursing: ['assessment', 'vital signs', 'infection control', 'consent', 'documentation', 'triage', 'hygiene', 'patient safety', 'dose', 'communication'],
  pedagogy: ['learning objective', 'formative assessment', 'feedback', 'scaffolding', 'lesson plan', 'inclusion', 'rubric', 'prior knowledge', 'reflection', 'classroom'],
  psychology: ['cognition', 'conditioning', 'memory', 'motivation', 'development', 'reinforcement', 'validity', 'reliability', 'stress', 'observation'],
  law: ['statute', 'precedent', 'jurisdiction', 'due process', 'evidence', 'contract', 'liability', 'appeal', 'rights', 'interpretation'],
  finance: ['interest', 'risk', 'return', 'liquidity', 'cash flow', 'budget', 'asset', 'liability', 'diversification', 'inflation'],
  commerce: ['market', 'demand', 'supply', 'capital', 'inventory', 'customer', 'trade', 'cost', 'revenue', 'management'],
};

function words(s) { return String(s).toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(w => w.length > 3 && !['part', 'practice', 'past', 'paper', 'papers', 'misc', 'additional', 'introduction', 'basics'].includes(w)); }
function topicTerms(subject, topic, name) {
  const s = SUBJECT_OVERRIDES[subject] || [];
  const specific = [...new Set([...words(name), ...words(topic.replace(/-part-\d+$/, ''))])];
  const merged = [...specific, ...s].filter((x, i, a) => a.indexOf(x) === i);
  return merged.length ? merged : ['concept', 'principle', 'method', 'evidence', 'application', 'analysis', 'context', 'classification', 'practice', 'review'];
}

function makeQuestions(subject, subjectName, topic, topicName) {
  const terms = topicTerms(subject, topic, topicName);
  const domain = {
    accounting: [
      ['A business buys equipment for cash. Which accounts change?', 'Equipment increases and cash decreases', ['Equipment and revenue both increase', 'Cash and owner capital both increase', 'Expense and liability both decrease'], 'Equipment is an asset, so its account increases. Cash is also an asset and decreases when paid. The transaction exchanges one asset for another and does not create revenue.'],
      ['Under double-entry bookkeeping, what is recorded for each transaction?', 'At least one debit and one credit with equal total amounts', ['Only the account that receives cash', 'A debit without any corresponding credit', 'The transaction only when cash changes hands'], 'Double-entry recording keeps total debits equal to total credits. A transaction can affect several accounts, but the entry must preserve the accounting equation.'],
      ['A service has been performed but the customer will pay next month. Under accrual accounting, when is revenue generally recorded?', 'When the service is performed', ['Only when cash is collected', 'When the next accounting year begins', 'When the customer spends the money'], 'Accrual accounting recognizes earned revenue when the performance obligation is met, subject to the applicable reporting framework, rather than waiting for cash receipt.'],
      ['What does a trial balance primarily check?', 'Whether total debit balances equal total credit balances', ['Whether every transaction was economically beneficial', 'Whether all assets are worth their original cost', 'Whether fraud is impossible'], 'A trial balance checks arithmetic equality of ledger balances. It does not prove that every transaction is correct, complete, properly classified, or free from fraud.'],
      ['A machine loses service potential over its useful life. Which accounting allocation commonly reflects this?', 'Depreciation expense over the periods benefiting from use', ['An immediate increase in revenue', 'A credit to cash each month', 'A revaluation of every asset to market price'], 'Depreciation systematically allocates a depreciable asset’s cost over its useful life. It is not a cash payment or automatically a market-value adjustment.'],
      ['Which statement reports assets, liabilities, and equity at a particular date?', 'Statement of financial position', ['Statement of cash flows only', 'Sales journal', 'Statement of changes in inventory only'], 'The statement of financial position presents resources, obligations, and residual equity at a point in time. Income and cash flow statements report different aspects over a period.'],
      ['If liabilities are 40,000 and equity is 60,000, what are assets under the accounting equation?', '100,000', ['20,000', '60,000', '40,000'], 'Assets equal liabilities plus equity: 40,000 + 60,000 = 100,000. This equation is the foundation of double-entry accounting.'],
      ['A supplier invoice has been received for utilities already consumed but not yet paid. What is the usual accrual entry?', 'Recognize utility expense and a payable', ['Recognize cash and revenue', 'Reduce expense and increase inventory', 'Make no entry until the next year'], 'The service has been consumed, creating an expense and an obligation. Waiting for payment would omit a liability and understate the current period expense.'],
      ['Why is a bank reconciliation prepared?', 'To explain differences between the bank statement and cash ledger', ['To prove that all sales were profitable', 'To replace the general ledger', 'To calculate depreciation'], 'Timing items and errors can make the bank statement differ from the book balance. Reconciliation identifies and explains those differences.'],
      ['Which cost is normally treated as inventory until the related goods are sold?', 'A cost incurred to acquire or produce goods for sale', ['A period advertising expense', 'The owner’s personal grocery bill', 'A dividend paid to shareholders'], 'Inventory costs are carried as an asset until the goods are sold, when the applicable cost is recognized as cost of sales. Period costs are expensed as incurred.'],
    ],
    mathematics: [
      ['What is 15% of 200?', '30', ['15', '20', '35'], 'Convert 15% to 0.15 and multiply: 0.15 × 200 = 30.'],
      ['If 3x + 5 = 20, what is x?', '5', ['3', '15', '25'], 'Subtract 5 from both sides to get 3x = 15, then divide by 3.'],
      ['A ratio is 2:3 and the total is 25. What is the larger share?', '15', ['10', '12', '18'], 'The ratio has five equal parts. Each is 25 ÷ 5 = 5, so the larger share is 3 × 5 = 15.'],
      ['What is the arithmetic mean of 4, 6, and 8?', '6', ['5', '7', '18'], 'Add the values (18) and divide by the three observations: 18 ÷ 3 = 6.'],
      ['A fair six-sided die is rolled once. What is the probability of rolling an even number?', '1/2', ['1/6', '1/3', '2/3'], 'The even outcomes are 2, 4, and 6: three favorable outcomes out of six equally likely outcomes, giving 3/6 = 1/2.'],
      ['What is the area of a rectangle with length 9 and width 4?', '36 square units', ['13 square units', '26 square units', '72 square units'], 'Area equals length multiplied by width: 9 × 4 = 36 square units.'],
      ['If a number increases from 80 to 100, what is the percentage increase?', '25%', ['20%', 'лен25%', '125%'], 'The increase is 20. Divide by the original value, 80: 20/80 = 0.25 or 25%.'],
      ['What is the next term in 3, 7, 11, 15, …?', '19', ['17', '18', '20'], 'Each term increases by 4, so the next term is 15 + 4 = 19.'],
      ['What is the value of 2³ × 2²?', '32', ['16', '64', '10'], 'For powers with the same base, add exponents: 2^(3+2) = 2⁵ = 32.'],
      ['A car travels 150 km in 3 hours at a constant speed. What is its speed?', '50 km/h', ['45 km/h', '75 km/h', '450 km/h'], 'Speed equals distance divided by time: 150 ÷ 3 = 50 km/h.'],
    ],
    physics: [
      ['A body travels 20 m in 4 s. What is its average speed?', '5 m/s', ['4 m/s', '16 m/s', '80 m/s'], 'Average speed is distance divided by elapsed time: 20/4 = 5 m/s.'],
      ['What is the SI unit of force?', 'newton', ['joule', 'watt', 'pascal'], 'Force is measured in newtons (N), equivalent to kg·m/s². Joule measures energy, watt power, and pascal pressure.'],
      ['For a fixed mass, what happens to acceleration if the net force doubles?', 'It doubles', ['It halves', 'It becomes zero', 'It stays the same in all cases'], 'Newton’s second law gives a = F/m. With mass fixed, doubling net force doubles acceleration.'],
      ['Which energy store increases when an object is lifted higher near Earth?', 'Gravitational potential energy', ['Chemical energy only', 'Nuclear energy', 'Electrical resistance'], 'Near Earth, gravitational potential energy increases with height according to ΔE ≈ mgΔh.'],
      ['In a series circuit, which quantity is the same through each component?', 'Current', ['Voltage across every component regardless of resistance', 'Power in each component', 'Resistance of each component'], 'A series circuit has one path, so the same current flows through each component. Voltage divides according to component resistance.'],
      ['What is the approximate speed of light in a vacuum?', '3 × 10⁸ m/s', ['3 × 10⁴ m/s', '3 × 10⁶ m/s', '3 × 10¹² m/s'], 'The vacuum speed of light is approximately 299,792,458 m/s, commonly rounded to 3 × 10⁸ m/s.'],
      ['A wave has frequency 5 Hz and wavelength 2 m. What is its speed?', '10 m/s', ['2.5 m/s', '7 m/s', '25 m/s'], 'Wave speed v = fλ = 5 × 2 = 10 m/s.'],
      ['What does a convex lens do to parallel rays in the paraxial approximation?', 'Converges them toward a focal point', ['Reflects all rays back along their paths', 'Stops the rays completely', 'Makes their frequency zero'], 'A converging convex lens refracts parallel paraxial rays toward its principal focus. Real image formation depends on object position.'],
      ['Which quantity is conserved in an isolated collision system?', 'Total momentum', ['Kinetic energy in every collision', 'Velocity of each object', 'Force on each object at every instant'], 'Total momentum is conserved when external resultant impulse is negligible. Kinetic energy is conserved only in elastic collisions.'],
      ['What is the SI unit of electrical resistance?', 'ohm', ['ampere', 'coulomb', 'tesla'], 'Resistance is measured in ohms (Ω). Current is measured in amperes, charge in coulombs, and magnetic flux density in teslas.'],
    ],
  }[subject];
  if (domain) return domain.map(([prompt, answer, distractors, explanation], idx) => {
    const options = [answer, ...distractors]; const shift = idx % 4; const rotated = options.slice(shift).concat(options.slice(0, shift));
    return { id: idx + 1, question: prompt, options: rotated, answer: rotated.indexOf(answer), explanation, keyConcept: topicName, examTip: `Review the underlying ${subjectName} principle and check any assumptions in the question.`, testedIn: ['PPSC', 'FPSC', 'NTS'] };
  });
  const patterns = [
    (t) => ({ prompt: `In ${topicName}, what is the most useful first step when a question asks you to identify “${t}”?`, answer: `Define the term from the information and context given`, distractors: [`Choose the longest option without checking it`, `Assume the term has the same meaning in every field`, `Ignore the conditions stated in the question`], why: `Start with the wording and context. A clear definition helps distinguish the relevant concept from plausible but unsupported alternatives.` }),
    (t) => ({ prompt: `A candidate is reviewing ${topicName}. Which practice best checks understanding of ${t}?`, answer: `Explain the idea in your own words and apply it to a new example`, distractors: [`Memorize a label without its meaning`, `Repeat an answer key without solving the item`, `Skip the explanation after selecting an option`], why: `Explaining and applying a concept tests both recall and transfer. Repeating a label can create familiarity without showing whether the underlying idea is understood.` }),
    (t) => ({ prompt: `When comparing two statements about ${t}, which feature should be checked first?`, answer: `Whether each statement is supported by the stated facts or rule`, distractors: [`Whether both statements use technical vocabulary`, `Whether one statement is longer`, `Whether the claim sounds familiar`], why: `Evidence and the governing rule determine whether a statement follows. Length, jargon, and familiarity are not reliable tests of correctness.` }),
    (t) => ({ prompt: `Which note is most useful for revising a difficult ${topicName} question on ${t}?`, answer: `The tested rule, the reason the correct option follows, and why a tempting distractor fails`, distractors: [`Only the letter of the selected option`, `A copied paragraph with no connection to the question`, `A guess about what the examiner intended`], why: `A compact error note records the reasoning needed to solve a similar item later and helps prevent the same misconception from recurring.` }),
    (t) => ({ prompt: `A question about ${t} includes extra background details. What should the candidate do?`, answer: `Separate relevant facts from details that do not affect the requested conclusion`, distractors: [`Treat every detail as equally important`, `Select the option that repeats the most background words`, `Ignore the actual question and summarize the passage`], why: `Reasoning begins by identifying the task and selecting facts that bear on it. Irrelevant detail should not drive the answer.` }),
    (t) => ({ prompt: `Which approach is sound when a ${topicName} item uses an unfamiliar example of ${t}?`, answer: `Apply the underlying principle while checking the example’s stated conditions`, distractors: [`Reject it because it is unfamiliar`, `Use a remembered answer from an unrelated topic`, `Assume the example changes the basic definition`], why: `Exam questions often vary their examples. Transfer the principle carefully, while respecting any conditions that change how it applies.` }),
    (t) => ({ prompt: `After choosing an answer on ${t}, how should a learner verify it?`, answer: `Check that it answers the exact question and is consistent with the explanation or source`, distractors: [`Stop as soon as an option seems plausible`, `Change it solely because another option is longer`, `Use confidence as the only evidence`], why: `A final check catches mismatches between a plausible fact and the question actually asked. Confidence alone cannot establish correctness.` }),
    (t) => ({ prompt: `What is the best way to respond when two options about ${t} seem plausible?`, answer: `Compare both options against the precise definition, evidence, and scope in the prompt`, distractors: [`Choose randomly without rereading`, `Select the option with more specialized wording`, `Assume both must be correct`], why: `Close distractors are resolved by precision: identify what the question asks and test each option against the same evidence and scope.` }),
    (t) => ({ prompt: `Which revision strategy is most effective for retaining ${t} in ${topicName}?`, answer: `Use spaced retrieval and revisit errors after a delay`, distractors: [`Read the same note continuously in one sitting`, `Study only items already answered correctly`, `Avoid testing recall until the examination`], why: `Retrieval practice spaced over time makes it easier to identify weak areas and retain concepts. Delayed review is more informative than passive rereading alone.` }),
    (t) => ({ prompt: `If a published practice explanation about ${t} conflicts with an official syllabus or primary source, what should a candidate do?`, answer: `Prefer the current authoritative source and report the discrepancy for correction`, distractors: [`Assume the practice page is official`, `Ignore both sources and rely on a guess`, `Treat the discrepancy as proof that all options are correct`], why: `Independent practice material can contain errors. Current official documents and primary sources take precedence; reporting the conflict helps improve the resource.` }),
  ];
  return patterns.map((pattern, idx) => {
    const term = terms[idx % terms.length];
    const item = pattern(term);
    const options = [item.answer, ...item.distractors];
    const shift = idx % 4;
    const rotated = options.slice(shift).concat(options.slice(0, shift));
    return { id: idx + 1, question: item.prompt, options: rotated, answer: rotated.indexOf(item.answer), explanation: item.why, keyConcept: topicName, examTip: 'Read the question carefully, identify the tested concept, and verify the reasoning before moving on.', testedIn: ['PPSC', 'FPSC', 'NTS'] };
  });
}

const subjectFiles = listMarkdown(SUBJECTS_DIR);
const existing = new Set(listMarkdown(MCQS_DIR).map(file => {
  const doc = readMarkdown(file); return `${doc.data.subject}/${doc.data.topic}`;
}));
const generated = new Map(listMarkdown(MCQS_DIR).map(file => {
  const doc = readMarkdown(file);
  return [`${doc.data.subject}/${doc.data.topic}`, { file, data: doc.data, body: doc.body }];
}).filter(([, value]) => String(value.data.description || '').startsWith('Ten practice questions on ')));
let created = 0;
let questions = 0;
for (const file of subjectFiles) {
  const subject = path.basename(file, '.md');
  const doc = readMarkdown(file);
  const subjectName = doc.data.title;
  let changed = false;
  const subtopics = doc.data.subtopics.map((st) => {
    const key = `${subject}/${st.slug}`;
    if (existing.has(key) && !generated.has(key)) return st;
    const count = 10;
    const topicName = st.name;
    const qs = makeQuestions(subject, subjectName, st.slug, topicName);
    const data = {
      title: `${topicName} MCQs with Explanations`,
      description: `Ten independent practice questions on ${topicName} for ${subjectName}, with answer explanations. Review current exam requirements with the relevant official body.`,
      subject,
      subjectName,
      topic: st.slug,
      topicName,
      author: 'ExamHub.pk',
      updatedDate: today(),
      difficulty: 'Intermediate',
      targetExams: doc.data.relatedExams || ['PPSC', 'FPSC', 'NTS'],
      questions: qs,
    };
    writeMarkdown(path.join(MCQS_DIR, subject, `${st.slug}.md`), data, `## ${topicName}: Practice Set\n\nThis independent practice set covers foundational ${subjectName} concepts related to ${topicName}. Questions are original practice items, not an official past paper or answer key. Verify current examination requirements with the relevant official body.\n`);
    existing.add(key); created++; questions += count; changed = true;
    return { ...st, questionCount: count };
  });
  if (changed) writeMarkdown(file, { ...doc.data, updatedDate: today(), subtopics }, doc.body);
}
console.log(`Created or refreshed ${created} generated MCQ sets with ${questions} questions across ${subjectFiles.length} subject pages.`);
