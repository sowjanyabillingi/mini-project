import { useEffect, useState } from "react";
import { FaCopy, FaEye, FaFilePdf, FaPlus, FaSave, FaTrash } from "react-icons/fa";
import { useNavigate, useParams } from "react-router-dom";
import { getATSScore, getResumeCompletion } from "../lib/resumeUtils";
import { useApp } from "../context/AppContext";

const emptyResume = {
  id: "",
  title: "Product Designer Resume",
  name: "Alex Morgan",
  email: "alex@resumeforge.ai",
  phone: "+1 415 555 0163",
  address: "San Francisco, CA",
  linkedin: "linkedin.com/in/alexmorgan",
  github: "github.com/alexmorgan",
  website: "alexmorgan.design",
  summary: "Design leader with 8+ years building product experiences for fast-growth SaaS teams.",
  education: [
    {
      school: "Stanford University",
      degree: "B.S. in Human-Computer Interaction",
      dates: "2013 - 2017",
      details: "Graduated with honors and completed UX research projects.",
    },
  ],
  experience: [
    {
      title: "Senior Product Designer",
      company: "LaunchPad Labs",
      dates: "2021 - Present",
      details: "Led cross-functional product launches that increased retention by 18%.",
    },
  ],
  projects: [
    {
      name: "ResumeForge Builder",
      description: "Built an AI-enhanced resume editor with live preview and export support.",
      tech: "React, Tailwind CSS, JavaScript",
    },
  ],
  skills: ["Figma", "Design systems", "User research", "Prototyping"],
  softSkills: ["Communication", "Collaboration", "Problem solving"],
  certifications: ["Certified UX Professional"],
  languages: ["English", "Spanish"],
  achievements: ["Increased product conversion by 12% through a refined onboarding flow"],
  interests: ["Photography", "Travel"],
  template: "modern",
};

function Builder() {
  const { resumeId } = useParams();
  const { currentUser, getResumeById, saveResume, deleteResume, duplicateResume } = useApp();
  const navigate = useNavigate();
  const existingResume = resumeId ? getResumeById(resumeId) : null;
  const [resume, setResume] = useState(existingResume || emptyResume);
  const [status, setStatus] = useState("Saved automatically");

  useEffect(() => {
    if (existingResume) {
      setResume(existingResume);
    } else {
      setResume(emptyResume);
    }
  }, [existingResume]);

  useEffect(() => {
    if (!currentUser) return;
    const timer = setTimeout(() => {
      saveResume(resume);
      setStatus("Draft saved");
    }, 900);
    return () => clearTimeout(timer);
  }, [resume, currentUser, saveResume]);

  const handleFieldChange = (event) => {
    const { name, value } = event.target;
    setResume((current) => ({ ...current, [name]: value }));
  };

  const handleListChange = (name, value) => {
    setResume((current) => ({
      ...current,
      [name]: value
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),
    }));
  };

  const handleSectionChange = (section, index, field, value) => {
    const nextItems = [...(resume[section] || [])];
    nextItems[index] = { ...nextItems[index], [field]: value };
    setResume((current) => ({ ...current, [section]: nextItems }));
  };

  const handleAddSectionItem = (section, item) => {
    setResume((current) => ({ ...current, [section]: [...(current[section] || []), item] }));
  };

  const handleRemoveSectionItem = (section, index) => {
    setResume((current) => ({
      ...current,
      [section]: (current[section] || []).filter((_, itemIndex) => itemIndex !== index),
    }));
  };

  const handleSave = () => {
    saveResume(resume);
    navigate("/");
  };

  const handleDelete = () => {
    if (!resume.id) return;
    deleteResume(resume.id);
    navigate("/");
  };

  const handleDuplicate = () => {
    const newId = duplicateResume(resume);
    if (newId) {
      navigate(`/builder/${newId}`);
    }
  };

  const exportPDF = () => {
    window.print();
  };

  const completion = getResumeCompletion(resume);
  const ats = getATSScore(resume);

  return (
    <div className="page-shell space-y-8">
      <div className="dashboard-header dashboard-hero gap-4 flex-col md:flex-row md:items-center md:justify-between">
        <div>
          <p className="eyebrow">Resume Builder</p>
          <h1>{resumeId ? "Edit resume" : "Create a new resume"}</h1>
          <p className="dashboard-subtitle">Update your resume sections and preview the final layout instantly.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button type="button" className="secondary-button" onClick={handleDuplicate}>
            <FaCopy /> Duplicate
          </button>
          {resume.id && (
            <button type="button" className="danger-button" onClick={handleDelete}>
              <FaTrash /> Delete
            </button>
          )}
          <button type="button" className="primary-button" onClick={handleSave}>
            <FaSave /> Save resume
          </button>
        </div>
      </div>

      <div className="stats-grid">
        <article className="stat-card">
          <div>
            <p className="stat-label">Completion</p>
            <p className="stat-value">{completion}%</p>
          </div>
        </article>
        <article className="stat-card">
          <div>
            <p className="stat-label">ATS readiness</p>
            <p className="stat-value">{ats}%</p>
          </div>
        </article>
        <article className="stat-card">
          <div>
            <p className="stat-label">Live preview</p>
            <p className="stat-value">Enabled</p>
          </div>
        </article>
        <article className="stat-card">
          <div>
            <p className="stat-label">Export</p>
            <p className="stat-value">PDF ready</p>
          </div>
        </article>
      </div>

      <div className="builder-shell gap-6 xl:grid xl:grid-cols-[1.1fr_0.9fr]">
        <section className="builder-form space-y-6">
          <div className="section-card">
            <p className="section-heading">Personal information</p>
            <div className="field-grid">
              <label>
                Resume title
                <input name="title" value={resume.title} onChange={handleFieldChange} />
              </label>
              <label>
                Full name
                <input name="name" value={resume.name} onChange={handleFieldChange} />
              </label>
              <label>
                Email
                <input name="email" type="email" value={resume.email} onChange={handleFieldChange} />
              </label>
              <label>
                Phone
                <input name="phone" value={resume.phone} onChange={handleFieldChange} />
              </label>
              <label>
                Address
                <input name="address" value={resume.address} onChange={handleFieldChange} />
              </label>
              <label>
                LinkedIn
                <input name="linkedin" value={resume.linkedin} onChange={handleFieldChange} />
              </label>
              <label>
                GitHub
                <input name="github" value={resume.github} onChange={handleFieldChange} />
              </label>
              <label>
                Portfolio website
                <input name="website" value={resume.website} onChange={handleFieldChange} />
              </label>
            </div>
          </div>

          <div className="section-card">
            <p className="section-heading">Professional summary</p>
            <label>
              Summary
              <textarea name="summary" value={resume.summary} onChange={handleFieldChange} rows="5" />
            </label>
          </div>

          <div className="section-card">
            <div className="section-heading-row">
              <p className="section-heading">Work experience</p>
              <button type="button" className="secondary-button" onClick={() => handleAddSectionItem("experience", { title: "", company: "", dates: "", details: "" })}>
                <FaPlus /> Add role
              </button>
            </div>
            {(resume.experience || []).map((item, index) => (
              <div key={`${item.company}-${index}`} className="section-block">
                <div className="field-grid">
                  <label>
                    Role
                    <input
                      value={item.title}
                      onChange={(event) => handleSectionChange("experience", index, "title", event.target.value)}
                    />
                  </label>
                  <label>
                    Company
                    <input
                      value={item.company}
                      onChange={(event) => handleSectionChange("experience", index, "company", event.target.value)}
                    />
                  </label>
                  <label>
                    Dates
                    <input
                      value={item.dates}
                      onChange={(event) => handleSectionChange("experience", index, "dates", event.target.value)}
                    />
                  </label>
                </div>
                <label>
                  Details
                  <textarea
                    rows="3"
                    value={item.details}
                    onChange={(event) => handleSectionChange("experience", index, "details", event.target.value)}
                  />
                </label>
                <button type="button" className="text-sm text-rose-400 hover:text-rose-300" onClick={() => handleRemoveSectionItem("experience", index)}>
                  Remove role
                </button>
              </div>
            ))}
          </div>

          <div className="section-card">
            <div className="section-heading-row">
              <p className="section-heading">Education</p>
              <button type="button" className="secondary-button" onClick={() => handleAddSectionItem("education", { school: "", degree: "", dates: "", details: "" })}>
                <FaPlus /> Add school
              </button>
            </div>
            {(resume.education || []).map((item, index) => (
              <div key={`${item.school}-${index}`} className="section-block">
                <div className="field-grid">
                  <label>
                    School
                    <input
                      value={item.school}
                      onChange={(event) => handleSectionChange("education", index, "school", event.target.value)}
                    />
                  </label>
                  <label>
                    Degree
                    <input
                      value={item.degree}
                      onChange={(event) => handleSectionChange("education", index, "degree", event.target.value)}
                    />
                  </label>
                  <label>
                    Dates
                    <input
                      value={item.dates}
                      onChange={(event) => handleSectionChange("education", index, "dates", event.target.value)}
                    />
                  </label>
                </div>
                <label>
                  Details
                  <textarea
                    rows="3"
                    value={item.details}
                    onChange={(event) => handleSectionChange("education", index, "details", event.target.value)}
                  />
                </label>
                <button type="button" className="text-sm text-rose-400 hover:text-rose-300" onClick={() => handleRemoveSectionItem("education", index)}>
                  Remove school
                </button>
              </div>
            ))}
          </div>

          <div className="section-card">
            <div className="section-heading-row">
              <p className="section-heading">Projects</p>
              <button type="button" className="secondary-button" onClick={() => handleAddSectionItem("projects", { name: "", description: "", tech: "" })}>
                <FaPlus /> Add project
              </button>
            </div>
            {(resume.projects || []).map((item, index) => (
              <div key={`${item.name}-${index}`} className="section-block">
                <div className="field-grid">
                  <label>
                    Name
                    <input
                      value={item.name}
                      onChange={(event) => handleSectionChange("projects", index, "name", event.target.value)}
                    />
                  </label>
                  <label>
                    Technology
                    <input
                      value={item.tech}
                      onChange={(event) => handleSectionChange("projects", index, "tech", event.target.value)}
                    />
                  </label>
                </div>
                <label>
                  Details
                  <textarea
                    rows="3"
                    value={item.description}
                    onChange={(event) => handleSectionChange("projects", index, "description", event.target.value)}
                  />
                </label>
                <button type="button" className="text-sm text-rose-400 hover:text-rose-300" onClick={() => handleRemoveSectionItem("projects", index)}>
                  Remove project
                </button>
              </div>
            ))}
          </div>

          <div className="section-card">
            <p className="section-heading">Skills and credentials</p>
            <label>
              Technical skills (comma separated)
              <input
                value={resume.skills.join(", ")}
                onChange={(event) => handleListChange("skills", event.target.value)}
              />
            </label>
            <label>
              Soft skills (comma separated)
              <input
                value={resume.softSkills.join(", ")}
                onChange={(event) => handleListChange("softSkills", event.target.value)}
              />
            </label>
            <label>
              Certifications (comma separated)
              <input
                value={resume.certifications.join(", ")}
                onChange={(event) => handleListChange("certifications", event.target.value)}
              />
            </label>
            <label>
              Languages (comma separated)
              <input
                value={resume.languages.join(", ")}
                onChange={(event) => handleListChange("languages", event.target.value)}
              />
            </label>
            <label>
              Achievements (comma separated)
              <input
                value={resume.achievements.join(", ")}
                onChange={(event) => handleListChange("achievements", event.target.value)}
              />
            </label>
            <label>
              Interests (comma separated)
              <input
                value={resume.interests.join(", ")}
                onChange={(event) => handleListChange("interests", event.target.value)}
              />
            </label>
          </div>
        </section>

        <aside className="preview-panel space-y-6">
          <div className="preview-header">
            <div>
              <p className="eyebrow">Live preview</p>
              <h2>Resume preview</h2>
            </div>
            <div className="inline-flex items-center gap-2">
              <button type="button" className="secondary-button" onClick={exportPDF}>
                <FaFilePdf /> Export PDF
              </button>
            </div>
          </div>

          <div className="preview-card">
            <div className="preview-heading">
              <div>
                <h1>{resume.name}</h1>
                <p className="preview-muted">{resume.title}</p>
              </div>
            </div>
            <div className="preview-meta">
              <span>{resume.email}</span>
              <span>{resume.phone}</span>
              <span>{resume.address}</span>
            </div>
            <div className="preview-links">
              {resume.linkedin && <span>{resume.linkedin}</span>}
              {resume.github && <span>{resume.github}</span>}
              {resume.website && <span>{resume.website}</span>}
            </div>
            <section className="preview-section">
              <p className="section-heading">Summary</p>
              <p>{resume.summary}</p>
            </section>
            <section className="preview-section">
              <p className="section-heading">Experience</p>
              {(resume.experience || []).map((item, index) => (
                <div key={`${item.company}-${index}`} className="preview-item">
                  <p className="preview-bold">{item.title} · {item.company}</p>
                  <p className="preview-muted">{item.dates}</p>
                  <p>{item.details}</p>
                </div>
              ))}
            </section>
            <section className="preview-section">
              <p className="section-heading">Education</p>
              {(resume.education || []).map((item, index) => (
                <div key={`${item.school}-${index}`} className="preview-item">
                  <p className="preview-bold">{item.degree}</p>
                  <p className="preview-muted">{item.school} · {item.dates}</p>
                  <p>{item.details}</p>
                </div>
              ))}
            </section>
            <section className="preview-section">
              <p className="section-heading">Projects</p>
              {(resume.projects || []).map((item, index) => (
                <div key={`${item.name}-${index}`} className="preview-item">
                  <p className="preview-bold">{item.name}</p>
                  <p>{item.description}</p>
                  {item.tech && <p className="preview-muted">{item.tech}</p>}
                </div>
              ))}
            </section>
            <div className="preview-pill-grid">
              {resume.skills?.length ? (
                <div>
                  <p className="section-heading">Skills</p>
                  <div className="flex flex-wrap gap-2 mt-3">
                    {resume.skills.map((skill) => (
                      <span key={skill} className="badge badge-soft">{skill}</span>
                    ))}
                  </div>
                </div>
              ) : null}
              {resume.softSkills?.length ? (
                <div>
                  <p className="section-heading">Soft skills</p>
                  <div className="flex flex-wrap gap-2 mt-3">
                    {resume.softSkills.map((skill) => (
                      <span key={skill} className="badge badge-soft">{skill}</span>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </aside>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-slate-800 bg-slate-900/80 p-4">
        <p className="text-slate-400">{status}</p>
        <button type="button" className="secondary-button" onClick={exportPDF}>
          <FaEye /> Print preview
        </button>
      </div>
    </div>
  );
}

export default Builder;
