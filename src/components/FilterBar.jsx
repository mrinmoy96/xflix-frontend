import React from "react";
import { useVideoContext } from "../context/VideoContext";
import "./FilterBar.css";

const GENRES = ["All", "Education", "Sports", "Comedy", "Lifestyle", "Technology", "Movies", "Food"];
const RATINGS = ["All", "Anyone", "7+", "12+", "16+", "18+"];
const SORT_OPTIONS = [
  { label: "Upload Date", value: "releaseDate" },
  { label: "View Count", value: "viewCount" },
];

const FilterBar = ({ onFilterChange }) => {
  const { selectedGenre, setSelectedGenre, selectedRating, setSelectedRating, sortBy, setSortBy } =
    useVideoContext();

  const handleGenre = (genre) => {
    setSelectedGenre(genre);
    onFilterChange({ genre, rating: selectedRating, sort: sortBy });
  };

  const handleRating = (rating) => {
    setSelectedRating(rating);
    onFilterChange({ genre: selectedGenre, rating, sort: sortBy });
  };

  const handleSort = (value) => {
    const newSort = sortBy === value ? "" : value;
    setSortBy(newSort);
    onFilterChange({ genre: selectedGenre, rating: selectedRating, sort: newSort });
  };

  return (
    <div className="filterbar">
      <div className="filterbar__section">
        <span className="filterbar__label">Genre</span>
        <div className="filterbar__chips">
          {GENRES.map((g) => (
            <button
              key={g}
              className={`filterbar__chip ${selectedGenre === g ? "filterbar__chip--active" : ""}`}
              onClick={() => handleGenre(g)}
            >
              {g}
            </button>
          ))}
        </div>
      </div>

      <div className="filterbar__right">
        <div className="filterbar__section">
          <span className="filterbar__label">Age</span>
          <div className="filterbar__chips">
            {RATINGS.map((r) => (
              <button
                key={r}
                className={`filterbar__chip filterbar__chip--sm ${
                  selectedRating === r ? "filterbar__chip--active" : ""
                }`}
                onClick={() => handleRating(r)}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        <div className="filterbar__section">
          <span className="filterbar__label">Sort</span>
          <div className="filterbar__chips">
            {SORT_OPTIONS.map((s) => (
              <button
                key={s.value}
                className={`filterbar__chip filterbar__chip--sm ${
                  sortBy === s.value ? "filterbar__chip--active" : ""
                }`}
                onClick={() => handleSort(s.value)}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FilterBar;
