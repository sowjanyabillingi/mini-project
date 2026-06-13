import { useApp } from "../context/AppContext";

function Settings() {
  const { theme, toggleTheme, notifications, setNotifications } = useApp();

  const handleToggle = (key) => {
    setNotifications({ ...notifications, [key]: !notifications[key] });
  };

  return (
    <div className="page-shell space-y-8">
      <div className="dashboard-header dashboard-hero">
        <div>
          <p className="eyebrow">Settings</p>
          <h1>Update your account preferences</h1>
          <p className="dashboard-subtitle">
            Control notifications, theme mode, and the way ResumeForge helps you manage resumes.
          </p>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <section className="section-card space-y-6">
          <div>
            <p className="section-heading">Appearance</p>
            <p className="text-slate-400">Switch between dark mode and light mode to fit your workflow.</p>
          </div>
          <button type="button" className="secondary-button" onClick={toggleTheme}>
            Toggle {theme === "dark" ? "light" : "dark"} mode
          </button>
        </section>

        <section className="section-card space-y-6">
          <div>
            <p className="section-heading">Notifications</p>
            <p className="text-slate-400">Control ResumeForge alerts, email updates, and reminders.</p>
          </div>
          <div className="space-y-3">
            {Object.entries(notifications).map(([key, value]) => (
              <label key={key} className="inline-flex w-full items-center justify-between rounded-3xl border border-slate-800 bg-slate-900/80 px-4 py-4">
                <span className="font-medium">{key === "email" ? "Email alerts" : key === "updates" ? "Product updates" : "Reminders"}</span>
                <input type="checkbox" checked={value} onChange={() => handleToggle(key)} />
              </label>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default Settings;
