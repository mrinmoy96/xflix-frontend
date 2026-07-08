import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getVideoById, incrementViews, updateVotes } from "../utils/api";
import { formatViews, formatDate, getYouTubeEmbedUrl } from "../utils/helpers";
import "./VideoPage.css";

const VideoPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [video, setVideo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [voted, setVoted] = useState(null); // "upVote" | "downVote" | null

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await getVideoById(id);
        setVideo(res.data.video);
        // increment view count on load
        await incrementViews(id);
      } catch (err) {
        setError("Could not load this video.");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  const handleVote = async (voteType) => {
    if (!video) return;

    try {
      let change;
      if (voted === voteType) {
        // undo vote
        change = "decrease";
        setVoted(null);
        setVideo((prev) => ({
          ...prev,
          votes: {
            ...prev.votes,
            upVotes: voteType === "upVote" ? prev.votes.upVotes - 1 : prev.votes.upVotes,
            downVotes: voteType === "downVote" ? prev.votes.downVotes - 1 : prev.votes.downVotes,
          },
        }));
      } else {
        // if switching vote, undo previous first
        if (voted) {
          await updateVotes(id, voted, "decrease");
          setVideo((prev) => ({
            ...prev,
            votes: {
              ...prev.votes,
              upVotes: voted === "upVote" ? prev.votes.upVotes - 1 : prev.votes.upVotes,
              downVotes: voted === "downVote" ? prev.votes.downVotes - 1 : prev.votes.downVotes,
            },
          }));
        }
        change = "increase";
        setVoted(voteType);
        setVideo((prev) => ({
          ...prev,
          votes: {
            ...prev.votes,
            upVotes: voteType === "upVote" ? prev.votes.upVotes + 1 : prev.votes.upVotes,
            downVotes: voteType === "downVote" ? prev.votes.downVotes + 1 : prev.votes.downVotes,
          },
        }));
      }
      await updateVotes(id, voteType, change);
    } catch (err) {
      console.error("Vote failed", err);
    }
  };

  if (loading) {
    return (
      <div className="videopage__state">
        <div className="videopage__spinner" />
        <p>Loading video...</p>
      </div>
    );
  }

  if (error || !video) {
    return (
      <div className="videopage__state">
        <p className="videopage__error">{error || "Video not found"}</p>
        <button className="videopage__back-btn" onClick={() => navigate("/")}>← Back to Home</button>
      </div>
    );
  }

  const embedUrl = getYouTubeEmbedUrl(video.videoLink);

  return (
    <div className="videopage">
      <div className="videopage__container">
        {/* Back button */}
        <button className="videopage__back" onClick={() => navigate(-1)}>
          <svg viewBox="0 0 24 24" fill="none" width="16" height="16">
            <path d="M19 12H5M12 5l-7 7 7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Back
        </button>

        {/* Video player */}
        <div className="videopage__player">
          <iframe
            src={embedUrl}
            title={video.title}
            allowFullScreen
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            frameBorder="0"
          />
        </div>

        {/* Video details */}
        <div className="videopage__details">
          <div className="videopage__title-row">
            <h1 className="videopage__title">{video.title}</h1>
            <span className="videopage__rating-badge">{video.contentRating}</span>
          </div>

          <div className="videopage__meta">
            <span>{formatViews(video.viewCount)} views</span>
            <span className="videopage__dot">·</span>
            <span>{formatDate(video.releaseDate)}</span>
            <span className="videopage__dot">·</span>
            <span className="videopage__genre-tag">{video.genre}</span>
          </div>

          {/* Vote buttons */}
          <div className="videopage__votes">
            <button
              className={`videopage__vote-btn ${voted === "upVote" ? "videopage__vote-btn--active" : ""}`}
              onClick={() => handleVote("upVote")}
              aria-label="Upvote"
            >
              <svg viewBox="0 0 24 24" fill={voted === "upVote" ? "currentColor" : "none"} width="20" height="20">
                <path d="M14 9V5a3 3 0 00-3-3l-4 9v11h11.28a2 2 0 002-1.7l1.38-9a2 2 0 00-2-2.3H14z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
                <path d="M7 22H4a2 2 0 01-2-2v-7a2 2 0 012-2h3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
              <span>{formatViews(video.votes?.upVotes || 0)}</span>
            </button>

            <button
              className={`videopage__vote-btn ${voted === "downVote" ? "videopage__vote-btn--active videopage__vote-btn--down" : ""}`}
              onClick={() => handleVote("downVote")}
              aria-label="Downvote"
            >
              <svg viewBox="0 0 24 24" fill={voted === "downVote" ? "currentColor" : "none"} width="20" height="20">
                <path d="M10 15v4a3 3 0 003 3l4-9V2H5.72a2 2 0 00-2 1.7l-1.38 9a2 2 0 002 2.3H10z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
                <path d="M17 2h2.67A2.31 2.31 0 0122 4v7a2.31 2.31 0 01-2.33 2H17" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
              <span>{formatViews(video.votes?.downVotes || 0)}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoPage;
