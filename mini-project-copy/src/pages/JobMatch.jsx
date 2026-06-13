import { useMemo, useState } from "react";
import { keywordMatch } from "../lib/resumeUtils";
import { useApp } from "../context/AppContext";

function JobMatch() {
  const { currentUser } = useApp();
  const [description, setDescription] = useState("");
  const [resumeId, setResumeId] = useState(currentUser?.resumes?.[0]?.id || "");

  const resume = currentUser?.resumes?.find((item) => item.id === resumeId) || currentUser?.resumes?.[0] || null;
  const match = useMemo(() => keywordMatch(description, resume), [description, resume]);

  return (
    <div className="page-shell space-y-8">
      <div className="dashboard-header dashboard-hero">
        <div>
          <p className="eyebrow">Job match</p>
          <h1>Compare your resume to any job description</h1>
          <p className="dashboard-subtitle">
            Paste a posting to identify matching keywords, missing skills, and fit percentage.
          </p>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <section className="section-card space-y-5">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="section-heading">Select resume</p>
              <p className="text-slate-400">Choose the resume you want to compare.</p>
            </div>
            <select
              className="field-input"
              value={resumeId}
              onChange={(event) => setResumeId(event.target.value)}>
              {(currentUser?.resumes || []).map((item) => (
                <option key={item.id} value={item.id}>
                  {item.title || "Untitled Resume"}
                </option>
              ))}
            </select>
          </div>

          <label>
            Job description
            <textarea
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              rows="10"
              placeholder="Paste a job description here"
              className="field-textarea"
            />
          </label>

          <div className="stat-card">
            <div>
              <p className="stat-label">Match score</p>
              <p className="stat-value">{match.matchPercentage}%</p>
            </div>
          </div>
        </section>

        <aside className="section-card bg-slate-900/90 space-y-5">
          <div>
            <p className="section-heading">Matching keywords</p>
            <div className="flex flex-wrap gap-2 mt-3">
              {match.matches.length ? (
                match.matches.map((keyword) => (
                  <span key={keyword} className="badge badge-alt">
                    {keyword}
                  </span>
                ))
              ) : (
                <p className="text-slate-400">No keywords matched yet.</p>
              )}
            </div>
          </div>

          <div>
            <p className="section-heading">Missing keywords</p>
            <div className="flex flex-wrap gap-2 mt-3">
              {match.missing.length ? (
                match.missing.map((keyword) => (
                  <span key={keyword} className="badge badge-soft">
                    {keyword}
                  </span>
                ))
              ) : (
                <p className="text-slate-400">Your resume covers most of the job description.</p>
              )}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default JobMatch;
