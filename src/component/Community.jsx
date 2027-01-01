import { useEffect, useState } from "react";
import { apiRequest } from "../api";
import "../styles/Phase2.css";

export default function Community() {
  const [creators, setCreators] = useState([]);
  const [series, setSeries] = useState([]);
  const [error, setError] = useState("");

  async function loadData() {
    try {
      const creatorData = await apiRequest("/creators");
      const seriesData = await apiRequest("/series");
      setCreators(creatorData);
      setSeries(seriesData);
    } catch (err) {
      setError(err.message || "Could not load community information.");
    }
  }

  // Load creator and series records when the community page opens.
  useEffect(() => {
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <main className="phase2-community">
      <header>
        <p className="phase2-eyebrow">THE COMMUNITY ARCHIVE</p>
        <h1>Creators & Series</h1>
        <p>Explore the Minecraft creators and series from the Golden Era.</p>
      </header>

      {error && <p className="phase2-error" role="alert">{error}</p>}

      <h2>Featured Creators</h2>
      <section className="phase2-creators">
        {creators.map((creator) => (
          <article key={creator.CreatorID}>
            <img src={process.env.PUBLIC_URL + creator.ImagePath} alt={creator.Name} />
            <div>
              <h3>{creator.Name}</h3>
              <p>{creator.Tagline}</p>
              <a href={creator.ChannelURL} target="_blank" rel="noreferrer">Visit channel</a>
            </div>
          </article>
        ))}
      </section>

      <h2>Featured Series</h2>
      <section className="phase2-series">
        {series.map((item) => (
          <article key={item.SeriesID}>
            {item.ThumbnailPath && (
              <img src={process.env.PUBLIC_URL + item.ThumbnailPath} alt={item.Title} />
            )}
            <p className="series-byline">{item.CreatorName}</p>
            <h3>{item.Title}</h3>
            <p>{item.Description}</p>
            {item.VideoURL && <a href={item.VideoURL} target="_blank" rel="noreferrer">Watch series</a>}
          </article>
        ))}
      </section>
    </main>
  );
}
