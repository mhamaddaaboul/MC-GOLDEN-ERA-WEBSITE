import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { clearCurrentUser, getCurrentUser } from "../api";

export default function Account() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const currentUser = getCurrentUser();

    if (!currentUser) {
      navigate("/login");
    } else {
      setUser(currentUser);
    }
  }, [navigate]);

  const handleLogout = () => {
    clearCurrentUser();
    navigate("/login");
  };

  return (
    <main className="phase2-auth">
      <section>
        <p className="phase2-eyebrow">MEMBER SPACE</p>
        <h1>Your account</h1>

        {user && (
          <>
            <p>Welcome, <strong>{user.Name}</strong>.</p>
            <p>Account type: {user.Role}</p>
            <p>
              Visit the <Link to="/community">community archive</Link> to explore creators and series.
            </p>
            <button onClick={handleLogout}>Log out</button>
          </>
        )}
      </section>
    </main>
  );
}
