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
function Home() {
  return (
    <main className="home-page">
      <h1>MC GOLDEN ERA</h1>
      <div className="home-description"><p>Welcome to the Minecraft Golden Era. Explore the creators and series that made Minecraft special.<br />Made by Mhammad Daaboul</p></div>
      <div className="creator-section">
        <Link to="/ssundee" className="creator-card"><img src={`${process.env.PUBLIC_URL}/images/Ssundeepf.jpg`} alt="Ssundee" /><span>Ssundee</span></Link>
        <Link to="/sam" className="creator-card"><img src={`${process.env.PUBLIC_URL}/images/sampf.jpg`} alt="Sam Gladiator" /><span>Sam Gladiator</span></Link>
        <Link to="/aphmau" className="creator-card"><img src={`${process.env.PUBLIC_URL}/images/aphpf.jpeg`} alt="Aphmau" /><span>Aphmau</span></Link>
        <Link to="/stampy" className="creator-card"><img src={`${process.env.PUBLIC_URL}/images/stampypf.jpg`} alt="Stampy" /><span>Stampy</span></Link>
      </div>
      <section className="home-community-link"><p>Keep the memories alive.</p><h2>The community archive</h2><p>Discover creators and series from the Minecraft Golden Era.</p><Link to="/community">Explore the archive →</Link></section>
    </main>
  );
}
function AppRoutes() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();
  const handleLogin = (currentUser) => setUser(currentUser);
  const handleLogout = () => { setUser(null); navigate("/login"); };
  return (
    <>
      <Navbar />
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
    </>
  );
}
export default function App() { return <HashRouter><AppRoutes /></HashRouter>; }
