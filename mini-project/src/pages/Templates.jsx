import { resumeTemplates } from "../data/templates";
import { useApp } from "../context/AppContext";

const fontOptions = [
  { id: "sans", label: "Sans" },
  { id: "serif", label: "Serif" },
];

function Templates() {
  const { currentUser, updateProfile } = useApp();
  const preferences = currentUser?.preferences || { template: "modern", font: "sans", color: "brand" };

  const handleTemplate = (id) => {
    updateProfile({ preferences: { ...preferences, template: id } });
  };

  const handleFont = (font) => {
    updateProfile({ preferences: { ...preferences, font } });
  };

  return (
    <div className="page-shell space-y-8">
      <div className="dashboard-header dashboard-hero">
        <div>
          <p className="eyebrow">Templates</p>
          <h1>Choose a resume style</h1>
          <p className="dashboard-subtitle">
            Switch between templates, adjust fonts, and keep your resume design consistent.
          </p>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">
        <div className="grid gap-4 md:grid-cols-2">
          {resumeTemplates.map((template) => (
            <button
              key={template.id}
              type="button"
              onClick={() => handleTemplate(template.id)}
              className={`template-card ${preferences.template === template.id ? "template-selected" : ""}`}>
              <div className="template-badge">{template.title}</div>
              <p className="text-slate-400">{template.description}</p>
            </button>
          ))}
        </div>

        <aside className="preference-card">
          <p className="section-heading">Style settings</p>
          <div className="space-y-4">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Font family</p>
              <div className="flow-root mt-3">
                {fontOptions.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => handleFont(option.id)}
                    className={`theme-chip ${preferences.font === option.id ? "theme-chip-active" : ""}`}>
                    {option.label}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Current selection</p>
              <div className="mt-3 rounded-3xl border border-slate-800 bg-slate-900/80 p-4">
                <p className="font-semibold">{resumeTemplates.find((item) => item.id === preferences.template)?.title}</p>
                <p className="text-sm text-slate-400">Font: {preferences.font === "serif" ? "Serif" : "Sans"}</p>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default Templates;
