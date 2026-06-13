import { useState } from "react";
import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";

function ForgotPassword() {
  const { requestPasswordReset } = useApp();
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    setError("");
    setMessage("");

    if (!email.trim()) {
      setError("Enter your email to reset your password.");
      return;
    }

    const success = requestPasswordReset(email.trim());

    if (!success) {
      setError("No account found for that email address.");
      return;
    }

    setMessage("A password reset link has been sent to your inbox (simulated). Please check your email.");
  };

  return (
    <div className="auth-page">
      <div className="auth-card max-w-lg">
        <div className="space-y-6">
          <div>
            <p className="eyebrow">Forgot password</p>
            <h1>Recover your ResumeForge account</h1>
            <p className="text-slate-400">
              Provide the email associated with your account and we’ll send recovery instructions.
            </p>
          </div>
          <form className="auth-form" onSubmit={handleSubmit}>
            <label>
              Email address
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
                required
              />
            </label>
            {error && <p className="auth-error">{error}</p>}
            {message && <p className="success-text">{message}</p>}
            <button type="submit" className="primary-button">
              Send reset instructions
            </button>
          </form>
          <p className="auth-footnote">
            Remembered your password? <Link to="/login">Back to login</Link>.
          </p>
        </div>
      </div>
    </div>
  );
}

export default ForgotPassword;
