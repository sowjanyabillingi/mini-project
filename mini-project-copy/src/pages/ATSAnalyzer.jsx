import { useEffect, useMemo, useState } from "react";
import { analyzeResume } from "../lib/resumeUtils";
import { useApp } from "../context/AppContext";

function ATSAnalyzer() {
  const { currentUser } = useApp();
  const [activeId, setActiveId] = useState(currentUser?.resumes?.[0]?.id || "");

  useEffect(() => {
    if (!activeId && currentUser?.resumes?.length) {
      setActiveId(currentUser.resumes[0].id);
    }
  }, [activeId, currentUser]);

  const resume = currentUser?.resumes?.find((item) => item.id === activeId) || currentUser?.resumes?.[0] || null;
  const analysis = useMemo(() => analyzeResume(resume), [resume]);

  return (
    <div className="page-shell space-y-8">
      <div className="dashboard-header dashboard-hero">
        <div>
          <p className="eyebrow">ATS analyzer</p>
          <h1>Optimize your resume for hiring systems</h1>
          <p className="dashboard-subtitle">
            Get a quick ATS score and see the sections you should improve.
          </p>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[0.8fr_1.2fr]">
        <section className="section-card">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="section-heading">Select resume</p>
              <p className="text-sm text-slate-400">Choose a resume to analyze in real time.</p>
            </div>
            <select
              className="field-input"
              value={activeId}
              onChange={(event) => setActiveId(event.target.value)}>
              {(currentUser?.resumes || []).map((item) => (
                <option key={item.id} value={item.id}>
                  {item.title || "Untitled Resume"}
                </option>
              ))}
            </select>
          </div>

          {resume ? (
            <div className="space-y-6 mt-6">
              <div className="stat-card">
                <div>
                  <p className="stat-label">ATS score</p>
                  <p className="stat-value">{analysis.ats}%</p>
                </div>
              </div>
              <div className="section-card">
                <p className="section-heading">Missing sections</p>
                {analysis.missingSections.length ? (
                  <ul className="space-y-2">
                    {analysis.missingSections.map((section) => (
                      <li key={section} className="badge">{section}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-slate-400">Looks complete. Nice work.</p>
                )}
              </div>
              <div className="section-card">
                <p className="section-heading">Recommendations</p>
                <ul className="list-disc space-y-2 pl-5 text-slate-400">
                  {analysis.recommendations.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          ) : (
            <div className="empty-state">
              <p>Start by creating a resume to analyze your ATS score.</p>
            </div>
          )}
        </section>

        <aside className="section-card bg-slate-900/90">
          <p className="section-heading">Why ATS matters</p>
          <p className="text-slate-400 leading-7">
            Applicant Tracking Systems screen resumes before hiring managers see them. Keep your format simple, include keywords, and use clear section headings to improve your match.
          </p>
          <div className="mt-6 grid gap-3">
            <div className="info-box">
              <p className="font-semibold">Clear sections</p>
              <p className="text-slate-400">Break your resume into standard sections like experience, education, and skills.</p>
            </div>
            <div className="info-box">
              <p className="font-semibold">Keyword density</p>
              <p className="text-slate-400">Match your language to the job description while staying natural.</p>
            </div>
            <div className="info-box">
              <p className="font-semibold">Simple formatting</p>
              <p className="text-slate-400">Avoid tables, images, and decorative fonts when you want ATS-ready output.</p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default ATSAnalyzer;
