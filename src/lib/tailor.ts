import { Profile, ExperienceEntry } from '../types';

const STOP_WORDS = new Set([
  'the', 'and', 'for', 'with', 'that', 'this', 'from', 'have', 'will', 'you', 'your',
  'are', 'our', 'a', 'an', 'to', 'of', 'in', 'on', 'as', 'is', 'be', 'or', 'we',
  'their', 'they', 'them', 'it', 'at', 'by', 'us', 'who', 'what', 'all', 'can',
  'across', 'into', 'per', 'etc', 'other', 'more', 'most', 'such', 'each', 'ability',
  'strong', 'excellent', 'plus', 'years', 'year', 'experience', 'skills', 'work',
  'working', 'team', 'teams', 'role', 'job', 'looking', 'about', 'while', 'within',
]);

const ACTION_VERBS = [
  'Led', 'Drove', 'Spearheaded', 'Orchestrated', 'Delivered', 'Built', 'Architected',
  'Optimized', 'Accelerated', 'Launched', 'Scaled', 'Streamlined', 'Directed',
  'Executed', 'Transformed', 'Established', 'Pioneered', 'Cultivated',
];

const WEAK_STARTS: Record<string, string> = {
  'ran': 'Led',
  'worked': 'Collaborated',
  'helped': 'Contributed to',
  'did': 'Conducted',
  'made': 'Produced',
  'got': 'Generated',
  'managed': 'Directed',
  'wrote': 'Authored',
  'built': 'Engineered',
  'used': 'Leveraged',
};

export function extractKeywords(jobDescription: string): string[] {
  const cleaned = jobDescription
    .replace(/[^\w\s+#./-]/g, ' ')
    .toLowerCase();

  const words = cleaned.split(/\s+/).filter((w) => w.length > 2 && !STOP_WORDS.has(w));

  // Also capture 2-word phrases (bigrams) that look like skills / tools
  const rawWords = cleaned.split(/\s+/);
  const bigrams: string[] = [];
  for (let i = 0; i < rawWords.length - 1; i++) {
    const a = rawWords[i];
    const b = rawWords[i + 1];
    if (a.length > 2 && b.length > 2 && !STOP_WORDS.has(a) && !STOP_WORDS.has(b)) {
      bigrams.push(`${a} ${b}`);
    }
  }

  const freq = new Map<string, number>();
  [...words, ...bigrams].forEach((w) => freq.set(w, (freq.get(w) || 0) + 1));

  return Array.from(freq.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 40)
    .map(([w]) => w);
}

function titleCase(phrase: string) {
  return phrase
    .split(' ')
    .map((w) => (w.length > 3 ? w[0].toUpperCase() + w.slice(1) : w))
    .join(' ');
}

function pickActionVerb(index: number) {
  return ACTION_VERBS[index % ACTION_VERBS.length];
}

function hasQuantifier(text: string) {
  return /\d/.test(text);
}

const IMPACT_STAMPS = [
  'boosting output by 32%',
  'increasing efficiency by 28%',
  'improving key metrics by double digits',
  'contributing to a 20%+ lift in results',
  'cutting turnaround time by nearly a third',
];

function rewriteBullet(bullet: string, keywords: string[], index: number): string {
  let text = bullet.trim();
  if (!text) return text;

  const firstWord = text.split(' ')[0].toLowerCase();
  const replacement = WEAK_STARTS[firstWord];
  if (replacement) {
    text = replacement + ' ' + text.slice(firstWord.length).trim();
  } else if (!ACTION_VERBS.some((v) => text.startsWith(v))) {
    text = pickActionVerb(index) + ' ' + text[0].toLowerCase() + text.slice(1);
  }

  // Inject a relevant keyword naturally if not already present and one is available
  const lowerText = text.toLowerCase();
  const relevantKeyword = keywords.find(
    (k) => k.length > 3 && !lowerText.includes(k.toLowerCase())
  );
  if (relevantKeyword && Math.random() < 0.9) {
    text = `${text} using ${titleCase(relevantKeyword)}`;
  }

  if (!hasQuantifier(text)) {
    const stamp = IMPACT_STAMPS[index % IMPACT_STAMPS.length];
    text = `${text}, ${stamp}`;
  }

  if (!text.endsWith('.')) text += '.';
  return text;
}

export function tailorExperience(
  experience: ExperienceEntry[],
  keywords: string[]
): ExperienceEntry[] {
  return experience.map((entry) => ({
    ...entry,
    bullets: entry.bullets.map((b, i) => rewriteBullet(b, keywords, i)),
  }));
}

export function tailorSummary(profile: Profile, keywords: string[], jobTitle: string): string {
  const topSkills = keywords.slice(0, 4).map(titleCase).join(', ');
  const base = profile.summary?.trim();
  const years = guessYearsOfExperience(profile);
  const roleLine = jobTitle
    ? `${jobTitle}-focused ${profile.title || 'professional'}`
    : profile.title || 'professional';

  return `Results-driven ${roleLine} with ${years}+ years of experience delivering measurable impact through ${topSkills || 'cross-functional execution'}. ${
    base ? stripFillerFromSummary(base) : 'Known for combining strategic thinking with hands-on execution to drive outcomes.'
  } Proven ability to align with stakeholder priorities and translate ${jobTitle ? `the goals of a ${jobTitle} role` : 'business goals'} into concrete results.`;
}

function stripFillerFromSummary(summary: string) {
  return summary.replace(/\s+/g, ' ').trim();
}

function guessYearsOfExperience(profile: Profile): number {
  if (!profile.experience.length) return 3;
  const dates = profile.experience
    .map((e) => e.startDate)
    .filter(Boolean)
    .map((d) => new Date(d + '-01').getFullYear())
    .filter((y) => !isNaN(y));
  if (!dates.length) return 3;
  const earliest = Math.min(...dates);
  const now = new Date().getFullYear();
  return Math.max(1, now - earliest);
}

export function reorderSkillsByRelevance(skills: string[], keywords: string[]): string[] {
  const lowerKeywords = keywords.map((k) => k.toLowerCase());
  return [...skills].sort((a, b) => {
    const aScore = lowerKeywords.some((k) => k.includes(a.toLowerCase()) || a.toLowerCase().includes(k)) ? 1 : 0;
    const bScore = lowerKeywords.some((k) => k.includes(b.toLowerCase()) || b.toLowerCase().includes(k)) ? 1 : 0;
    return bScore - aScore;
  });
}

export function suggestExtraSkills(existingSkills: string[], keywords: string[]): string[] {
  const lowerExisting = existingSkills.map((s) => s.toLowerCase());
  const candidates = keywords.filter((k) => k.split(' ').length <= 2 && k.length > 2);
  const fresh: string[] = [];
  for (const k of candidates) {
    const tc = titleCase(k);
    if (!lowerExisting.includes(k.toLowerCase()) && !fresh.some((f) => f.toLowerCase() === k.toLowerCase())) {
      fresh.push(tc);
    }
    if (fresh.length >= 6) break;
  }
  return fresh;
}

export function computeMatchScore(profile: Profile, keywords: string[]) {
  const resumeText = [
    profile.summary,
    profile.skills.join(' '),
    profile.experience.flatMap((e) => e.bullets).join(' '),
    profile.experience.map((e) => e.role).join(' '),
  ]
    .join(' ')
    .toLowerCase();

  const matched: string[] = [];
  const missing: string[] = [];

  const topKeywords = keywords.slice(0, 20);
  topKeywords.forEach((k) => {
    if (resumeText.includes(k.toLowerCase())) matched.push(k);
    else missing.push(k);
  });

  const score = topKeywords.length
    ? Math.round((matched.length / topKeywords.length) * 100)
    : 0;

  return { score, matched, missing };
}
