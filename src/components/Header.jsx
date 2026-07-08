import React, { useRef, useCallback } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useVideoContext } from "../context/VideoContext";
import { debounce } from "../utils/helpers";
import "./Header.css";

const Header = ({ onUploadClick }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { searchQuery, setSearchQuery, fetchVideos, selectedGenre, selectedRating, sortBy } =
    useVideoContext();
  const inputRef = useRef(null);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const debouncedFetch = useCallback(
    debounce((query) => {
      const params = {};
      if (query) params.title = query;
      if (selectedGenre && selectedGenre !== "All") params.genres = selectedGenre;
      if (selectedRating && selectedRating !== "All") params.contentRating = selectedRating;
      if (sortBy) params.sortBy = sortBy;
      fetchVideos(params);
    }, 500),
    [selectedGenre, selectedRating, sortBy, fetchVideos]
  );

  const handleSearch = (e) => {
    const val = e.target.value;
    setSearchQuery(val);
    if (location.pathname !== "/") navigate("/");
    debouncedFetch(val);
  };

  const handleLogoClick = () => {
    setSearchQuery("");
    if (inputRef.current) inputRef.current.value = "";
    navigate("/");
    fetchVideos({});
  };

  return (
    <header className="header">
      <div className="header__logo" onClick={handleLogoClick} role="button" tabIndex={0}>
        <span className="header__logo-x">X</span>
        <span className="header__logo-flix">Flix</span>
      </div>

      <div className="header__search">
        <svg className="header__search-icon" viewBox="0 0 24 24" fill="none">
          <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
          <path d="M20 20l-3-3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <input
          ref={inputRef}
          className="header__search-input"
          type="text"
          placeholder="Search videos..."
          value={searchQuery}
          onChange={handleSearch}
          aria-label="Search videos"
        />
      </div>

      <button className="header__upload-btn" onClick={onUploadClick}>
        <svg viewBox="0 0 24 24" fill="none" width="16" height="16">
          <path
            d="M12 5v14M5 12l7-7 7 7"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        Upload
      </button>
    </header>
  );
};

export default Header;
