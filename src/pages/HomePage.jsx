import React, { useEffect } from "react";
import { useVideoContext } from "../context/VideoContext";
import FilterBar from "../components/FilterBar";
import VideoCard from "../components/VideoCard";
import "./HomePage.css";

const HomePage = () => {
  const { videos, loading, error, fetchVideos, searchQuery, selectedGenre, selectedRating, sortBy } =
    useVideoContext();

  // initial load
  useEffect(() => {
    fetchVideos({});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleFilterChange = ({ genre, rating, sort }) => {
    const params = {};
    if (searchQuery) params.title = searchQuery;
    if (genre && genre !== "All") params.genres = genre;
    if (rating && rating !== "All") params.contentRating = rating;
    if (sort) params.sortBy = sort;
    fetchVideos(params);
  };

  return (
    <div className="homepage">
      <FilterBar onFilterChange={handleFilterChange} />

      <main className="homepage__main">
        {loading && (
          <div className="homepage__state">
            <div className="homepage__spinner" />
            <p>Loading videos...</p>
          </div>
        )}

        {!loading && error && (
          <div className="homepage__state homepage__state--error">
            <svg viewBox="0 0 24 24" fill="none" width="40" height="40">
              <circle cx="12" cy="12" r="10" stroke="#e53935" strokeWidth="2" />
              <path d="M12 8v4M12 16h.01" stroke="#e53935" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <p>{error}</p>
            <button className="homepage__retry" onClick={() => fetchVideos({})}>
              Try Again
            </button>
          </div>
        )}

        {!loading && !error && videos.length === 0 && (
          <div className="homepage__state">
            <svg viewBox="0 0 24 24" fill="none" width="48" height="48">
              <rect x="2" y="5" width="20" height="15" rx="2" stroke="#444" strokeWidth="1.5" />
              <path d="M10 9l5 3-5 3V9z" stroke="#444" strokeWidth="1.5" strokeLinejoin="round" />
            </svg>
            <p>No videos found</p>
            <span>Try a different search or filter</span>
          </div>
        )}

        {!loading && !error && videos.length > 0 && (
          <>
            <p className="homepage__count">{videos.length} video{videos.length !== 1 ? "s" : ""}</p>
            <div className="homepage__grid">
              {videos.map((video) => (
                <VideoCard key={video._id} video={video} />
              ))}
            </div>
          </>
        )}
      </main>
    </div>
  );
};

export default HomePage;
