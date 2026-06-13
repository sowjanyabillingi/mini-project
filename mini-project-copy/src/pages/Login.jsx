import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";

function Login() {
  const { currentUser, login } = useApp();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  useEffect(() => {
    if (currentUser) {
      navigate("/dashboard");
    }
  }, [currentUser, navigate]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const success = login(form.email.trim(), form.password.trim());
    if (!success) {
      setError("Invalid email or password.");
      return;
    }
    navigate("/dashboard");
  };

  return (
    <div className="auth-page">
      <div className="auth-card max-w-lg">
        <div className="space-y-5">
          <div>
            <p className="eyebrow">Welcome back</p>
            <h1>Login to ResumeForge AI</h1>
            <p className="text-slate-400">Manage your resumes, analyze ATS fit, and generate a portfolio from one dashboard.</p>
          </div>
          <form className="auth-form" onSubmit={handleSubmit}>
            <label>
              Email
              <input name="email" type="email" value={form.email} onChange={handleChange} required />
            </label>
            <label>
              Password
              <input name="password" type="password" value={form.password} onChange={handleChange} required />
            </label>
            {error && <p className="auth-error">{error}</p>}
            <button type="submit" className="primary-button">Login</button>
          </form>
          <div className="flex items-center justify-between text-sm text-slate-400">
            <Link to="/forgot-password" className="link-button">Forgot password?</Link>
            <p>
              New to ResumeForge? <Link to="/register" className="link-button">Create account</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
