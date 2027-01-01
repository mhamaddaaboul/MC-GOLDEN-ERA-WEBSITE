import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { apiRequest } from "../api";

function AuthForm({ signup, onLogin }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    identifier: "",
    password: ""
  });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setBusy(true);

    try {
      let result;

      if (signup) {
        result = await apiRequest("/signup", "POST", {
          name: form.name,
          email: form.email,
          password: form.password
        });
      } else {
        result = await apiRequest("/login", "POST", {
          identifier: form.identifier,
          password: form.password
        });
      }

      // Keep the login details in React state while this browser session is open.
      // The backend checks these details again for administrator routes.
      onLogin({ ...result, LoginPassword: form.password });
      navigate(result.Role === "admin" ? "/admin" : "/account");
    } catch (err) {
      setError(err.message || "Could not complete the request.");
    }

    setBusy(false);
  };

  return (
    <main className="phase2-auth">
      <form onSubmit={handleSubmit}>
        <p className="phase2-eyebrow">{signup ? "JOIN THE COMMUNITY" : "WELCOME BACK"}</p>
        <h1>{signup ? "Create account" : "Log in"}</h1>

        {signup ? (
          <>
            <label>
              Your name
              <input name="name" value={form.name} onChange={handleChange} minLength="2" maxLength="80" required />
            </label>
            <label>
              Email
              <input name="email" type="email" value={form.email} onChange={handleChange} maxLength="100" required />
            </label>
          </>
        ) : (
          <label>
            Admin username or member email
            <input name="identifier" value={form.identifier} onChange={handleChange} autoComplete="username" required />
          </label>
        )}

        <label>
          Password
          <input
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            minLength="3"
            maxLength="100"
            autoComplete={signup ? "new-password" : "current-password"}
            required
          />
        </label>

        {error && <p className="phase2-error" role="alert">{error}</p>}

        <button type="submit" disabled={busy}>
          {busy ? "Please wait..." : signup ? "Sign up" : "Log in"}
        </button>

        <p>
          {signup ? "Already a member? " : "New here? "}
          <Link to={signup ? "/login" : "/signup"}>{signup ? "Log in" : "Create an account"}</Link>
        </p>
      </form>
    </main>
  );
}

export function Login({ onLogin }) {
  return <AuthForm signup={false} onLogin={onLogin} />;
}

export function Signup({ onLogin }) {
  return <AuthForm signup={true} onLogin={onLogin} />;
}
