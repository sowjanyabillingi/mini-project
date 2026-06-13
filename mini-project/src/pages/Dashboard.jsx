import { useMemo } from "react";
import { FaChartLine, FaClipboardList, FaCopy, FaPlus, FaShieldAlt, FaTrash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { getATSScore, getResumeCompletion } from "../lib/resumeUtils";
import { useApp } from "../context/AppContext";

function Dashboard() {
  const { currentUser, deleteResume, duplicateResume } = useApp();
  const navigate = useNavigate();
  const resumes = currentUser?.resumes || [];

  const averageCompletion = useMemo(() => {
    if (!resumes.length) return 0;
    return Math.round(
      resumes.reduce((sum, resume) => sum + getResumeCompletion(resume), 0) / resumes.length,
    );
  }, [resumes]);

  const averageATS = useMemo(() => {
    if (!resumes.length) return 0;
    return Math.round(resumes.reduce((sum, resume) => sum + getATSScore(resume), 0) / resumes.length);
  }, [resumes]);

  const recentResumes = resumes.slice(0, 3);

  return (
    <div className="page-shell space-y-8">
      <div className="dashboard-header dashboard-hero">
        <div>
          <p className="eyebrow">ResumeForge AI</p>
          <h1>Welcome back, {currentUser?.name || "creator"}</h1>
          <p className="dashboard-subtitle">
            Your resume workspace is ready. Build, edit, and publish resumes in one place.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button className="primary-button" onClick={() => navigate("/builder")}>Create resume</button>
          <button className="secondary-button" onClick={() => navigate("/templates")}>Browse templates</button>
        </div>
      </div>

      <div className="stats-grid">
        <article className="stat-card">
          <div className="stat-icon">
            <FaClipboardList />
          </div>
          <div>
            <p className="stat-label">Total resumes</p>
            <p className="stat-value">{resumes.length}</p>
          </div>
        </article>
        <article className="stat-card">
          <div className="stat-icon">
            <FaChartLine />
          </div>
          <div>
            <p className="stat-label">Completion average</p>
            <p className="stat-value">{averageCompletion}%</p>
          </div>
        </article>
        <article className="stat-card">
          <div className="stat-icon">
            <FaShieldAlt />
          </div>
          <div>
            <p className="stat-label">ATS score average</p>
            <p className="stat-value">{averageATS}%</p>
          </div>
        </article>
        <article className="stat-card">
          <div className="stat-icon">
            <FaPlus />
          </div>
          <div>
            <p className="stat-label">Quick actions</p>
            <p className="stat-value">New resume</p>
          </div>
        </article>
      </div>

      <section className="section-card space-y-6">
        <div className="section-title">
          <div>
            <p className="eyebrow">Recently edited</p>
            <h2>Your latest resumes</h2>
          </div>
          <button className="secondary-button" onClick={() => navigate("/builder")}>New resume</button>
        </div>

        {resumes.length === 0 ? (
          <div className="empty-state">
            <p>You haven't created a resume yet. Start by creating a new resume, then preview it instantly.</p>
          </div>
        ) : (
          <div className="resume-grid">
            {recentResumes.map((resume) => (
              <article key={resume.id} className="resume-card">
                <div>
                  <p className="resume-card-title">{resume.title || "Untitled resume"}</p>
                  <p className="resume-card-text">{resume.summary || "Tap edit to add a summary and details."}</p>
                </div>
                <div className="resume-card-actions">
                  <button className="icon-button" type="button" onClick={() => navigate(`/builder/${resume.id}`)}>
                    Edit
                  </button>
                  <button className="icon-button" type="button" onClick={() => duplicateResume(resume)}>
                    Duplicate
                  </button>
                  <button className="icon-button danger" type="button" onClick={() => deleteResume(resume.id)}>
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default Dashboard;
