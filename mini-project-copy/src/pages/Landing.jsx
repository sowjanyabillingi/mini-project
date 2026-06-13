import { Link } from "react-router-dom";
import { FaBolt, FaFileAlt, FaRocket, FaShieldAlt, FaGlobe, FaSearch } from "react-icons/fa";
import { useApp } from "../context/AppContext";

function Landing() {
  const { currentUser } = useApp();

  return (
    <div className="page-shell space-y-12">
      <section className="landing-hero rounded-[2rem] border border-slate-800 bg-slate-950/90 p-8 shadow-soft">
        <div className="landing-hero-grid gap-10 lg:grid lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div className="space-y-6">
            <p className="eyebrow">ResumeForge AI</p>
            <h1 className="max-w-2xl text-4xl font-semibold tracking-tight text-slate-50 sm:text-5xl">
              Build, polish, and export resumes that win interviews.
            </h1>
            <p className="max-w-xl text-lg leading-8 text-slate-400">
              ResumeForge AI helps you craft professional resumes, check ATS compatibility, and generate portfolio pages in one modern workspace.
            </p>
            <div className="flex flex-wrap gap-4">
              {currentUser ? (
                <Link to="/dashboard" className="primary-button button-glow">Go to dashboard</Link>
              ) : (
                <>
                  <Link to="/register" className="primary-button button-glow">Get started</Link>
                  <Link to="/login" className="secondary-button">Login</Link>
                </>
              )}
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="feature-pill">
                <FaBolt className="feature-pill-icon" /> Fast resume creation
              </div>
              <div className="feature-pill">
                <FaShieldAlt className="feature-pill-icon" /> ATS-ready format
              </div>
            </div>
          </div>

          <div className="hero-panel relative overflow-hidden rounded-[1.75rem] border border-slate-800 bg-gradient-to-br from-slate-950/95 via-slate-900 to-slate-800 p-6 shadow-soft">
            <div className="hero-panel-glow" />
            <div className="space-y-5">
              <div className="rounded-[1.5rem] bg-slate-900/90 p-5 shadow-[0_40px_80px_-40px_rgba(255,255,255,0.1)]">
                <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Live workspace</p>
                <h2 className="mt-4 text-2xl font-semibold text-slate-50">Resume workspace built for growth.</h2>
                <p className="mt-3 text-slate-400 leading-7">
                  Save drafts, manage multiple resumes, and switch templates with one click.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="feature-card">
                  <FaFileAlt className="feature-card-icon" /> Resume builder
                </div>
                <div className="feature-card">
                  <FaSearch className="feature-card-icon" /> ATS reports
                </div>
                <div className="feature-card">
                  <FaGlobe className="feature-card-icon" /> Portfolio generator
                </div>
                <div className="feature-card">
                  <FaRocket className="feature-card-icon" /> One-click export
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-3">
        <article className="feature-card-large rounded-[1.75rem] border border-slate-800 bg-slate-900/90 p-6 shadow-soft">
          <p className="eyebrow">Why it works</p>
          <h2 className="mt-4 text-2xl font-semibold text-slate-50">Professional structure. Modern presentation.</h2>
          <p className="mt-3 text-slate-400 leading-7">
            ResumeForge combines polished templates, live preview, and resume analytics so every profile looks like it was built by a designer.
          </p>
        </article>
        <article className="rounded-[1.75rem] border border-slate-800 bg-slate-900/90 p-6 shadow-soft">
          <p className="eyebrow">Trusted workflow</p>
          <ul className="mt-6 space-y-4 text-slate-400">
            <li>Save multiple resumes with draft support</li>
            <li>Duplicate and customize templates instantly</li>
            <li>Export clean PDF resumes with print-ready formatting</li>
          </ul>
        </article>
        <article className="rounded-[1.75rem] border border-slate-800 bg-slate-900/90 p-6 shadow-soft">
          <p className="eyebrow">Built for hiring</p>
          <ul className="mt-6 space-y-4 text-slate-400">
            <li>ATS score guidance and missing section insights</li>
            <li>Job-match keyword analysis for better fits</li>
            <li>Portfolio generator from resume content</li>
          </ul>
        </article>
      </section>

      <section className="cta-section rounded-[1.75rem] border border-slate-800 bg-gradient-to-r from-brand-600/6 to-slate-900/80 p-8 shadow-soft">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <h2 className="text-3xl font-semibold text-slate-50">Ready to build a resume that stands out?</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Start with a template, import your info, and export a polished PDF — all in one modern workspace.
          </p>
          <div className="flex items-center justify-center gap-4">
            {currentUser ? (
              <Link to="/dashboard" className="primary-button button-glow">Open dashboard</Link>
            ) : (
              <>
                <Link to="/register" className="primary-button button-glow">Get started — it's free</Link>
                <Link to="/login" className="secondary-button">Login</Link>
              </>
            )}
          </div>
        </div>
      </section>

      <footer className="site-footer mt-8 text-slate-400">
        <div className="max-w-6xl mx-auto flex flex-col items-center justify-between gap-4 px-4 py-6 sm:flex-row">
          <p>© {new Date().getFullYear()} ResumeForge AI — Built for hiring.</p>
          <div className="flex gap-4">
            <Link to="/terms" className="link-button">Terms</Link>
            <Link to="/privacy" className="link-button">Privacy</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Landing;
