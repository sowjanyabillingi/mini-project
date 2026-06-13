import { useEffect, useState } from "react";
import { useApp } from "../context/AppContext";

function Profile() {
  const { currentUser, logout, updateProfile, changePassword } = useApp();
  const [profile, setProfile] = useState({ name: "", company: "", role: "", bio: "" });
  const [saved, setSaved] = useState(false);
  const [password, setPassword] = useState({ current: "", next: "", confirm: "" });
  const [passwordFeedback, setPasswordFeedback] = useState("");

  useEffect(() => {
    if (currentUser) {
      setProfile({
        name: currentUser.name || "",
        company: currentUser.company || "",
        role: currentUser.role || "",
        bio: currentUser.bio || "",
      });
    }
  }, [currentUser]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setProfile((current) => ({ ...current, [name]: value }));
    setSaved(false);
  };

  const handleAvatar = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      updateProfile({ avatar: reader.result });
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    updateProfile(profile);
    setSaved(true);
  };

  const handlePasswordUpdate = (event) => {
    event.preventDefault();
    setPasswordFeedback("");

    if (!password.current || !password.next || !password.confirm) {
      setPasswordFeedback("Fill all password fields to update your password.");
      return;
    }
    if (password.next !== password.confirm) {
      setPasswordFeedback("New passwords do not match.");
      return;
    }

    const success = changePassword(password.current, password.next);
    if (!success) {
      setPasswordFeedback("Current password is incorrect.");
      return;
    }

    setPassword({ current: "", next: "", confirm: "" });
    setPasswordFeedback("Password updated successfully.");
  };

  return (
    <div className="page-shell space-y-8">
      <div className="dashboard-header dashboard-hero">
        <div>
          <p className="eyebrow">Profile</p>
          <h1>Your account</h1>
          <p className="dashboard-subtitle">Update your information and manage your ResumeForge profile.</p>
        </div>
        <button type="button" className="secondary-button" onClick={logout}>
          Logout
        </button>
      </div>

      <div className="profile-grid">
        <form className="profile-card" onSubmit={handleSubmit}>
          <p className="section-heading">Account settings</p>
          <label>
            Profile picture
            <input type="file" accept="image/*" onChange={handleAvatar} className="file-input" />
          </label>
          <label>
            Full name
            <input name="name" value={profile.name} onChange={handleChange} />
          </label>
          <label>
            Company
            <input name="company" value={profile.company} onChange={handleChange} />
          </label>
          <label>
            Role
            <input name="role" value={profile.role} onChange={handleChange} />
          </label>
          <label>
            Bio
            <textarea name="bio" value={profile.bio} onChange={handleChange} rows="4" />
          </label>
          <button type="submit" className="primary-button">Save profile</button>
          {saved && <p className="success-text">Profile updated.</p>}
        </form>

        <aside className="profile-summary">
          <div className="profile-avatar">
            {currentUser?.avatar ? (
              <img src={currentUser.avatar} alt="Profile avatar" />
            ) : (
              <span>{currentUser?.name?.slice(0, 1) || "R"}</span>
            )}
          </div>
          <div className="profile-info">
            <p className="section-heading">Account preview</p>
            <h2>{currentUser?.name || "ResumeForge user"}</h2>
            <p className="text-slate-400">{currentUser?.email}</p>
            <p className="preview-bold">{profile.role || "Your role"}</p>
            <p>{profile.company || "Your company"}</p>
            <p className="preview-muted">{profile.bio || "Add a short personal summary to showcase your professional brand."}</p>
          </div>
          <form className="section-card space-y-4" onSubmit={handlePasswordUpdate}>
            <p className="section-heading">Change password</p>
            <label>
              Current password
              <input name="current" type="password" value={password.current} onChange={(event) => setPassword({ ...password, current: event.target.value })} />
            </label>
            <label>
              New password
              <input name="next" type="password" value={password.next} onChange={(event) => setPassword({ ...password, next: event.target.value })} />
            </label>
            <label>
              Confirm password
              <input name="confirm" type="password" value={password.confirm} onChange={(event) => setPassword({ ...password, confirm: event.target.value })} />
            </label>
            <button type="submit" className="secondary-button">Update password</button>
            {passwordFeedback && <p className="success-text">{passwordFeedback}</p>}
          </form>
        </aside>
      </div>
    </div>
  );
}

export default Profile;
