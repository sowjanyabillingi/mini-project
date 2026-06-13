import { createContext, useContext, useEffect, useMemo, useState } from "react";

const AppContext = createContext(null);

const parseStorage = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

export function AppProvider({ children }) {
  const [accounts, setAccounts] = useState(() => parseStorage("rf-accounts", []));
  const [currentUser, setCurrentUser] = useState(() => parseStorage("rf-currentUser", null));
  const [theme, setTheme] = useState(() => parseStorage("rf-theme", "dark"));
  const [notifications, setNotifications] = useState(() =>
    parseStorage("rf-notifications", { email: true, updates: true, reminders: false }),
  );

  useEffect(() => {
    localStorage.setItem("rf-accounts", JSON.stringify(accounts));
  }, [accounts]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem("rf-currentUser", JSON.stringify(currentUser));
    } else {
      localStorage.removeItem("rf-currentUser");
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem("rf-theme", JSON.stringify(theme));
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("rf-notifications", JSON.stringify(notifications));
  }, [notifications]);

  const login = (email, password) => {
    const account = accounts.find((item) => item.email === email && item.password === password);
    if (!account) return false;
    const { password: _, ...user } = account;
    setCurrentUser(user);
    return true;
  };

  const register = (data) => {
    if (accounts.some((item) => item.email === data.email)) return false;

    const newAccount = {
      name: data.name,
      email: data.email,
      password: data.password,
      avatar: null,
      company: data.company || "",
      role: data.role || "",
      bio: data.bio || "",
      preferences: { template: "modern", font: "sans", color: "brand" },
      resumes: [],
    };

    setAccounts((prev) => [...prev, newAccount]);
    const { password: _, ...user } = newAccount;
    setCurrentUser(user);
    return true;
  };

  const logout = () => setCurrentUser(null);

  const updateProfile = (updates) => {
    if (!currentUser) return;
    const updatedUser = { ...currentUser, ...updates };
    setCurrentUser(updatedUser);
    setAccounts((prev) =>
      prev.map((account) =>
        account.email === currentUser.email ? { ...account, ...updates } : account,
      ),
    );
  };

  const changePassword = (currentPassword, newPassword) => {
    if (!currentUser) return false;
    const account = accounts.find(
      (item) => item.email === currentUser.email && item.password === currentPassword,
    );
    if (!account) return false;

    setAccounts((prev) =>
      prev.map((item) =>
        item.email === currentUser.email ? { ...item, password: newPassword } : item,
      ),
    );
    return true;
  };

  const saveResume = (resume) => {
    if (!currentUser) return null;
    const id = resume.id || `${Date.now()}`;
    const updatedResume = { ...resume, id, updatedAt: Date.now() };
    const existing = (currentUser.resumes || []).filter((item) => item.id !== id);
    const updatedResumes = [updatedResume, ...existing].sort((a, b) => Number(b.id) - Number(a.id));
    const updatedUser = { ...currentUser, resumes: updatedResumes };

    setCurrentUser(updatedUser);
    setAccounts((prev) =>
      prev.map((account) =>
        account.email === currentUser.email ? { ...account, resumes: updatedResumes } : account,
      ),
    );

    return id;
  };

  const deleteResume = (id) => {
    if (!currentUser) return;
    const updatedResumes = (currentUser.resumes || []).filter((resume) => resume.id !== id);
    const updatedUser = { ...currentUser, resumes: updatedResumes };
    setCurrentUser(updatedUser);
    setAccounts((prev) =>
      prev.map((account) =>
        account.email === currentUser.email ? { ...account, resumes: updatedResumes } : account,
      ),
    );
  };

  const duplicateResume = (resume) => {
    if (!currentUser || !resume) return null;
    const copy = {
      ...resume,
      id: `${Date.now()}`,
      title: `${resume.title || "Resume"} copy`,
      updatedAt: Date.now(),
    };
    const updatedResumes = [copy, ...(currentUser.resumes || [])].sort((a, b) => Number(b.id) - Number(a.id));
    const updatedUser = { ...currentUser, resumes: updatedResumes };
    setCurrentUser(updatedUser);
    setAccounts((prev) =>
      prev.map((account) =>
        account.email === currentUser.email ? { ...account, resumes: updatedResumes } : account,
      ),
    );
    return copy.id;
  };

  const getResumeById = (id) => (currentUser?.resumes || []).find((item) => item.id === id) || null;

  const requestPasswordReset = (email) => accounts.some((item) => item.email === email);

  const toggleTheme = () => setTheme((prev) => (prev === "dark" ? "light" : "dark"));

  const contextValue = useMemo(
    () => ({
      currentUser,
      theme,
      notifications,
      login,
      logout,
      register,
      updateProfile,
      saveResume,
      deleteResume,
      duplicateResume,
      changePassword,
      getResumeById,
      requestPasswordReset,
      toggleTheme,
      setNotifications,
    }),
    [currentUser, theme, notifications],
  );

  return <AppContext.Provider value={contextValue}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used within AppProvider");
  return context;
}
