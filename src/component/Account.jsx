import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Account({ user, onLogout }) {
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate("/login");
    }
  }, [user, navigate]);

  if (!user) return null;

  return (
    <main className="phase2-auth">
      <section>
        <p className="phase2-eyebrow">MEMBER SPACE</p>
        <h1>Your account</h1>
        <p>Welcome, <strong>{user.Name}</strong>.</p>
        <p>Email: {user.Email}</p>
        <p>Account type: <strong>{user.Role}</strong></p>
        <p>Visit the <Link to="/community">community archive</Link> to explore creators and series.</p>
        <button onClick={onLogout}>Log out</button>
      </section>
    </main>
  );
}
