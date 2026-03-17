// ============================================================
// Gemini AI Utility (FIXED + FALLBACK + SAFE)
// Works even if Gemini quota fails 🚀
// ============================================================

import dotenv from "dotenv";
dotenv.config();

// ✅ Updated API (latest working)
const GEMINI_API_URL =
  "https://generativelanguage.googleapis.com/v1/models/gemini-2.0-flash:generateContent";

/**
 * Extract skills from text (AI + fallback)
 */
export async function extractSkillsWithGemini(text) {
  const apiKey = process.env.GEMINI_API_KEY;

  // 🔥 Always keep fallback ready
  if (!apiKey) {
    console.warn("No API key → using fallback");
    return extractSkillsLocally(text);
  }

  const truncated = text.slice(0, 12000);

  const prompt = `
Extract all technical skills from the following text.
Normalize similar terms (ML → Machine Learning, OOP → Object Oriented Programming).

Return ONLY valid JSON:
{ "skills": ["skill1", "skill2"] }

TEXT:
${truncated}
`;

  const body = {
    contents: [{ parts: [{ text: prompt }] }],
    generationConfig: {
      temperature: 0.1,
      maxOutputTokens: 1024,
    },
  };

  try {
    const res = await fetch(`${GEMINI_API_URL}?key=${apiKey}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    // ❌ API failed → fallback
    if (!res.ok) {
      const err = await res.text();
      console.warn("Gemini failed → fallback:", err);
      return extractSkillsLocally(text);
    }

    const data = await res.json();
    const rawText =
      data?.candidates?.[0]?.content?.parts?.[0]?.text || "";

    // Clean markdown
    const cleaned = rawText
      .replace(/```json/gi, "")
      .replace(/```/g, "")
      .trim();

    // ✅ Safe JSON parsing
    let parsed = { skills: [] };

    try {
      parsed = JSON.parse(cleaned);
    } catch (e) {
      console.warn("Invalid JSON → fallback");
      return extractSkillsLocally(text);
    }

    // ✅ Final safety check
    if (!Array.isArray(parsed.skills) || parsed.skills.length === 0) {
      return extractSkillsLocally(text);
    }

    return parsed.skills;
  } catch (err) {
    console.warn("Gemini crashed → fallback:", err.message);
    return extractSkillsLocally(text);
  }
}

// ============================================================
// 🔥 LOCAL FALLBACK (MAIN ENGINE for hackathon)
// ============================================================

function extractSkillsLocally(text) {
  const keywords = [
    // Programming
    "Python", "Java", "C", "C++", "JavaScript", "TypeScript",

    // Web
    "HTML", "CSS", "Bootstrap", "Tailwind",
    "React", "Next.js", "Node.js", "Express",

    // Database
    "SQL", "MySQL", "MongoDB", "PostgreSQL",

    // AI / ML
    "Machine Learning", "Deep Learning", "Artificial Intelligence",
    "Data Science", "NLP",

    // Core CS
    "Data Structures", "Algorithms", "OOP", "Operating Systems",

    // Tools
    "Git", "GitHub", "Docker", "AWS", "Firebase"
  ];

  const found = new Set();

  const lowerText = text.toLowerCase();

  keywords.forEach(skill => {
    if (lowerText.includes(skill.toLowerCase())) {
      found.add(skill);
    }
  });

  // 🧠 Fake AI delay (for UI realism)
  return Array.from(found);
}