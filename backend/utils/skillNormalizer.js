// ============================================================
// Skill Normalizer Utility
// Cleans, deduplicates, and maps common abbreviations
// ============================================================

// Abbreviation → Full form dictionary
const SKILL_MAP = {
  ml: "machine learning",
  ai: "artificial intelligence",
  oop: "object oriented programming",
  os: "operating systems",
  db: "databases",
  sql: "sql",
  nosql: "nosql",
  ds: "data structures",
  algo: "algorithms",
  api: "api development",
  rest: "rest api",
  aws: "aws",
  gcp: "google cloud platform",
  ci: "continuous integration",
  cd: "continuous deployment",
  cicd: "ci/cd",
  nlp: "natural language processing",
  cv: "computer vision",
  dl: "deep learning",
  nn: "neural networks",
  css: "css",
  html: "html",
  js: "javascript",
  ts: "typescript",
  ux: "user experience",
  ui: "user interface",
  devops: "devops",
  k8s: "kubernetes",
  dsa: "data structures and algorithms",
};

/**
 * Normalizes a single skill string.
 * - Lowercases
 * - Trims whitespace
 * - Replaces known abbreviations
 */
export function normalizeSkill(skill) {
  const lower = skill.toLowerCase().trim();
  return SKILL_MAP[lower] || lower;
}

/**
 * Normalizes an array of skills and removes duplicates.
 * @param {string[]} skills
 * @returns {string[]}
 */
export function normalizeSkills(skills) {
  const normalized = skills
    .filter((s) => s && s.trim().length > 1)
    .map(normalizeSkill);

  // Deduplicate preserving order
  return [...new Set(normalized)];
}

/**
 * Compares syllabus skills vs job skills and returns gap analysis.
 * @param {string[]} syllabusSkills
 * @param {string[]} jobSkillsWithFrequency - Array of skills (may have duplicates across jobs)
 * @returns {{ missing, matching, extra, rankedMissing }}
 */
export function compareSkills(syllabusSkills, allJobSkills) {
  const syllabusSet = new Set(syllabusSkills);

  // Count frequency of each job skill across all job postings
  const jobFrequency = {};
  for (const skill of allJobSkills) {
    jobFrequency[skill] = (jobFrequency[skill] || 0) + 1;
  }

  const uniqueJobSkills = new Set(Object.keys(jobFrequency));

  // Missing Skills = Job Skills - Syllabus Skills
  const missing = [...uniqueJobSkills].filter((s) => !syllabusSet.has(s));

  // Matching Skills = Intersection
  const matching = [...uniqueJobSkills].filter((s) => syllabusSet.has(s));

  // Extra Skills = Syllabus Skills - Job Skills
  const extra = [...syllabusSkills].filter((s) => !uniqueJobSkills.has(s));

  // Rank missing skills by frequency in job postings (descending)
  const rankedMissing = missing
    .map((skill) => ({ skill, frequency: jobFrequency[skill] || 0 }))
    .sort((a, b) => b.frequency - a.frequency);

  return { missing, matching, extra, rankedMissing };
}
