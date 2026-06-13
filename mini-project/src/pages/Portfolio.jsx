import { useEffect, useState } from "react";
import { useApp } from "../context/AppContext";

function Portfolio() {
  const { currentUser } = useApp();
  const [activeId, setActiveId] = useState(currentUser?.resumes?.[0]?.id || "");

  useEffect(() => {
    if (!activeId && currentUser?.resumes?.length) {
      setActiveId(currentUser.resumes[0].id);
    }
  }, [activeId, currentUser]);

  const resume = currentUser?.resumes?.find((item) => item.id === activeId) || currentUser?.resumes?.[0] || null;

  if (!resume) {
    return (
      <div className="page-shell">
        <div className="empty-state">
          <p>Create a resume first to generate a portfolio preview.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page-shell space-y-8">
      <div className="dashboard-header dashboard-hero gap-6 flex-col md:flex-row md:items-center md:justify-between">
        <div>
          <p className="eyebrow">Portfolio</p>
          <h1>Generate a portfolio from your resume</h1>
          <p className="dashboard-subtitle">
            Preview a simple portfolio page that showcases your profile, skills, and projects.
          </p>
        </div>
        <button type="button" className="secondary-button" onClick={() => window.print()}>
          Print portfolio
        </button>
      </div>

      <div className="grid gap-6 xl:grid-cols-[0.75fr_1.25fr]">
        <section className="section-card">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="section-heading">Portfolio source</p>
              <p className="text-slate-400">Select the resume you want to use for the generated portfolio.</p>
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

          <div className="section-card mt-6 bg-slate-900/90">
            <p className="section-heading">Contact details</p>
            <p>{resume.email}</p>
            <p>{resume.phone}</p>
            <p>{resume.address}</p>
            <div className="mt-4 space-y-2">
              {resume.linkedin && <p>LinkedIn: {resume.linkedin}</p>}
              {resume.github && <p>GitHub: {resume.github}</p>}
              {resume.website && <p>Portfolio: {resume.website}</p>}
            </div>
          </div>
        </section>

        <article className="preview-card print-friendly bg-slate-900/90">
          <header className="mb-6">
            <p className="text-slate-400 uppercase tracking-[0.25em] text-xs">Portfolio</p>
            <h2 className="mt-3 text-3xl font-semibold">{resume.name}</h2>
            <p className="text-slate-400">{resume.summary}</p>
          </header>
          <div className="space-y-6">
            <section>
              <p className="section-heading">About</p>
              <p className="text-slate-400 leading-7">{resume.summary}</p>
            </section>
            <section>
              <p className="section-heading">Skills</p>
              <div className="flex flex-wrap gap-2 mt-3">
                {[...(resume.skills || []), ...(resume.softSkills || [])].map((skill) => (
                  <span key={skill} className="badge badge-soft">
                    {skill}
                  </span>
                ))}
              </div>
            </section>
            <section>
              <p className="section-heading">Projects</p>
              <div className="space-y-4 mt-4">
                {(resume.projects || []).map((project, index) => (
                  <div key={`${project.name}-${index}`}>
                    <p className="font-semibold">{project.name || `Project ${index + 1}`}</p>
                    <p className="text-slate-400 leading-6">{project.description}</p>
                    {project.tech && <p className="text-slate-500 text-sm">Tech: {project.tech}</p>}
                  </div>
                ))}
              </div>
            </section>
            <section>
              <p className="section-heading">Contact</p>
              <p className="text-slate-400 leading-7">Ready to connect? Send a message to {resume.email}.</p>
            </section>
          </div>
        </article>
      </div>
    </div>
  );
}

export default Portfolio;
