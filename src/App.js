import { useState } from "react";
import "./styles/App.css";
import "./styles/Phase2.css";
import Stampy from "./component/stampy";
import Navbar from "./component/Navbar";
import Ssundee from "./component/Ssundee";
import Sam from "./component/Sam";
import Aphmu from "./component/Aphmu";
import Contact from "./component/Contact";
import About from "./component/About";
import Features from "./component/Features";
import { HashRouter, Routes, Route, Link, useNavigate } from "react-router-dom";
import { Login, Signup } from "./component/Auth";
import Account from "./component/Account";
import AdminDashboard from "./component/AdminDashboard";
import Community from "./component/Community";

const creators = [
  {
    name: "Ssundee",
    role: "THE MOD MASTER",
    image: "/images/Ssundeepf.jpg",
    path: "/ssundee",
    color: "creator-blue",
    description: "Big challenges. Bigger chaos. Legendary modded worlds."
  },
  {
    name: "Sam Gladiator",
    role: "THE STORYTELLER",
    image: "/images/sampf.jpg",
    path: "/sam",
    color: "creator-gold",
    description: "School mysteries, roleplay, and stories worth remembering."
  },
  {
    name: "Aphmau",
    role: "THE WORLD BUILDER",
    image: "/images/aphpf.jpeg",
    path: "/aphmau",
    color: "creator-pink",
    description: "Characters, friendships, and worlds full of personality."
  },
  {
    name: "Stampy",
    role: "THE ADVENTURER",
    image: "/images/stampypf.jpg",
    path: "/stampy",
    color: "creator-orange",
    description: "A cheerful world where every episode felt like an adventure."
  }
];

function Home() {
  return (
    <main className="home-page">
      <section className="home-hero">
        <div className="hero-orbit hero-orbit-one"></div>
        <div className="hero-orbit hero-orbit-two"></div>
        <div className="hero-copy">
          <p className="home-kicker"><span className="kicker-star">✦</span> A TRIBUTE TO MINECRAFT'S GOLDEN ERA</p>
          <h1 className="home-title">
            THE WORLDS<br />
            <span>WE GREW UP IN.</span>
          </h1>
          <p className="home-subtitle">
            Remember the creators, the series, the laughs, and the late-night episodes.
            This is where the golden memories live on.
          </p>
          <div className="hero-actions">
            <Link to="/community" className="button-primary">Explore the archive <span>↗</span></Link>
            <Link to="/about" className="button-secondary">Our story</Link>
          </div>
          <div className="hero-footnote">
            <span className="pulse-dot"></span>
            <span>BUILT FOR THE FANS. MADE OF MEMORIES.</span>
          </div>
        </div>
        <div className="hero-art" aria-label="Minecraft inspired block world illustration">
          <div className="hero-sun"></div>
          <div className="hero-block hero-block-back"></div>
          <div className="hero-block hero-block-mid"></div>
          <div className="hero-block hero-block-front"></div>
          <div className="hero-pixel hero-pixel-one"></div>
          <div className="hero-pixel hero-pixel-two"></div>
          <div className="hero-pixel hero-pixel-three"></div>
          <div className="hero-art-label"><span>EST.</span><strong>THE GOLDEN<br />GENERATION</strong><small>ONE WORLD. A MILLION MEMORIES.</small></div>
        </div>
        <div className="hero-scroll"><span></span> SCROLL TO EXPLORE</div>
      </section>

      <section className="home-creators-section">
        <div className="section-heading">
          <div>
            <p className="section-kicker">YOUR OLD FAVOURITES</p>
            <h2>Meet the <span>legends.</span></h2>
          </div>
          <Link to="/community" className="section-link">See the full archive <span>↗</span></Link>
        </div>

        <div className="creator-section">
          {creators.map((creator, index) => (
            <Link to={creator.path} className={`creator-card ${creator.color}`} key={creator.name}>
              <div className="creator-image-wrap">
                <img src={process.env.PUBLIC_URL + creator.image} alt={creator.name} />
                <span className="creator-number">0{index + 1}</span>
                <span className="creator-arrow">↗</span>
              </div>
              <div className="creator-card-copy">
                <small>{creator.role}</small>
                <strong>{creator.name}</strong>
                <p>{creator.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="memory-banner">
        <div className="memory-banner-mark">✦</div>
        <div>
          <p className="section-kicker">NOT JUST A GAME</p>
          <h2>It was <span>our world.</span></h2>
          <p>From the first block placed to the last episode watched, these moments brought us together.</p>
        </div>
        <Link to="/features" className="memory-link">Discover the experience <span>↗</span></Link>
      </section>

      <section className="home-bottom-cta">
        <p className="section-kicker">YOUR NEXT ADVENTURE STARTS HERE</p>
        <h2>Keep the memories<br /><span>alive.</span></h2>
        <Link to="/signup" className="button-primary">Join the community <span>↗</span></Link>
      </section>
    </main>
  );
}

function AppRoutes() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();
  const handleLogin = (currentUser) => setUser(currentUser);
  const handleLogout = () => { setUser(null); navigate("/login"); };

  return (
    <div className="app-shell">
      <Navbar user={user} onLogout={handleLogout} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/features" element={<Features />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/ssundee" element={<Ssundee />} />
        <Route path="/sam" element={<Sam />} />
        <Route path="/aphmau" element={<Aphmu />} />
        <Route path="/stampy" element={<Stampy />} />
        <Route path="/community" element={<Community />} />
        <Route path="/login" element={<Login onLogin={handleLogin} />} />
        <Route path="/signup" element={<Signup onLogin={handleLogin} />} />
        <Route path="/account" element={<Account user={user} onLogout={handleLogout} />} />
        <Route path="/admin" element={<AdminDashboard user={user} onLogout={handleLogout} />} />
      </Routes>
      <footer className="site-footer">
        <Link to="/" className="footer-brand">MC <span>GOLDEN ERA</span></Link>
        <p>A fan-made tribute to the worlds that made us smile.</p>
        <div><Link to="/community">Archive</Link><Link to="/about">About</Link><Link to="/contact">Contact</Link></div>
        <small>MADE WITH ♥ FOR THE MINECRAFT COMMUNITY</small>
      </footer>
    </div>
  );
}

export default function App() {
  return <HashRouter><AppRoutes /></HashRouter>;
}
