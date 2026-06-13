import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";

function Register() {
  const { register } = useApp();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", company: "", role: "" });
  const [error, setError] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.name || !form.email || !form.password) {
      setError("Please fill all required fields to create an account.");
      return;
    }

    const success = register({ ...form });
    if (!success) {
      setError("An account with this email already exists.");
      return;
    }

    navigate("/dashboard");
  };

  return (
    <div className="auth-page">
      <div className="auth-card max-w-lg">
        <div className="space-y-5">
          <div>
            <p className="eyebrow">Get started</p>
            <h1>Create your ResumeForge account</h1>
            <p className="text-slate-400">Sign up to save resumes, access analytics, and generate a portfolio.</p>
          </div>
          <form className="auth-form" onSubmit={handleSubmit}>
            <label>
              Full name
              <input name="name" value={form.name} onChange={handleChange} required />
            </label>
            <label>
              Email
              <input name="email" type="email" value={form.email} onChange={handleChange} required />
            </label>
            <label>
              Password
              <input name="password" type="password" value={form.password} onChange={handleChange} required />
            </label>
            <label>
              Company
              <input name="company" value={form.company} onChange={handleChange} />
            </label>
            <label>
              Role
              <input name="role" value={form.role} onChange={handleChange} />
            </label>
            {error && <p className="auth-error">{error}</p>}
            <button type="submit" className="primary-button">Create account</button>
          </form>
          <p className="auth-footnote">
            Already have an account? <Link to="/login" className="link-button">Login</Link>.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Register;
