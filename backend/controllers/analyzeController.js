// ============================================================
// Analyze Controller
// Orchestrates Gemini extraction + skill comparison
// ============================================================
import { extractSkillsWithGemini } from "../utils/gemini.js";
import { normalizeSkills, compareSkills } from "../utils/skillNormalizer.js";

/**
 * POST /api/analyze
 * Body: { syllabusText: string, jobDescriptions: string[] }
 * Returns full gap analysis with charts data.
 */
export async function analyzeGap(req, res) {
  try {
    const { syllabusText, jobDescriptions } = req.body;

    if (!syllabusText || syllabusText.trim().length < 30) {
      return res.status(400).json({ error: "Syllabus text is required and must be meaningful." });
    }
    if (!jobDescriptions || !Array.isArray(jobDescriptions) || jobDescriptions.length === 0) {
      return res.status(400).json({ error: "At least one job description is required." });
    }

    console.log("🧠 Extracting skills from syllabus via Gemini...");
    const rawSyllabusSkills = await extractSkillsWithGemini(syllabusText);
    const syllabusSkills = normalizeSkills(rawSyllabusSkills);
    console.log(`✅ Syllabus skills found: ${syllabusSkills.length}`);

    // Extract skills from each job description and accumulate (with duplicates for frequency)
    let allJobSkillsRaw = [];
    for (let i = 0; i < jobDescriptions.length; i++) {
      const desc = jobDescriptions[i];
      if (!desc || desc.trim().length < 10) continue;
      console.log(`🧠 Extracting skills from job ${i + 1}/${jobDescriptions.length}...`);
      const jobSkills = await extractSkillsWithGemini(desc);
      const normalized = normalizeSkills(jobSkills);
      allJobSkillsRaw.push(...normalized);
    }

    console.log(`✅ Total job skill mentions: ${allJobSkillsRaw.length}`);

    // Compare skills
    const { missing, matching, extra, rankedMissing } = compareSkills(
      syllabusSkills,
      allJobSkillsRaw
    );

    // Generate recommendations (top 8 missing skills)
    const recommendations = rankedMissing
      .slice(0, 8)
      .map(({ skill, frequency }) => ({
        skill,
        frequency,
        priority: frequency >= 3 ? "high" : frequency >= 2 ? "medium" : "low",
        action: generateActionForSkill(skill),
      }));

    // Coverage percentage
    const totalJobSkills = new Set(allJobSkillsRaw).size;
    const coveragePercent =
      totalJobSkills > 0 ? Math.round((matching.length / totalJobSkills) * 100) : 0;

    res.json({
      success: true,
      summary: {
        syllabusSkillCount: syllabusSkills.length,
        jobSkillCount: totalJobSkills,
        matchingCount: matching.length,
        missingCount: missing.length,
        extraCount: extra.length,
        coveragePercent,
      },
      syllabusSkills,
      matching,
      missing,
      extra,
      rankedMissing,
      recommendations,
      // Data for charts
      chartData: {
        pie: [
          { name: "Matching Skills", value: matching.length, color: "#22d3ee" },
          { name: "Missing Skills", value: missing.length, color: "#f43f5e" },
          { name: "Extra Skills", value: extra.length, color: "#a78bfa" },
        ],
        bar: rankedMissing.slice(0, 10).map(({ skill, frequency }) => ({
          skill: skill.length > 20 ? skill.slice(0, 18) + "…" : skill,
          fullSkill: skill,
          frequency,
        })),
      },
    });
  } catch (err) {
    console.error("Analysis error:", err.message);
    res.status(500).json({ error: "Analysis failed.", detail: err.message });
  }
}

/**
 * Generates a human-friendly action recommendation for a skill.
 */
function generateActionForSkill(skill) {
  const actions = {
    "docker": "Take a Docker & containerization course on Docker's official docs",
    "kubernetes": "Learn Kubernetes via CKAD certification path",
    "ci/cd": "Set up GitHub Actions pipelines in personal projects",
    "machine learning": "Complete Andrew Ng's ML Specialization on Coursera",
    "deep learning": "Study fast.ai or deeplearning.ai courses",
    "react": "Build 3 full-stack React projects with hooks and state management",
    "typescript": "Migrate a JS project to TypeScript — learn types in context",
    "aws": "Complete AWS Cloud Practitioner certification",
    "tensorflow": "Follow TensorFlow tutorials and build a CNN from scratch",
    "pytorch": "Study PyTorch docs + fast.ai to build neural nets",
    "fastapi": "Build a production REST API with FastAPI + async Python",
    "natural language processing": "Take Stanford's CS224N NLP course online",
    "computer vision": "Study CS231n and implement YOLO or ResNet",
    "microservices": "Design and deploy a microservices system with Docker Compose",
    "graphql": "Replace a REST API with GraphQL in a side project",
    "redis": "Implement caching and pub/sub with Redis in a Node app",
  };
  return (
    actions[skill.toLowerCase()] ||
    `Study ${skill} via official docs + build a real project using it`
  );
}
