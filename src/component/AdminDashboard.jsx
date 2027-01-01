import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiRequest } from "../api";

export default function AdminDashboard({ user, onLogout }) {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [creators, setCreators] = useState([]);
  const [series, setSeries] = useState([]);
  const [messages, setMessages] = useState([]);
  const [error, setError] = useState("");
  const [creatorForm, setCreatorForm] = useState({
    Slug: "", Name: "", Tagline: "", Biography: "", ChannelURL: "", ImagePath: ""
  });
  const [seriesForm, setSeriesForm] = useState({
    CreatorID: "", Title: "", Description: "", VideoURL: "", ThumbnailPath: "", ReleaseYear: ""
  });
  const [creatorID, setCreatorID] = useState("");
  const [seriesID, setSeriesID] = useState("");
  const navigate = useNavigate();

  async function loadData() {
    setError("");
    try {
      const a = await apiRequest("/admin/overview", "GET", null, user);
      const b = await apiRequest("/users", "GET", null, user);
      const c = await apiRequest("/creators");
      const d = await apiRequest("/series");
      const e = await apiRequest("/contact", "GET", null, user);
      setStats(a);
      setUsers(b);
      setCreators(c);
      setSeries(d);
      setMessages(e);
    } catch (err) {
      setError(err.message || "Could not load administrator information.");
    }
  }

  useEffect(() => {
    if (!user || user.Role !== "admin" || !user.LoginPassword) {
      navigate("/login");
    } else {
      loadData();
    }
    // Load dashboard data after an administrator signs in.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, navigate]);

  async function addOrUpdateCreator(e) {
    e.preventDefault();
    setError("");

    try {
      if (creatorID) {
        await apiRequest("/creators/" + creatorID, "PUT", creatorForm, user);
      } else {
        await apiRequest("/creators", "POST", creatorForm, user);
      }

      setCreatorForm({ Slug: "", Name: "", Tagline: "", Biography: "", ChannelURL: "", ImagePath: "" });
      setCreatorID("");
      await loadData();
    } catch (err) {
      setError(err.message || "Could not save creator.");
    }
  }

  function editCreator(creator) {
    setCreatorID(creator.CreatorID);
    setCreatorForm({
      Slug: creator.Slug,
      Name: creator.Name,
      Tagline: creator.Tagline || "",
      Biography: creator.Biography,
      ChannelURL: creator.ChannelURL || "",
      ImagePath: creator.ImagePath || ""
    });
  }

  async function deleteCreator(id) {
    if (!window.confirm("Delete this creator and its related series?")) return;

    try {
      await apiRequest("/creators/" + id, "DELETE", null, user);
      await loadData();
    } catch (err) {
      setError(err.message || "Could not delete creator.");
    }
  }

  async function addOrUpdateSeries(e) {
    e.preventDefault();
    setError("");

    try {
      if (seriesID) {
        await apiRequest("/series/" + seriesID, "PUT", seriesForm, user);
      } else {
        await apiRequest("/series", "POST", seriesForm, user);
      }

      setSeriesForm({ CreatorID: "", Title: "", Description: "", VideoURL: "", ThumbnailPath: "", ReleaseYear: "" });
      setSeriesID("");
      await loadData();
    } catch (err) {
      setError(err.message || "Could not save series.");
    }
  }

  function editSeries(item) {
    setSeriesID(item.SeriesID);
    setSeriesForm({
      CreatorID: item.CreatorID,
      Title: item.Title,
      Description: item.Description,
      VideoURL: item.VideoURL || "",
      ThumbnailPath: item.ThumbnailPath || "",
      ReleaseYear: item.ReleaseYear || ""
    });
  }

  async function deleteSeries(id) {
    if (!window.confirm("Delete this series?")) return;

    try {
      await apiRequest("/series/" + id, "DELETE", null, user);
      await loadData();
    } catch (err) {
      setError(err.message || "Could not delete series.");
    }
  }

  async function changeRole(id, role) {
    try {
      await apiRequest("/users/" + id + "/role", "PUT", { Role: role }, user);
      await loadData();
    } catch (err) {
      setError(err.message || "Could not update user role.");
    }
  }

  async function changeMessageStatus(id, status) {
    try {
      await apiRequest("/contact/" + id + "/status", "PUT", { Status: status }, user);
      await loadData();
    } catch (err) {
      setError(err.message || "Could not update message.");
    }
  }

  async function deleteMessage(id) {
    if (!window.confirm("Delete this contact message?")) return;

    try {
      await apiRequest("/contact/" + id, "DELETE", null, user);
      await loadData();
    } catch (err) {
      setError(err.message || "Could not delete message.");
    }
  }

  if (!user || user.Role !== "admin") return null;

  return (
    <main className="phase2-admin">
      <header className="phase2-admin-header">
        <div>
          <p className="phase2-eyebrow">CONTROL ROOM</p>
          <h1>Administrator Dashboard</h1>
          <p>Signed in as <strong>{user.Name}</strong>.</p>
        </div>
        <button onClick={onLogout}>Log out</button>
      </header>

      {error && <p className="phase2-error" role="alert">{error}</p>}

      {stats && (
        <section className="phase2-stats">
          <article><span>Users</span><strong>{stats.Users}</strong></article>
          <article><span>Creators</span><strong>{stats.Creators}</strong></article>
          <article><span>Series</span><strong>{stats.Series}</strong></article>
          <article><span>New messages</span><strong>{stats.NewMessages}</strong></article>
        </section>
      )}

      <section className="phase2-admin-section">
        <h2>{creatorID ? "Update Creator" : "Add Creator"}</h2>
        <form className="phase2-admin-form" onSubmit={addOrUpdateCreator}>
          <input placeholder="Slug (example: dragonking)" value={creatorForm.Slug} onChange={e => setCreatorForm({ ...creatorForm, Slug: e.target.value })} required />
          <input placeholder="Creator Name" value={creatorForm.Name} onChange={e => setCreatorForm({ ...creatorForm, Name: e.target.value })} minLength="2" maxLength="100" required />
          <input placeholder="Tagline" value={creatorForm.Tagline} onChange={e => setCreatorForm({ ...creatorForm, Tagline: e.target.value })} maxLength="180" />
          <textarea placeholder="Biography" value={creatorForm.Biography} onChange={e => setCreatorForm({ ...creatorForm, Biography: e.target.value })} minLength="10" maxLength="5000" required />
          <input placeholder="YouTube Channel URL" value={creatorForm.ChannelURL} onChange={e => setCreatorForm({ ...creatorForm, ChannelURL: e.target.value })} />
          <input placeholder="Image path (example: /images/name.jpg)" value={creatorForm.ImagePath} onChange={e => setCreatorForm({ ...creatorForm, ImagePath: e.target.value })} maxLength="255" />
          <button type="submit">{creatorID ? "Update Creator" : "Save Creator"}</button>
          {creatorID && <button type="button" onClick={() => { setCreatorID(""); setCreatorForm({ Slug: "", Name: "", Tagline: "", Biography: "", ChannelURL: "", ImagePath: "" }); }}>Cancel</button>}
        </form>

        {creators.map(creator => (
          <article className="phase2-admin-row" key={creator.CreatorID}>
            <span>{creator.Name}</span>
            <div>
              <button onClick={() => editCreator(creator)}>Edit</button>
              <button onClick={() => deleteCreator(creator.CreatorID)}>Delete</button>
            </div>
          </article>
        ))}
      </section>

      <section className="phase2-admin-section">
        <h2>{seriesID ? "Update Series" : "Add Series"}</h2>
        <form className="phase2-admin-form" onSubmit={addOrUpdateSeries}>
          <select value={seriesForm.CreatorID} onChange={e => setSeriesForm({ ...seriesForm, CreatorID: e.target.value })} required>
            <option value="">Choose a creator</option>
            {creators.map(creator => <option key={creator.CreatorID} value={creator.CreatorID}>{creator.Name}</option>)}
          </select>
          <input placeholder="Series Title" value={seriesForm.Title} onChange={e => setSeriesForm({ ...seriesForm, Title: e.target.value })} minLength="2" maxLength="140" required />
          <textarea placeholder="Description" value={seriesForm.Description} onChange={e => setSeriesForm({ ...seriesForm, Description: e.target.value })} minLength="10" maxLength="3000" required />
          <input placeholder="YouTube Video URL" value={seriesForm.VideoURL} onChange={e => setSeriesForm({ ...seriesForm, VideoURL: e.target.value })} />
          <input placeholder="Thumbnail path" value={seriesForm.ThumbnailPath} onChange={e => setSeriesForm({ ...seriesForm, ThumbnailPath: e.target.value })} maxLength="255" />
          <input placeholder="Release Year (optional)" type="number" min="2000" max="2100" value={seriesForm.ReleaseYear} onChange={e => setSeriesForm({ ...seriesForm, ReleaseYear: e.target.value })} />
          <button type="submit">{seriesID ? "Update Series" : "Save Series"}</button>
          {seriesID && <button type="button" onClick={() => { setSeriesID(""); setSeriesForm({ CreatorID: "", Title: "", Description: "", VideoURL: "", ThumbnailPath: "", ReleaseYear: "" }); }}>Cancel</button>}
        </form>

        {series.map(item => (
          <article className="phase2-admin-row" key={item.SeriesID}>
            <span>{item.Title} — {item.CreatorName}</span>
            <div>
              <button onClick={() => editSeries(item)}>Edit</button>
              <button onClick={() => deleteSeries(item.SeriesID)}>Delete</button>
            </div>
          </article>
        ))}
      </section>

      <section className="phase2-admin-section">
        <h2>Website Members</h2>
        {users.map(member => (
          <article className="phase2-admin-row" key={member.UserID}>
            <span>{member.Name} — {member.Email}</span>
            <select
              value={member.Role}
              disabled={member.UserID === user.UserID}
              onChange={e => changeRole(member.UserID, e.target.value)}
            >
              <option value="member">Member</option>
              <option value="admin">Admin</option>
            </select>
          </article>
        ))}
      </section>

      <section className="phase2-admin-section">
        <h2>Contact Messages</h2>
        {messages.map(message => (
          <article className="phase2-admin-row phase2-message-row" key={message.MessageID}>
            <div>
              <strong>{message.Subject}</strong>
              <p>{message.Name} — {message.Email}</p>
              <p>{message.Message}</p>
            </div>
            <div>
              <select value={message.Status} onChange={e => changeMessageStatus(message.MessageID, e.target.value)}>
                <option value="new">New</option>
                <option value="read">Read</option>
                <option value="replied">Replied</option>
                <option value="archived">Archived</option>
              </select>
              <button onClick={() => deleteMessage(message.MessageID)}>Delete</button>
            </div>
          </article>
        ))}
        {!messages.length && <p>No contact messages yet.</p>}
      </section>
    </main>
  );
}
