import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import "../styles/Navbar.css";

function Navbar({ user, onLogout }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  return (
    <header className="site-header">
      <nav className="navbar" aria-label="Main navigation">
        <Link to="/" className="logo" aria-label="MC Golden Era home">
          <span className="logo-mark">MC</span>
          <span className="logo-type">
            <strong>GOLDEN ERA</strong>
            <small>THE WORLDS WE GREW UP IN</small>
          </span>
        </Link>

        <div className="nav-main-links">
          <Link className={location.pathname === "/" ? "nav-active" : ""} to="/">Home</Link>
          <Link className={location.pathname === "/community" ? "nav-active" : ""} to="/community">Archive</Link>
          <button
            className={menuOpen ? "nav-explore nav-active" : "nav-explore"}
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-controls="explore-panel"
          >
            Explore <span className={menuOpen ? "explore-plus explore-open" : "explore-plus"}>+</span>
          </button>
        </div>

        <div className="nav-account-links">
          {user ? (
            <>
              <Link className="nav-login" to={user.Role === "admin" ? "/admin" : "/account"}>
                {user.Role === "admin" ? "Admin panel" : user.Name}
              </Link>
              <button className="nav-login" type="button" onClick={onLogout}>Log out</button>
            </>
          ) : (
            <>
              <Link className="nav-login" to="/login">Log in</Link>
              <Link className="nav-join" to="/signup">Join the era <span>↗</span></Link>
            </>
          )}
        </div>
      </nav>

      {menuOpen && (
        <div className="explore-panel" id="explore-panel">
          <div className="explore-panel-heading">
            <span>THE ADVENTURE CONTINUES</span>
            <button type="button" onClick={() => setMenuOpen(false)} aria-label="Close explore menu">×</button>
          </div>
          <div className="explore-grid">
            <div className="explore-group">
              <p>THE ARCHIVE</p>
              <Link to="/community"><span>01</span> Community archive</Link>
              <Link to="/features"><span>02</span> Website features</Link>
              <Link to="/about"><span>03</span> Our story</Link>
              <Link to="/contact"><span>04</span> Contact the team</Link>
              {user && <Link to="/account"><span>05</span> Member account</Link>}
              {user && user.Role === "admin" && <Link to="/admin"><span>06</span> Admin dashboard</Link>}
            </div>
            <div className="explore-group explore-creators">
              <p>THE CREATORS</p>
              <Link to="/ssundee"><span className="creator-dot dot-blue"></span> Ssundee</Link>
              <Link to="/sam"><span className="creator-dot dot-gold"></span> Sam Gladiator</Link>
              <Link to="/aphmau"><span className="creator-dot dot-pink"></span> Aphmau</Link>
              <Link to="/stampy"><span className="creator-dot dot-orange"></span> Stampy</Link>
            </div>
            <div className="explore-callout">
              <span className="callout-spark">✦</span>
              <strong>Good memories never despawn.</strong>
              <p>Revisit the creators, series, and moments that made Minecraft feel like home.</p>
              <Link to="/community">Enter the archive ↗</Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
