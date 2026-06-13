import { FaBell, FaPlus, FaSun } from "react-icons/fa";
import { useApp } from "../context/AppContext";

function Topbar() {
  const { currentUser, theme, toggleTheme } = useApp();

  return (
    <header className="topbar no-print mb-6 flex flex-col gap-4 rounded-[1.75rem] border border-slate-800 bg-slate-900/90 p-5 shadow-soft sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="eyebrow">ResumeForge AI</p>
        <h2 className="text-2xl font-semibold tracking-tight">Professional resume outcomes, faster.</h2>
        <p className="mt-2 max-w-2xl text-sm text-slate-400">
          Build modern resumes, analyze ATS fit, and generate portfolio pages with one polished workflow.
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" className="secondary-button inline-flex items-center gap-2">
          <FaBell /> Notifications
        </button>
        <button type="button" className="secondary-button inline-flex items-center gap-2" onClick={toggleTheme}>
          <FaSun /> {theme === "dark" ? "Light" : "Dark"} mode
        </button>
      </div>
    </header>
  );
}

export default Topbar;
