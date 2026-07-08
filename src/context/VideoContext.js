import React, { createContext, useContext, useState, useCallback } from "react";
import { getVideos } from "../utils/api";

const VideoContext = createContext();

export const VideoProvider = ({ children }) => {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // filter state
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("All");
  const [selectedRating, setSelectedRating] = useState("All");
  const [sortBy, setSortBy] = useState(""); // "" | "releaseDate" | "viewCount"

  const fetchVideos = useCallback(async (params = {}) => {
    setLoading(true);
    setError(null);
    try {
      const res = await getVideos(params);
      setVideos(res.data.videos || []);
    } catch (err) {
      setError("Failed to load videos. Please try again.");
      setVideos([]);
    } finally {
      setLoading(false);
    }
  }, []);

  return (
    <VideoContext.Provider
      value={{
        videos,
        setVideos,
        loading,
        error,
        fetchVideos,
        searchQuery,
        setSearchQuery,
        selectedGenre,
        setSelectedGenre,
        selectedRating,
        setSelectedRating,
        sortBy,
        setSortBy,
      }}
    >
      {children}
    </VideoContext.Provider>
  );
};

export const useVideoContext = () => useContext(VideoContext);
