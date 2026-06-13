export function getResumeCompletion(resume) {
  if (!resume) return 0;

  const sections = [
    resume.name,
    resume.email,
    resume.phone,
    resume.address,
    resume.summary,
    resume.education?.length,
    resume.experience?.length,
    resume.projects?.length,
    resume.skills?.length,
    resume.certifications?.length,
    resume.languages?.length,
  ];

  const completed = sections.reduce((count, item) => {
    if (typeof item === "number") return count + (item > 0 ? 1 : 0);
    return count + (item ? 1 : 0);
  }, 0);

  return Math.min(100, Math.round((completed / sections.length) * 100));
}

export function getATSScore(resume) {
  if (!resume) return 0;

  let score = 40;
  const checks = [
    resume.summary,
    resume.experience?.length,
    resume.education?.length,
    resume.skills?.length,
    resume.certifications?.length,
  ];

  checks.forEach((section) => {
    if (section) score += 12;
  });

  return Math.min(100, score);
}

export function analyzeResume(resume) {
  const missing = [];

  if (!resume.summary) missing.push("Professional summary");
  if (!resume.experience?.length) missing.push("Work experience");
  if (!resume.education?.length) missing.push("Education");
  if (!resume.skills?.length) missing.push("Technical skills");
  if (!resume.projects?.length) missing.push("Projects");

  return {
    ats: getATSScore(resume),
    completion: getResumeCompletion(resume),
    missingSections: missing,
    recommendations: missing.length
      ? [`Add ${missing[0]} to strengthen your resume.`, `Use clear keywords from your target job description.`]
      : ["Your resume is structurally sound.", "Consider adding quantifiable results for top achievements."],
  };
}

export function keywordMatch(jobDescription = "", resume = {}) {
  const text = `${resume.summary || ""} ${resume.skills?.join(" ") || ""} ${resume.experience
    ?.map((item) => `${item.title} ${item.company}`)
    .join(" ") || ""}`.toLowerCase();
  const words = jobDescription
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean);

  const uniqueWords = [...new Set(words)];
  const matches = uniqueWords.filter((word) => text.includes(word));

  return {
    matchPercentage: uniqueWords.length ? Math.round((matches.length / uniqueWords.length) * 100) : 0,
    matches: matches.slice(0, 20),
    missing: uniqueWords.filter((word) => !matches.includes(word)).slice(0, 20),
  };
}
