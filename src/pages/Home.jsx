import React, { useEffect, useState } from "react";
import { Helmet } from "react-helmet";
import StoriesCard from "../components/StoriesCard";
import { getAllstories, deletestories } from "../api/CRUD";
import { ToastContainer, toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import { Link, useNavigate } from "react-router-dom";

const CORAL = "#E91E63";
const CHARCOAL = "#424242";

const Home = () => {
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    loadStories();
  }, []);

  const loadStories = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getAllstories();
      setStories(data || []);
    } catch (err) {
      setError("⚠️ Unable to load stories.");
    } finally {
      setLoading(false);
    }
  };

  const deleteStory = async (id) => {
    try {
      await deletestories(id);
      setStories((prev) => prev.filter((story) => story.id !== id));
      toast.success("Story deleted", { position: "top-right" });
    } catch (err) {
      toast.error("Failed to delete story", { position: "top-right" });
    }
  };

  // Get up to 6 most recent stories
  const displayedStories = stories
    .slice()
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 6);

  return (
    <>
      <Helmet>
        <title>New York Lore – Stories from the City That Never Sleeps</title>
        <meta name="description" content="Discover hidden tales, urban legends, and cultural snapshots of New York City." />
      </Helmet>

      <div className="min-h-screen bg-[#FAFAF4] text-[#424242]">
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

          {/* Hero Section */}
          <section className="mb-8 text-center">
            <h1
              className="mb-3"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "2.5rem",
                color: CORAL,
                fontWeight: 700,
              }}
            >
              Welcome to New York Lore
            </h1>
            <p className="mx-auto max-w-xl text-lg" style={{ fontFamily: "'Lora', serif", color: "#424242" }}>
              Discover the stories, poems, and snapshots that make New York City unique. Dive into the city’s creative pulse and share your own tale.
            </p>
          </section>

          {/* CareDuel Banner */}
          <section className="mb-8 flex justify-center">
            <a
              href="https://careduel.com/topic-of-the-week"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full max-w-2xl flex items-center justify-center border rounded-lg py-4 px-6"
              style={{
                background: "#F5F5F5",
                border: `2px solid ${CORAL}`,
                color: CHARCOAL,
                fontFamily: "'Lora', serif",
                fontSize: 18,
                textDecoration: "none",
                transition: "text-decoration 0.2s",
              }}
              onMouseOver={e => e.currentTarget.style.textDecoration = "underline"}
              onMouseOut={e => e.currentTarget.style.textDecoration = "none"}
            >
              <span style={{ fontWeight: 500 }}>
                Topic of the Week
              </span>
            </a>
          </section>

          {/* Awards Panels */}
          <section className="mb-8 flex flex-col lg:flex-row gap-6 justify-center">
            {/* Card 1 */}
            <a
              href="https://top216.com/vote"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 max-w-xs bg-white border rounded-lg shadow-md p-6 flex flex-col items-center hover:border-[#E91E63] transition-all"
              style={{
                border: `1px solid ${CHARCOAL}`,
                borderRadius: 8,
                boxShadow: "0 4px 16px rgba(66,66,66,0.08)",
                fontFamily: "'Lora', serif"
              }}
            >
              <span
                style={{
                  fontFamily: "'Playfair Display', serif",
                  color: CORAL,
                  fontSize: 20,
                  fontWeight: 700,
                  marginBottom: 8,
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                🗳️ Vote Top216
              </span>
              <span className="mt-2 text-base" style={{ color: "#424242" }}>
                Cast your vote for NYC’s top stories and creators.
              </span>
            </a>
            {/* Card 2 */}
            <a
              href="https://thetop36.com/highlights"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 max-w-xs bg-white border rounded-lg shadow-md p-6 flex flex-col items-center hover:border-[#E91E63] transition-all"
              style={{
                border: `1px solid ${CHARCOAL}`,
                borderRadius: 8,
                boxShadow: "0 4px 16px rgba(66,66,66,0.08)",
                fontFamily: "'Lora', serif"
              }}
            >
              <span
                style={{
                  fontFamily: "'Playfair Display', serif",
                  color: CORAL,
                  fontSize: 20,
                  fontWeight: 700,
                  marginBottom: 8,
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                🌟 Explore TheTop36
              </span>
              <span className="mt-2 text-base" style={{ color: "#424242" }}>
                Discover the top highlights, art, and stories of NYC.
              </span>
            </a>
          </section>

          {/* Brand Copy */}
          <section className="mb-8 text-base" style={{ fontFamily: "'Lora', serif", color: "#424242" }}>
            <p>
              New York Lore is the city’s creative canvas—where locals and visitors share the tales, art, and legends that shape the city’s spirit. Every story is a glimpse into a living mosaic, connecting us to the city’s vibrant heart.
            </p>
            <p className="mt-3">
              Whether you’re here to read, contribute, or simply explore, the stories below invite you to experience New York’s culture through fresh eyes.
            </p>
          </section>

          {/* Error State */}
          {error && (
            <div className="mt-8 text-center">
              <div className="bg-[#E91E63] border border-[#E91E63] text-white px-4 py-3 rounded-lg max-w-md mx-auto font-semibold">
                {error}
              </div>
            </div>
          )}

          {/* Stories Grid */}
          <section className="mt-8 grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {!loading && !error && displayedStories.length > 0 ? (
              displayedStories.map((story) => (
                <StoriesCard
                  key={story.id}
                  stories={story}
                  onDelete={deleteStory}
                />
              ))
            ) : (
              !loading && !error &&
              <div className="col-span-full text-center py-12 text-lg text-[#E91E63]">
                No stories found.
              </div>
            )}
          </section>

          {/* Load More Button */}
          {!loading && !error && stories.length > displayedStories.length && (
            <div className="text-center mt-12">
              <Link to="/stories">
                <button
                  className="px-8 py-3 bg-[#E91E63] hover:bg-[#c2185b] text-white font-medium rounded-lg transition-all duration-300"
                  style={{ fontFamily: "'Lora', serif" }}
                >
                  Load More Stories
                </button>
              </Link>
            </div>
          )}
        </main>
        <ToastContainer />
      </div>
    </>
  );
};

export default Home;