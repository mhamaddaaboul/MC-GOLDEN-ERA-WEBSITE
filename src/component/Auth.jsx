import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import API, { saveCurrentUser } from "../api";

function AuthForm({ signup }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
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
      const address = signup ? API + "/signup" : API + "/login";
      const result = await axios.post(address, form);
      saveCurrentUser(result.data);

      if (result.data.Role === "admin") {
        navigate("/admin");
      } else {
        navigate("/account");
      }
    } catch (err) {
      setError(err.response?.data?.error || "Could not complete the request.");
    }

    setBusy(false);
  };

  return (
    <main className="phase2-auth">
      <form onSubmit={handleSubmit}>
        <p className="phase2-eyebrow">{signup ? "JOIN THE COMMUNITY" : "WELCOME BACK"}</p>
        <h1>{signup ? "Create account" : "Log in"}</h1>

        {signup && (
          <label>
            Your name
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </label>
        )}

        <label>
          Email
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Password
          <input
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            required
          />
        </label>

        {error && <p className="phase2-error">{error}</p>}

        <button type="submit" disabled={busy}>
          {busy ? "Please wait..." : signup ? "Sign up" : "Log in"}
        </button>

        <p>
          {signup ? "Already a member? " : "New here? "}
          <Link to={signup ? "/login" : "/signup"}>
            {signup ? "Log in" : "Create an account"}
          </Link>
        </p>
      </form>
    </main>
  );
}

export function Login() {
  return <AuthForm signup={false} />;
}

export function Signup() {
  return <AuthForm signup={true} />;
}
