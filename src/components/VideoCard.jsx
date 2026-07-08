import React from "react";
import { useNavigate } from "react-router-dom";
import { formatViews, formatDate } from "../utils/helpers";
import "./VideoCard.css";

const VideoCard = ({ video }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/video/${video._id}`);
  };

  return (
    <div className="videocard" onClick={handleClick} role="button" tabIndex={0}>
      <div className="videocard__thumb-wrap">
        <img
          className="videocard__thumb"
          src={video.previewImage}
          alt={video.title}
          loading="lazy"
          onError={(e) => {
            e.target.src = `https://via.placeholder.com/320x180/1a1a1a/444?text=XFlix`;
          }}
        />
        <span className="videocard__rating">{video.contentRating}</span>
      </div>

      <div className="videocard__info">
        <p className="videocard__title">{video.title}</p>
        <div className="videocard__meta">
          <span>{formatViews(video.viewCount)} views</span>
          <span className="videocard__dot">·</span>
          <span>{formatDate(video.releaseDate)}</span>
        </div>
        <span className="videocard__genre">{video.genre}</span>
      </div>
    </div>
  );
};

export default VideoCard;
