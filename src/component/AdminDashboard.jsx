import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import API, { clearCurrentUser, getCurrentUser, getUserConfig } from "../api";

export default function AdminDashboard() {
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

  const config = getUserConfig();

  const loadData = async () => {
    try {
      const a = await axios.get(API + "/admin/overview", config);
      const b = await axios.get(API + "/users", config);
      const c = await axios.get(API + "/creators");
      const d = await axios.get(API + "/series");
      const e = await axios.get(API + "/contact", config);

      setStats(a.data);
      setUsers(b.data);
      setCreators(c.data);
      setSeries(d.data);
      setMessages(e.data);
    } catch (err) {
      setError(err.response?.data?.error || "Could not load the administrator page.");
    }
  };

  useEffect(() => {
    const user = getCurrentUser();

    if (!user || user.Role !== "admin") {
      navigate("/login");
    } else {
      loadData();
    }
  }, [navigate]);

  const addOrUpdateCreator = async (e) => {
    e.preventDefault();
    setError("");

    try {
      if (creatorID) {
        await axios.put(API + "/creators/" + creatorID, creatorForm, config);
      } else {
        await axios.post(API + "/creators", creatorForm, config);
      }

      setCreatorForm({ Slug: "", Name: "", Tagline: "", Biography: "", ChannelURL: "", ImagePath: "" });
      setCreatorID("");
      loadData();
    } catch (err) {
      setError(err.response?.data?.error || "Could not save creator.");
    }
  };

  const editCreator = (creator) => {
    setCreatorID(creator.CreatorID);
    setCreatorForm({
      Slug: creator.Slug,
      Name: creator.Name,
      Tagline: creator.Tagline || "",
      Biography: creator.Biography,
      ChannelURL: creator.ChannelURL || "",
      ImagePath: creator.ImagePath || ""
    });
  };

  const deleteCreator = async (id) => {
    if (!window.confirm("Delete this creator and its series?")) return;

    try {
      await axios.delete(API + "/creators/" + id, config);
      loadData();
    } catch (err) {
      setError(err.response?.data?.error || "Could not delete creator.");
    }
  };

  const addOrUpdateSeries = async (e) => {
    e.preventDefault();
    setError("");

    try {
      if (seriesID) {
        await axios.put(API + "/series/" + seriesID, seriesForm, config);
      } else {
        await axios.post(API + "/series", seriesForm, config);
      }

      setSeriesForm({ CreatorID: "", Title: "", Description: "", VideoURL: "", ThumbnailPath: "", ReleaseYear: "" });
      setSeriesID("");
      loadData();
    } catch (err) {
      setError(err.response?.data?.error || "Could not save series.");
    }
  };

  const editSeries = (item) => {
    setSeriesID(item.SeriesID);
    setSeriesForm({
      CreatorID: item.CreatorID,
      Title: item.Title,
      Description: item.Description,
      VideoURL: item.VideoURL || "",
      ThumbnailPath: item.ThumbnailPath || "",
      ReleaseYear: item.ReleaseYear || ""
    });
  };

  const deleteSeries = async (id) => {
    if (!window.confirm("Delete this series?")) return;

    try {
      await axios.delete(API + "/series/" + id, config);
      loadData();
    } catch (err) {
      setError(err.response?.data?.error || "Could not delete series.");
    }
  };

  const changeRole = async (id, role) => {
    try {
      await axios.put(API + "/users/" + id + "/role", { Role: role }, config);
      loadData();
    } catch (err) {
      setError(err.response?.data?.error || "Could not update user role.");
    }
  };

  const changeMessageStatus = async (id, status) => {
    try {
      await axios.put(API + "/contact/" + id + "/status", { Status: status }, config);
      loadData();
    } catch (err) {
      setError(err.response?.data?.error || "Could not update message.");
    }
  };

  const handleLogout = () => {
    clearCurrentUser();
    navigate("/login");
  };

  return (
    <main className="phase2-admin">
      <header className="phase2-admin-header">
        <div>
          <p className="phase2-eyebrow">CONTROL ROOM</p>
          <h1>Administrator Dashboard</h1>
        </div>
        <button onClick={handleLogout}>Log out</button>
      </header>

      {error && <p className="phase2-error">{error}</p>}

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
          <input placeholder="Slug (example: ssundee)" value={creatorForm.Slug} onChange={e => setCreatorForm({ ...creatorForm, Slug: e.target.value })} required />
          <input placeholder="Creator Name" value={creatorForm.Name} onChange={e => setCreatorForm({ ...creatorForm, Name: e.target.value })} required />
          <input placeholder="Tagline" value={creatorForm.Tagline} onChange={e => setCreatorForm({ ...creatorForm, Tagline: e.target.value })} />
          <textarea placeholder="Biography" value={creatorForm.Biography} onChange={e => setCreatorForm({ ...creatorForm, Biography: e.target.value })} required />
          <input placeholder="YouTube Channel URL" value={creatorForm.ChannelURL} onChange={e => setCreatorForm({ ...creatorForm, ChannelURL: e.target.value })} />
          <input placeholder="Image path (example: /images/name.jpg)" value={creatorForm.ImagePath} onChange={e => setCreatorForm({ ...creatorForm, ImagePath: e.target.value })} />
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
          <input placeholder="Series Title" value={seriesForm.Title} onChange={e => setSeriesForm({ ...seriesForm, Title: e.target.value })} required />
          <textarea placeholder="Description" value={seriesForm.Description} onChange={e => setSeriesForm({ ...seriesForm, Description: e.target.value })} required />
          <input placeholder="YouTube Video URL" value={seriesForm.VideoURL} onChange={e => setSeriesForm({ ...seriesForm, VideoURL: e.target.value })} />
          <input placeholder="Thumbnail path" value={seriesForm.ThumbnailPath} onChange={e => setSeriesForm({ ...seriesForm, ThumbnailPath: e.target.value })} />
          <input placeholder="Release Year" value={seriesForm.ReleaseYear} onChange={e => setSeriesForm({ ...seriesForm, ReleaseYear: e.target.value })} />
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
        {users.map(user => (
          <article className="phase2-admin-row" key={user.UserID}>
            <span>{user.Name} — {user.Email}</span>
            <select value={user.Role} onChange={e => changeRole(user.UserID, e.target.value)}>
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
            <select value={message.Status} onChange={e => changeMessageStatus(message.MessageID, e.target.value)}>
              <option value="new">New</option>
              <option value="read">Read</option>
              <option value="replied">Replied</option>
              <option value="archived">Archived</option>
            </select>
          </article>
        ))}
      </section>
    </main>
  );
}
